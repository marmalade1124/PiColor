import { Input } from "@/components/ui/input";
import { Dices } from "lucide-react";
import { isValidHex } from "../utils/colorUtils";
import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import Wheel from '@uiw/react-color-wheel';
import { hexToHsva, hsvaToHex } from '@uiw/color-convert';
import { animate } from "framer-motion";
import { colord } from "colord";

interface ColorPickerProps {
  color: string;
  onChange: (color: string) => void;
}

const PRESET_COLORS = [
  "#f43f5e", // Rose
  "#8b5cf6", // Violet
  "#3b82f6", // Blue
  "#10b981", // Emerald
  "#f59e0b", // Amber
];

export function ColorPicker({ color, onChange }: ColorPickerProps) {
  const [inputValue, setInputValue] = useState(color);
  const [displayedHsva, setDisplayedHsva] = useState(() => hexToHsva(color));
  
  const isDragging = useRef(false);
  const dragTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Smoothly animate the wheel handle when color changes externally (presets/randomizer)
  useEffect(() => {
    setInputValue(color);
    
    if (!isDragging.current && isValidHex(color)) {
      const targetHsva = hexToHsva(color);
      const startHsva = displayedHsva;
      
      // Calculate shortest distance on a 360-degree circle for Hue
      let startH = startHsva?.h || 0;
      let targetH = targetHsva?.h || 0;
      const diff = targetH - startH;
      
      if (diff > 180) startH += 360;
      else if (diff < -180) targetH += 360;

      const startS = startHsva?.s || 0;
      const targetS = targetHsva?.s || 0;
      const startV = startHsva?.v || 0;
      const targetV = targetHsva?.v || 0;
      const startA = startHsva?.a ?? 1; // Alpha might be 0, so use ?? for default
      const targetA = targetHsva?.a ?? 1;
      
      const controls = animate(0, 1, {
        duration: 0.5,
        ease: [0.32, 0.72, 0, 1], // smooth deceleration
        onUpdate: (t) => {
          let currentH = startH + (targetH - startH) * t;
          currentH = currentH % 360;
          if (currentH < 0) currentH += 360;
          
          setDisplayedHsva({
            h: currentH,
            s: startS + (targetS - startS) * t,
            v: startV + (targetV - startV) * t,
            a: startA + (targetA - startA) * t,
          });
        }
      });
      return () => controls.stop();
    }
  }, [color]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newVal = e.target.value;
    
    // Always allow typing (so users can clear the box and type character by character)
    setInputValue(newVal);
    
    // colord requires the # prefix to parse hex strings correctly during manual typing
    const formatted = newVal.startsWith('#') ? newVal : `#${newVal}`;
    
    // Only fire onChange to update the whole app & color wheel if it's a completely valid hex
    if (isValidHex(formatted)) {
      onChange(formatted);
      // We purposefully DO NOT update displayedHsva here, the `useEffect` listening to `color` will do that smoothly!
    }
  };

  const handleWheelChange = (newColor: any) => {
    isDragging.current = true;
    setDisplayedHsva(newColor.hsva);
    
    const hex = hsvaToHex(newColor.hsva);
    setInputValue(hex);
    onChange(hex);

    // Release drag lock after user stops interacting
    if (dragTimeout.current) clearTimeout(dragTimeout.current);
    dragTimeout.current = setTimeout(() => {
      isDragging.current = false;
    }, 150);
  };

  const handleRandomize = () => {
    // Generate a vibrant, pleasant color by locking saturation and value high
    const h = Math.floor(Math.random() * 360);
    const randomHex = colord({ h, s: 80, v: 90 }).toHex();
    onChange(randomHex);
  };

  return (
    <div className="flex flex-col md:flex-row gap-6 p-4 md:p-6 bg-white rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] ring-1 ring-slate-900/5 items-center md:items-stretch">
      
      {/* Left side: Live Color Wheel */}
      <div className="flex shrink-0 items-center justify-center bg-slate-50/50 p-2 rounded-full border border-slate-100 relative group overflow-hidden">
        <div className="absolute inset-0 rounded-full shadow-[inset_0_2px_8px_rgba(0,0,0,0.05)] pointer-events-none z-10" />
        <Wheel
          color={displayedHsva}
          onChange={handleWheelChange}
          width={180}
          height={180}
          className="shadow-sm transition-transform duration-300 group-hover:scale-[1.02]"
        />
      </div>

      {/* Right side: Inputs & Presets */}
      <div className="flex flex-col gap-6 justify-center flex-1 w-full max-w-sm">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-slate-900 mb-1">Select Main Color</h2>
          <p className="text-sm text-slate-500 leading-relaxed">Adjust the wheel, enter a hex code, or use a preset to generate a new golden ratio palette.</p>
        </div>

        <div className="flex gap-3">
          {/* Hex Text Input */}
          <div className="flex-1">
            <div className="relative flex items-center">
              <span className="absolute left-4 text-slate-400 font-mono text-lg select-none">#</span>
              <Input 
                value={inputValue.replace('#', '')} 
                onChange={handleInputChange}
                className="pl-8 h-12 md:h-14 text-lg font-mono uppercase font-semibold bg-slate-50 border-slate-200 shadow-none focus-visible:ring-indigo-500/20 focus-visible:border-indigo-500 rounded-2xl w-full"
                placeholder="000000"
                maxLength={6}
              />
            </div>
          </div>

          <Button 
            variant="outline" 
            size="icon" 
            onClick={handleRandomize}
            className="h-12 w-12 md:h-14 md:w-14 shrink-0 rounded-2xl bg-slate-50 border-slate-200 text-slate-600 hover:text-indigo-600 hover:bg-indigo-50 hover:border-indigo-200 transition-colors"
            title="Randomize Color"
          >
            <Dices className="h-5 w-5" />
          </Button>
        </div>

        <div className="pt-2">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3">Quick Presets</p>
          <div className="flex flex-wrap gap-2.5">
            {PRESET_COLORS.map((preset) => (
              <button
                key={preset}
                onClick={() => onChange(preset)}
                className="w-8 h-8 md:w-10 md:h-10 rounded-full shadow-sm ring-1 ring-slate-900/10 hover:scale-110 hover:shadow-md transition-all focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                style={{ backgroundColor: preset }}
                aria-label={`Select ${preset}`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
