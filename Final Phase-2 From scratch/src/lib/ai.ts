import { createServerFn } from "@tanstack/react-start";

export const detectAndGenerate = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => {
    const typed = input as { imageBase64: string };
    if (!typed.imageBase64) throw new Error("imageBase64 is required");
    return typed;
  })
  .handler(async ({ data }: { data: { imageBase64: string } }) => {
    const apiKey = process.env.LOVABLE_API_KEY;
    if (!apiKey) throw new Error("AI API key not configured");

    const gateway = "https://ai.gateway.lovable.dev/v1/chat/completions";
    const headers = {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    };

    // Phase 1: Detect ingredients from image
    const detectRes = await fetch(gateway, {
      method: "POST",
      headers,
      body: JSON.stringify({
        model: "google/gemini-2.5-flash",
        messages: [
          {
            role: "system",
            content: "You are a food ingredient detector. Analyze the image and return ONLY a JSON array of ingredient names detected. Example: [\"Tomato\", \"Chicken\", \"Rice\"]. Return nothing else.",
          },
          {
            role: "user",
            content: [
              { type: "text", text: "Identify all food ingredients visible in this image. Return only a JSON array of strings." },
              { type: "image_url", image_url: { url: data.imageBase64 } },
            ],
          },
        ],
      }),
    });

    if (!detectRes.ok) {
      const status = detectRes.status;
      if (status === 429) throw new Error("Rate limited. Please try again in a moment.");
      if (status === 402) throw new Error("AI usage limit reached. Please add credits.");
      throw new Error("Failed to detect ingredients");
    }

    const detectData = await detectRes.json();
    const rawIngredients = detectData.choices?.[0]?.message?.content || "[]";
    
    let ingredients: string[];
    try {
      const cleaned = rawIngredients.replace(/```json\n?|\n?```/g, "").trim();
      ingredients = JSON.parse(cleaned);
    } catch {
      ingredients = rawIngredients.split(",").map((s: string) => s.trim().replace(/["\[\]]/g, "")).filter(Boolean);
    }

    // Phase 2: Generate recipes
    const recipeRes = await fetch(gateway, {
      method: "POST",
      headers,
      body: JSON.stringify({
        model: "google/gemini-2.5-flash",
        tools: [
          {
            type: "function",
            function: {
              name: "generate_recipes",
              description: "Generate 21 or more recipes from detected ingredients across meal categories and world cuisines",
              parameters: {
                type: "object",
                properties: {
                  recipes: {
                    type: "array",
                    items: {
                      type: "object",
                      properties: {
                        name: { type: "string" },
                        category: { type: "string", enum: ["Breakfast", "Lunch", "Dinner", "Snacks"] },
                        cuisine: { type: "string" },
                        time: { type: "number", description: "Cooking time in minutes" },
                        difficulty: { type: "string", enum: ["Easy", "Medium", "Hard"] },
                        ingredients: { type: "array", items: { type: "string" }, description: "Ingredients with quantities" },
                        instructions: { type: "array", items: { type: "string" }, description: "Detailed step-by-step instructions with exact temperatures, timings, techniques, and tips for each step" },
                        youtubeQuery: { type: "string", description: "YouTube search query for tutorial" },
                      },
                      required: ["name", "category", "cuisine", "time", "difficulty", "ingredients", "instructions", "youtubeQuery"],
                      additionalProperties: false,
                    },
                  },
                },
                required: ["recipes"],
                additionalProperties: false,
              },
            },
          },
        ],
        tool_choice: { type: "function", function: { name: "generate_recipes" } },
        messages: [
          {
            role: "system",
            content: "You are a world-class chef. Generate at least 21 recipes (more is better) using the provided ingredients. Distribute across: Breakfast, Lunch, Dinner, and Snacks. Use diverse cuisines (American, Asian, French, Indian, Italian, Mediterranean, Mexican, Middle Eastern, Spanish). Each recipe must be practical and delicious. For instructions, provide very detailed and explainable steps — include exact temperatures, cooking times, techniques, visual cues for doneness, and helpful tips.",
          },
          {
            role: "user",
            content: `Here are the detected ingredients: ${JSON.stringify(ingredients)}. Generate at least 21 recipes (feel free to generate more) using these ingredients. You may add common pantry staples as needed. Make each recipe's instructions very detailed and explainable.`,
          },
        ],
      }),
    });

    if (!recipeRes.ok) {
      const status = recipeRes.status;
      if (status === 429) throw new Error("Rate limited. Please try again in a moment.");
      if (status === 402) throw new Error("AI usage limit reached. Please add credits.");
      throw new Error("Failed to generate recipes");
    }

    const recipeData = await recipeRes.json();
    const toolCall = recipeData.choices?.[0]?.message?.tool_calls?.[0];
    
    let recipes = [];
    if (toolCall?.function?.arguments) {
      try {
        const parsed = JSON.parse(toolCall.function.arguments);
        recipes = parsed.recipes || [];
      } catch {
        recipes = [];
      }
    }

    return { ingredients, recipes };
  });
