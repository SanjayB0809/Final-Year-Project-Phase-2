interface FilterBarProps {
  mealType: string;
  cuisine: string;
  onMealChange: (val: string) => void;
  onCuisineChange: (val: string) => void;
}

const mealTypes = [
  { label: "All", emoji: "" },
  { label: "Breakfast", emoji: "🍳" },
  { label: "Lunch", emoji: "🌞" },
  { label: "Dinner", emoji: "🍽" },
  { label: "Snacks", emoji: "🍿" },
];

const cuisines = [
  "All Cuisines", "American", "Asian", "French", "Indian",
  "Italian", "Mediterranean", "Mexican", "Middle Eastern", "Spanish",
];

export function FilterBar({ mealType, cuisine, onMealChange, onCuisineChange }: FilterBarProps) {
  return (
    <div className="mt-4 space-y-2">
      <div className="flex flex-wrap gap-2">
        {mealTypes.map((m) => (
          <button
            key={m.label}
            onClick={() => onMealChange(m.label)}
            className={`h-9 px-4 rounded-full text-sm font-bold transition-colors ${
              mealType === m.label
                ? "bg-chef-green text-chef-card-white"
                : "bg-chef-card-white text-chef-text-mid border border-chef-pill-border"
            }`}
          >
            {m.emoji ? `${m.emoji} ${m.label}` : m.label}
          </button>
        ))}
      </div>
      <div className="flex flex-wrap gap-2">
        {cuisines.map((c) => (
          <button
            key={c}
            onClick={() => onCuisineChange(c)}
            className={`h-9 px-4 rounded-full text-sm font-bold transition-colors ${
              cuisine === c
                ? "bg-chef-orange text-chef-card-white"
                : "bg-chef-card-white text-chef-text-mid border border-chef-pill-border"
            }`}
          >
            {c}
          </button>
        ))}
      </div>
    </div>
  );
}
