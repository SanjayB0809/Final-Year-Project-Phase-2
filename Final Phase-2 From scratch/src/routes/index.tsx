import { createFileRoute } from "@tanstack/react-router";
import { useState, useMemo, useCallback, useRef } from "react";
import { HeroHeader } from "@/components/HeroHeader";
import { UploadCard } from "@/components/UploadCard";
import { HowItWorks } from "@/components/HowItWorks";
import { IngredientsCard } from "@/components/IngredientsCard";
import { FilterBar } from "@/components/FilterBar";
import { RecipeCard } from "@/components/RecipeCard";
import { RecipeModal } from "@/components/RecipeModal";
import { detectAndGenerate } from "@/lib/ai";
import type { Recipe } from "@/lib/types";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Recipify AI — AI Ingredient Detector & Recipe Generator" },
      { name: "description", content: "Upload a photo of your ingredients and let AI create delicious recipes instantly. Detect ingredients and get 21+ recipes from world cuisines." },
    ],
  }),
});

function Index() {
  const [isLoading, setIsLoading] = useState(false);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [ingredients, setIngredients] = useState<string[]>([]);
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [mealType, setMealType] = useState("All");
  const [cuisine, setCuisine] = useState("All Cuisines");
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);
  const [error, setError] = useState<string | null>(null);
  const appRef = useRef<HTMLDivElement>(null);

  const scrollToApp = useCallback(() => {
    appRef.current?.scrollIntoView({ behavior: "smooth" });
  }, []);

  const handleDetect = useCallback(async (file: File) => {
    setIsLoading(true);
    setError(null);

    try {
      const base64 = await new Promise<string>((resolve) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result as string);
        reader.readAsDataURL(file);
      });

      setImagePreview(base64);

      const result = await detectAndGenerate({ data: { imageBase64: base64 } });
      setIngredients(result.ingredients);
      setRecipes(result.recipes);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setIsLoading(false);
    }
  }, []);

  const handleClear = useCallback(() => {
    setImagePreview(null);
    setIngredients([]);
    setRecipes([]);
    setMealType("All");
    setCuisine("All Cuisines");
    setError(null);
  }, []);

  const filteredRecipes = useMemo(() => {
    return recipes.filter((r) => {
      if (mealType !== "All" && r.category !== mealType) return false;
      if (cuisine !== "All Cuisines" && r.cuisine !== cuisine) return false;
      return true;
    });
  }, [recipes, mealType, cuisine]);

  return (
    <div className="min-h-screen relative">
      {/* Kitchen background */}
      <div
        className="fixed inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=1920&q=80')",
        }}
      />
      <div className="fixed inset-0 bg-black/35" />

      {/* Content column */}
      <div className="relative z-10 max-w-[780px] mx-auto px-4">
        {/* Full-screen Hero */}
        <HeroHeader onGetStarted={scrollToApp} />

        {/* App section */}
        <div ref={appRef} className="pt-10 pb-16">
          <UploadCard
            onDetect={handleDetect}
            isLoading={isLoading}
            imagePreview={imagePreview}
            onClear={handleClear}
          />

          <HowItWorks />

          {error && (
            <div className="mt-4 rounded-2xl bg-chef-red/10 border border-chef-red/30 p-4 text-center">
              <p className="text-chef-red text-sm font-medium">{error}</p>
            </div>
          )}

          {ingredients.length > 0 && <IngredientsCard ingredients={ingredients} />}

          {recipes.length > 0 && (
            <>
              <FilterBar
                mealType={mealType}
                cuisine={cuisine}
                onMealChange={setMealType}
                onCuisineChange={setCuisine}
              />

              <div className="grid grid-cols-3 gap-4 mt-4 max-[768px]:grid-cols-1">
                {filteredRecipes.map((recipe, i) => (
                  <RecipeCard
                    key={recipe.name + i}
                    recipe={recipe}
                    index={i}
                    onView={() => setSelectedRecipe(recipe)}
                  />
                ))}
              </div>

              {filteredRecipes.length === 0 && (
                <p className="text-center text-chef-text-hero text-sm mt-8">
                  No recipes match the selected filters.
                </p>
              )}
            </>
          )}
        </div>
      </div>

      <RecipeModal recipe={selectedRecipe} onClose={() => setSelectedRecipe(null)} />
    </div>
  );
}
