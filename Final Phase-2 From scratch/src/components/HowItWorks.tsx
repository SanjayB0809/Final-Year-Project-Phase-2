import { Camera, Bot, ChefHat } from "lucide-react";

const steps = [
  { num: 1, icon: Camera, label: "Upload Photo", desc: "Take or upload a photo of your ingredients" },
  { num: 2, icon: Bot, label: "AI Detection", desc: "Our AI identifies all visible ingredients" },
  { num: 3, icon: ChefHat, label: "Get Recipes", desc: "Receive 21+ recipes from world cuisines" },
];

export function HowItWorks() {
  return (
    <div className="rounded-[20px] bg-chef-card-dark p-6 mt-4">
      <h2 className="text-[22px] font-bold text-chef-olive text-center mb-5">
        How It Works
      </h2>
      <div className="grid grid-cols-3 gap-4 max-[480px]:grid-cols-1">
        {steps.map((s) => (
          <div key={s.num} className="flex flex-col items-center text-center">
            <div className="w-7 h-7 rounded-full bg-chef-green flex items-center justify-center text-chef-card-white text-sm font-bold">
              {s.num}
            </div>
            <s.icon size={32} className="text-chef-green mt-3" />
            <p className="font-bold text-chef-card-white text-sm mt-2">{s.label}</p>
            <p className="text-chef-text-light text-xs mt-1 max-w-[180px]">{s.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
