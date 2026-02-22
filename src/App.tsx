import { useState, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import type { HarmonyRule } from './utils/colorUtils';
import { generatePalette } from './utils/colorUtils';
import { extractColorFromImage } from './utils/imageUtils';
import { PaletteDisplay } from './components/PaletteDisplay';
import { ColorPicker } from './components/ColorPicker';
import { MockUI } from './components/MockUI';
import { VisionSimulatorFilters } from './components/VisionSimulatorFilters';
import { SavedPalettesDrawer } from './components/SavedPalettesDrawer';
import { usePaletteStorage } from './hooks/usePaletteStorage';
import { Github, LayoutTemplate, Palette, Eye, UploadCloud, Heart } from 'lucide-react';
import { Dialog, DialogContent, DialogTrigger, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

type VisionMode = 'normal' | 'protanopia' | 'deuteranopia' | 'tritanopia' | 'achromatopsia';

function App() {
  const [mainColor, setMainColor] = useState<string>('#6366f1'); // Default nice indigo
  const [rule, setRule] = useState<HarmonyRule>('golden');
  const [visionMode, setVisionMode] = useState<VisionMode>('normal');
  
  const { history, favorites, isFavorite, toggleFavorite, removeFavorite } = usePaletteStorage(mainColor, rule);
  
  const palette = generatePalette(mainColor, rule);

  const handleRestorePalette = useCallback((color: string, r: HarmonyRule) => {
    setMainColor(color);
    setRule(r);
  }, []);

  const onDrop = useCallback(async (acceptedFiles: File[]) => {
    if (acceptedFiles.length > 0) {
      try {
        const hex = await extractColorFromImage(acceptedFiles[0]);
        setMainColor(hex);
      } catch (err) {
        console.error("Failed to extract color from image", err);
      }
    }
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { 'image/*': ['.jpeg', '.jpg', '.png', '.webp'] },
    noClick: true,
    noKeyboard: true
  });

  const visionFilterStyle = { filter: visionMode !== 'normal' ? `url(#${visionMode})` : 'none' };

  return (
    <div {...getRootProps()} className="min-h-screen bg-slate-50 text-slate-900 flex flex-col font-sans selection:bg-indigo-500/30 relative">
      <input {...getInputProps()} />
      <VisionSimulatorFilters />

      {/* Drag & Drop Overlay */}
      {isDragActive && (
        <div className="fixed inset-0 z-[100] bg-zinc-900/60 backdrop-blur-sm flex items-center justify-center border-4 border-indigo-500 border-dashed m-4 rounded-[2rem] transition-all">
          <div className="bg-white p-10 rounded-3xl shadow-2xl flex flex-col items-center pointer-events-none scale-100 animate-in zoom-in-95 duration-200">
            <div className="w-20 h-20 bg-indigo-50 text-indigo-500 rounded-full flex items-center justify-center mb-6">
              <UploadCloud className="w-10 h-10 animate-bounce" />
            </div>
            <h2 className="text-3xl font-bold text-slate-900 tracking-tight">Drop Image Here</h2>
            <p className="text-slate-500 mt-2 font-medium">We'll instantly extract the dominant mathematical color.</p>
          </div>
        </div>
      )}

      {/* Header - Compacted */}
      <header className="px-6 py-4 md:px-12 md:py-6 max-w-7xl mx-auto w-full flex items-center justify-between">
        <div>
          <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight">PiColor</h1>
          <p className="text-slate-500 text-sm font-medium">Harmonic Palette Maker</p>
        </div>
        <div className="flex items-center gap-2">
          <SavedPalettesDrawer 
            history={history} 
            favorites={favorites} 
            onSelect={handleRestorePalette}
            onRemoveFavorite={removeFavorite}
          />
          <a 
            href="https://github.com" 
            target="_blank" 
            rel="noreferrer"
            className="p-2 rounded-full bg-slate-200/50 hover:bg-slate-200 transition-colors text-slate-600 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <Github size={20} />
          </a>
        </div>
      </header>

      {/* Main Content - Reduced Gap and Padded Bottom */}
      <main className="flex-1 flex flex-col max-w-7xl mx-auto w-full px-4 md:px-12 pb-6 gap-6 justify-center">
        <div className="flex flex-col items-center justify-center w-full">
          <section className="w-full max-w-2xl flex flex-col items-center">
            
            <ColorPicker color={mainColor} onChange={setMainColor} />
            
            {/* Action Bar */}
            <div className="mt-6 flex flex-wrap justify-center gap-3 w-full">
              
              <Button 
                variant="outline" 
                onClick={toggleFavorite}
                className={`gap-2 rounded-2xl h-12 px-5 shadow-sm transition-all hover:shadow-md ${isFavorite ? 'border-red-200 text-red-600 bg-red-50/50 hover:bg-red-100/50' : 'border-slate-200 text-slate-600 bg-white hover:bg-slate-50'}`}
              >
                <Heart className={`w-5 h-5 ${isFavorite ? 'fill-red-500 text-red-500' : ''}`} />
                {isFavorite ? 'Saved' : 'Save'}
              </Button>

              <Select value={rule} onValueChange={(r: HarmonyRule) => setRule(r)}>
                <SelectTrigger className="w-[200px] h-12 bg-white rounded-2xl shadow-sm border-slate-200 hover:border-slate-300 transition-colors">
                  <div className="flex items-center gap-2">
                    <Palette className="w-4 h-4 text-slate-500" />
                    <SelectValue placeholder="Harmony Rule" />
                  </div>
                </SelectTrigger>
                <SelectContent className="rounded-xl shadow-lg border-slate-100">
                  <SelectItem value="golden" className="rounded-lg">Golden Ratio</SelectItem>
                  <SelectItem value="analogous" className="rounded-lg">Analogous</SelectItem>
                  <SelectItem value="split-complementary" className="rounded-lg">Split Complementary</SelectItem>
                  <SelectItem value="triadic" className="rounded-lg">Triadic</SelectItem>
                  <SelectItem value="monochromatic" className="rounded-lg">Monochromatic</SelectItem>
                </SelectContent>
              </Select>

              <Select value={visionMode} onValueChange={(m: VisionMode) => setVisionMode(m)}>
                <SelectTrigger className="w-[220px] h-12 bg-white rounded-2xl shadow-sm border-slate-200 hover:border-slate-300 transition-colors">
                  <div className="flex items-center gap-2">
                    <Eye className="w-4 h-4 text-slate-500" />
                    <SelectValue placeholder="Vision Simulator" />
                  </div>
                </SelectTrigger>
                <SelectContent className="rounded-xl shadow-lg border-slate-100">
                  <SelectItem value="normal" className="rounded-lg">Normal Vision</SelectItem>
                  <SelectItem value="protanopia" className="rounded-lg">Protanopia (Red-blind)</SelectItem>
                  <SelectItem value="deuteranopia" className="rounded-lg">Deuteranopia (Green-blind)</SelectItem>
                  <SelectItem value="tritanopia" className="rounded-lg">Tritanopia (Blue-blind)</SelectItem>
                  <SelectItem value="achromatopsia" className="rounded-lg">Achromatopsia (Monochrome)</SelectItem>
                </SelectContent>
              </Select>

              <Dialog>
                <DialogTrigger asChild>
                  <Button variant="outline" className="gap-2 rounded-2xl h-12 px-6 border-indigo-200 text-indigo-700 bg-indigo-50/50 hover:bg-indigo-100/50 shadow-sm transition-all hover:shadow-md">
                    <LayoutTemplate className="w-5 h-5" />
                    Preview Mock UI
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-[95vw] lg:max-w-6xl p-0 overflow-hidden border-none bg-transparent shadow-2xl h-[85vh]">
                  <DialogTitle className="sr-only">Mock UI Preview</DialogTitle>
                  <div className="w-full h-full" style={visionFilterStyle}>
                    <MockUI palette={palette} />
                  </div>
                </DialogContent>
              </Dialog>
            </div>
            
            <div className={`mt-4 transition-opacity duration-300 ${visionMode !== 'normal' ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
              <p className="text-sm font-medium text-amber-600 bg-amber-50 px-4 py-2 rounded-full border border-amber-200">
                You are viewing simulated colors. WCAG scores reflect the original colors.
              </p>
            </div>
          </section>
        </div>
        
        <section className="w-full mt-2 transition-all duration-300" style={visionFilterStyle}>
          <PaletteDisplay colors={palette} rule={rule} />
        </section>
      </main>
    </div>
  );
}

export default App;
