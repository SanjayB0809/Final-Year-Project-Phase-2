export interface Recipe {
  name: string;
  category: "Breakfast" | "Lunch" | "Dinner" | "Snacks";
  cuisine: string;
  time: number;
  difficulty: "Easy" | "Medium" | "Hard";
  ingredients: string[];
  instructions: string[];
  youtubeQuery: string;
}
