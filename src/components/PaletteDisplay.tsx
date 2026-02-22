import type { PaletteColors, HarmonyRule } from "../utils/colorUtils";
import { getContrastInfo } from "../utils/colorUtils";
import { motion, AnimatePresence } from "framer-motion";
import { Copy, Check } from "lucide-react";
import { useState } from "react";
import { colord } from "colord";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

interface PaletteDisplayProps {
  colors: PaletteColors;
  rule: HarmonyRule;
}

export function PaletteDisplay({ colors, rule }: PaletteDisplayProps) {
  let c2Label = "";
  let c2Desc = "";
  let c3Label = "";
  let c3Desc = "";

  switch (rule) {
    case 'golden':
      c2Label = "Golden Angle"; c2Desc = "Rotated +137.5 deg.";
      c3Label = "Desaturated"; c3Desc = "Lowered saturation by 60%.";
      break;
    case 'analogous':
      c2Label = "Analogous Right"; c2Desc = "Rotated +30 deg.";
      c3Label = "Analogous Left"; c3Desc = "Rotated -30 deg.";
      break;
    case 'triadic':
      c2Label = "Triadic Right"; c2Desc = "Rotated +120 deg.";
      c3Label = "Triadic Left"; c3Desc = "Rotated +240 deg.";
      break;
    case 'split-complementary':
      c2Label = "Split Comp. Right"; c2Desc = "Rotated +150 deg.";
      c3Label = "Split Comp. Left"; c3Desc = "Rotated +210 deg.";
      break;
    case 'monochromatic':
      c2Label = "Tint / Shade 1"; c2Desc = "Adjusted lightness by 30%.";
      c3Label = "Tint / Shade 2"; c3Desc = "Adjusted lightness by 60%.";
      break;
  }

  return (
    <div className="flex flex-col md:flex-row gap-4 h-full w-full min-h-[400px]">
      <ColorCard 
        color={colors.main} 
        label="Main Color" 
        description="Your selected color base."
        delay={0}
      />
      <ColorCard 
        color={colors.color2} 
        label={c2Label} 
        description={c2Desc}
        delay={0.1}
      />
      <ColorCard 
        color={colors.color3} 
        label={c3Label} 
        description={c3Desc}
        delay={0.2}
      />
    </div>
  );
}

function ColorCard({ 
  color, 
  label, 
  description,
  delay 
}: { 
  color: string; 
  label: string; 
  description: string;
  delay: number;
}) {
  const [copied, setCopied] = useState(false);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(color);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const isDark = colord(color).isDark();
  const textColorClass = isDark ? "text-white" : "text-black";
  const descColorClass = isDark ? "text-white/70" : "text-black/60";
  const iconBg = isDark ? "bg-white/20 hover:bg-white/30" : "bg-black/10 hover:bg-black/20";
  const contrastInfo = getContrastInfo(color);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay, ease: [0.23, 1, 0.32, 1] }}
      className="flex-1 rounded-3xl p-6 md:p-8 flex flex-col justify-between group shadow-sm transition-all duration-300 relative overflow-hidden ring-1 ring-black/5 min-h-[160px] md:min-h-full"
      style={{ backgroundColor: color }}
    >
      {/* Background radial gradient overlay for slight depth */}
      <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-black/5 pointer-events-none" />
      
      <div className={`relative z-10 flex flex-col gap-1 ${textColorClass}`}>
        <h3 className="font-semibold text-lg md:text-xl tracking-tight">{label}</h3>
        <p className={`text-sm ${descColorClass}`}>{description}</p>
        
        {/* WCAG Accessibility Info */}
        <div className="mt-4 flex flex-col gap-2">
          <div className="flex items-center justify-between text-xs font-semibold bg-black/10 dark:bg-white/10 p-2.5 rounded-xl backdrop-blur-md border border-white/10 shadow-sm mix-blend-overlay">
            <span className="flex items-center gap-1.5"><div className="w-3 h-3 rounded-full bg-white shadow-sm ring-1 ring-black/10" /> On White</span>
            <span className="opacity-90">{contrastInfo.white.ratio}:1 <span className="opacity-80 font-normal">({contrastInfo.white.rating})</span></span>
          </div>
          <div className="flex items-center justify-between text-xs font-semibold bg-white/20 dark:bg-black/20 p-2.5 rounded-xl backdrop-blur-md border border-black/10 shadow-sm mix-blend-overlay">
            <span className="flex items-center gap-1.5"><div className="w-3 h-3 rounded-full bg-black shadow-sm ring-1 ring-white/10" /> On Black</span>
            <span className="opacity-90">{contrastInfo.black.ratio}:1 <span className="opacity-80 font-normal">({contrastInfo.black.rating})</span></span>
          </div>
        </div>
      </div>

      <div className="relative z-10 flex items-center justify-between mt-auto pt-8">
        <div>
          <p className={`text-2xl md:text-3xl font-bold tracking-tighter uppercase ${textColorClass}`}>
            {color}
          </p>
          <p className={`text-xs mt-1 font-mono uppercase ${descColorClass}`}>
            {colord(color).toRgbString()}
          </p>
        </div>

        <TooltipProvider delayDuration={200}>
          <Tooltip>
            <TooltipTrigger asChild>
              <button
                onClick={copyToClipboard}
                className={`p-3 rounded-full transition-all focus:outline-none focus:ring-2 focus:ring-offset-2 ${iconBg} ${textColorClass}`}
                aria-label="Copy to clipboard"
                title="Copy color"
              >
                <AnimatePresence mode="popLayout" initial={false}>
                  {copied ? (
                    <motion.div
                      key="check"
                      initial={{ scale: 0, rotate: -45 }}
                      animate={{ scale: 1, rotate: 0 }}
                      exit={{ scale: 0, rotate: 45 }}
                    >
                      <Check size={20} className="text-green-400" />
                    </motion.div>
                  ) : (
                    <motion.div
                      key="copy"
                      initial={{ scale: 0, rotate: 45 }}
                      animate={{ scale: 1, rotate: 0 }}
                      exit={{ scale: 0, rotate: -45 }}
                    >
                      <Copy size={20} />
                    </motion.div>
                  )}
                </AnimatePresence>
              </button>
            </TooltipTrigger>
            <TooltipContent side="top">
              <p>{copied ? "Copied!" : "Copy Hex"}</p>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      </div>
    </motion.div>
  );
}
