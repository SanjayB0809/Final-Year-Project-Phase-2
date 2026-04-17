import { X, Clock, ExternalLink } from "lucide-react";
import type { Recipe } from "@/lib/types";

const difficultyColors: Record<string, string> = {
  Easy: "text-chef-green",
  Medium: "text-chef-orange",
  Hard: "text-chef-red",
};

interface RecipeModalProps {
  recipe: Recipe | null;
  onClose: () => void;
}

export function RecipeModal({ recipe, onClose }: RecipeModalProps) {
  if (!recipe) return null;

  const youtubeUrl = `https://www.youtube.com/results?search_query=${encodeURIComponent(recipe.youtubeQuery || recipe.name + " recipe")}`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div className="absolute inset-0 bg-black/50" />
      <div
        className="relative bg-chef-card-white rounded-[20px] max-w-[500px] w-full max-h-[80vh] overflow-y-auto p-7 recipe-modal-scroll"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-7 h-7 rounded-full bg-chef-green flex items-center justify-center hover:bg-chef-green-dark transition-colors"
        >
          <X size={14} className="text-chef-card-white" />
        </button>

        <h2 className="font-bold text-[22px] text-chef-text-dark pr-8 leading-snug">
          {recipe.name}
        </h2>

        <div className="flex items-center gap-2 mt-3 flex-wrap">
          <span className="bg-chef-green text-chef-card-white text-xs font-bold px-3 py-1 rounded-full">
            {recipe.cuisine}
          </span>
          <span className="flex items-center gap-1 text-chef-text-light text-[13px]">
            <Clock size={14} /> {recipe.time} mins
          </span>
          <span className={`${difficultyColors[recipe.difficulty] || ""} text-[13px] font-semibold`}>
            {recipe.difficulty}
          </span>
        </div>

        <h3 className="font-bold text-[16px] text-chef-text-dark mt-5">Ingredients</h3>
        <ul className="mt-2 space-y-1 list-disc list-inside">
          {recipe.ingredients.map((ing, i) => (
            <li key={i} className="text-sm text-chef-text-mid leading-relaxed">{ing}</li>
          ))}
        </ul>

        <h3 className="font-bold text-[16px] text-chef-text-dark mt-5">Instructions</h3>
        <ol className="mt-2 space-y-1 list-decimal list-inside">
          {recipe.instructions.map((step, i) => (
            <li key={i} className="text-sm text-chef-text-mid leading-relaxed">{step}</li>
          ))}
        </ol>

        <a
          href={youtubeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 w-full h-12 rounded-[10px] bg-chef-youtube text-chef-card-white font-bold text-sm flex items-center justify-center gap-2 hover:opacity-90 transition-opacity"
        >
          <ExternalLink size={16} />
          Watch Recipe Tutorial on YouTube
        </a>
      </div>
    </div>
  );
}
