import { ChefHat, ChevronDown } from "lucide-react";
import { motion } from "framer-motion";

interface HeroHeaderProps {
  onGetStarted: () => void;
}

export function HeroHeader({ onGetStarted }: HeroHeaderProps) {
  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center text-center px-4 -mx-4">
      {/* Centered content */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: "easeOut" }}
        className="max-w-[640px]"
      >
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex items-center justify-center gap-3 mb-4"
        >
          <ChefHat size={52} className="text-chef-green drop-shadow-lg" />
        </motion.div>

        <h1 className="text-[62px] max-[480px]:text-[42px] font-bold leading-[1.05] tracking-tight drop-shadow-[0_4px_24px_rgba(0,0,0,0.5)]">
          <span className="text-chef-olive">Recipify</span>{" "}
          <span className="text-chef-green">AI</span>
        </h1>

        <p className="mt-5 text-[18px] max-[480px]:text-[16px] text-chef-text-hero/90 leading-relaxed max-w-[520px] mx-auto drop-shadow-[0_2px_12px_rgba(0,0,0,0.4)]">
          Upload a photo of your ingredients and let AI create delicious recipes instantly
        </p>

        <motion.button
          onClick={onGetStarted}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.5 }}
          className="mt-8 px-8 py-3.5 rounded-full bg-chef-green hover:bg-chef-green-dark text-chef-card-white font-bold text-[16px] shadow-[0_8px_32px_rgba(76,175,80,0.4)] hover:shadow-[0_8px_40px_rgba(76,175,80,0.55)] transition-all duration-300 hover:-translate-y-0.5"
        >
          🍳 Get Started — It's Free
        </motion.button>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 cursor-pointer"
        onClick={onGetStarted}
      >
        <span className="text-chef-text-hero/60 text-xs tracking-widest uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }}
        >
          <ChevronDown size={22} className="text-chef-text-hero/60" />
        </motion.div>
      </motion.div>
    </div>
  );
}
