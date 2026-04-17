import { Clock, UtensilsCrossed } from "lucide-react";
import { motion } from "framer-motion";
import type { Recipe } from "@/lib/types";

const categoryColors: Record<string, string> = {
  Breakfast: "bg-chef-blue",
  Lunch: "bg-chef-teal",
  Dinner: "bg-chef-deep-blue",
  Snacks: "bg-chef-purple",
};

const difficultyColors: Record<string, string> = {
  Easy: "text-chef-green",
  Medium: "text-chef-orange",
  Hard: "text-chef-red",
};

interface RecipeCardProps {
  recipe: Recipe;
  index: number;
  onView: () => void;
}

export function RecipeCard({ recipe, index, onView }: RecipeCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      className="bg-chef-card-white rounded-2xl p-4 shadow-[0_2px_12px_rgba(0,0,0,0.08)] hover:shadow-[0_6px_24px_rgba(0,0,0,0.12)] hover:-translate-y-0.5 transition-all"
    >
      <div className="flex items-center justify-between">
        <span className={`${categoryColors[recipe.category] || "bg-chef-green"} text-chef-card-white text-xs font-bold px-3 py-0.5 rounded-full`}>
          {recipe.category}
        </span>
        <span className={`${difficultyColors[recipe.difficulty] || "text-chef-text-mid"} text-[13px] font-semibold`}>
          {recipe.difficulty}
        </span>
      </div>

      <h3 className="font-bold text-[15px] text-chef-text-dark mt-2.5 leading-snug line-clamp-2">
        {recipe.name}
      </h3>
      <p className="text-chef-text-light text-[13px] mt-1">{recipe.cuisine}</p>

      <div className="flex items-center gap-1 text-chef-text-mid text-[13px] mt-2">
        <Clock size={14} />
        <span>{recipe.time} mins</span>
      </div>

      <button
        onClick={onView}
        className="w-full h-10 mt-3.5 border border-chef-pill-border rounded-[10px] bg-chef-card-white text-chef-text-mid text-[13px] flex items-center justify-center gap-2 hover:bg-chef-dropzone transition-colors"
      >
        <UtensilsCrossed size={14} />
        View Recipe
      </button>
    </motion.div>
  );
}
