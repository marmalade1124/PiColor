import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger, SheetDescription } from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { History, Heart, Trash2, ArrowRight } from 'lucide-react';
import type { PaletteRecord } from '../hooks/usePaletteStorage';
import type { HarmonyRule } from '../utils/colorUtils';

interface SavedPalettesDrawerProps {
  history: PaletteRecord[];
  favorites: PaletteRecord[];
  onSelect: (color: string, rule: HarmonyRule) => void;
  onRemoveFavorite: (id: string) => void;
}

export function SavedPalettesDrawer({ history, favorites, onSelect, onRemoveFavorite }: SavedPalettesDrawerProps) {
  
  const PaletteItem = ({ item, isFavorite }: { item: PaletteRecord, isFavorite: boolean }) => (
    <div 
      className="group flex flex-col gap-2 p-3 rounded-xl border border-slate-100 bg-white shadow-sm hover:shadow-md hover:border-indigo-100 transition-all cursor-pointer"
      onClick={() => onSelect(item.mainColor, item.rule)}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div 
            className="w-6 h-6 rounded-full shadow-inner border border-black/5" 
            style={{ backgroundColor: item.mainColor }} 
          />
          <span className="font-semibold text-sm font-mono text-slate-700">{item.mainColor.toUpperCase()}</span>
        </div>
        
        {isFavorite && (
          <button 
            onClick={(e) => {
              e.stopPropagation();
              onRemoveFavorite(item.id);
            }}
            className="p-1.5 rounded-md text-slate-400 hover:text-red-500 hover:bg-red-50 transition-colors opacity-0 group-hover:opacity-100 focus:opacity-100"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        )}
      </div>
      <div className="flex items-center justify-between text-xs text-slate-500">
        <span className="capitalize">{item.rule.replace('-', ' ')}</span>
        <span className="flex items-center text-indigo-500 font-medium opacity-0 group-hover:opacity-100 transition-opacity">
          Load <ArrowRight className="w-3 h-3 ml-1" />
        </span>
      </div>
    </div>
  );

  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" className="rounded-full bg-slate-200/50 hover:bg-slate-200 text-slate-600 focus:ring-2 focus:ring-indigo-500 relative">
          <History className="w-5 h-5" />
          {favorites.length > 0 && (
            <span className="absolute top-0 right-0 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-slate-50"></span>
          )}
        </Button>
      </SheetTrigger>
      
      <SheetContent className="w-full sm:max-w-md overflow-y-auto bg-slate-50/95 backdrop-blur-xl border-l-slate-200/60 p-0 flex flex-col">
        <div className="px-6 py-6 border-b border-slate-200/50 bg-white/50 sticky top-0 z-10">
          <SheetHeader>
            <SheetTitle className="text-2xl font-bold flex items-center gap-2">
              <History className="w-6 h-6 text-indigo-500" /> Activity
            </SheetTitle>
            <SheetDescription>
              View your recent generations and saved palettes.
            </SheetDescription>
          </SheetHeader>
        </div>

        <div className="flex-1 p-6 flex flex-col gap-8">
          
          {/* Favorites Section */}
          <section className="flex flex-col gap-3">
            <h3 className="font-semibold text-sm text-slate-500 flex items-center gap-2 uppercase tracking-wider">
              <Heart className="w-4 h-4 text-red-500 fill-red-500" /> Favorites
            </h3>
            <div className="flex flex-col gap-3">
              {favorites.length === 0 ? (
                <p className="text-sm text-slate-400 bg-white p-4 rounded-xl border border-slate-100 border-dashed text-center">
                  No favorites yet. Click the heart icon to save beautiful palettes here!
                </p>
              ) : (
                favorites.map(fav => <PaletteItem key={fav.id} item={fav} isFavorite={true} />)
              )}
            </div>
          </section>

          {/* History Section */}
          <section className="flex flex-col gap-3">
            <h3 className="font-semibold text-sm text-slate-500 flex items-center gap-2 uppercase tracking-wider">
              <History className="w-4 h-4 text-slate-400" /> Recent History
            </h3>
            <div className="flex flex-col gap-3">
              {history.length === 0 ? (
                <p className="text-sm text-slate-400 bg-white p-4 rounded-xl border border-slate-100 border-dashed text-center">
                  Generating colors will automatically appear here.
                </p>
              ) : (
                history.map(hist => <PaletteItem key={hist.id} item={hist} isFavorite={false} />)
              )}
            </div>
          </section>
          
        </div>
      </SheetContent>
    </Sheet>
  );
}
