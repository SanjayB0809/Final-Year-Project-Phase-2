import { CircleCheck } from "lucide-react";
import { motion } from "framer-motion";

interface IngredientsCardProps {
  ingredients: string[];
}

export function IngredientsCard({ ingredients }: IngredientsCardProps) {
  if (!ingredients.length) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-2xl bg-chef-card-white p-5 shadow-sm mt-4"
    >
      <div className="flex items-center gap-2 mb-3">
        <CircleCheck size={20} className="text-chef-green" />
        <span className="font-bold text-[16px] text-chef-text-dark">
          Detected Ingredients ({ingredients.length})
        </span>
      </div>
      <div className="flex flex-wrap gap-2">
        {ingredients.map((ing, i) => (
          <motion.span
            key={ing}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.03 }}
            className="border border-chef-pill-border rounded-full px-3.5 py-1 text-[13px] text-chef-text-dark bg-chef-card-white"
          >
            {ing}
          </motion.span>
        ))}
      </div>
    </motion.div>
  );
}
