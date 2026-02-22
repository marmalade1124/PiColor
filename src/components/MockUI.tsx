import { motion } from "framer-motion";
import type { PaletteColors } from "../utils/colorUtils";
import { getContrastInfo } from "../utils/colorUtils";
import {
  LayoutDashboard,
  Bell,
  Search,
  Users,
  Settings,
  MoreVertical,
  ArrowUpRight,
  Activity,
  CreditCard,
  PieChart
} from "lucide-react";

interface MockUIProps {
  palette: PaletteColors;
}

export function MockUI({ palette }: MockUIProps) {
  // Determine if text should be light or dark based on the main color's contrast
  const mainContrast = getContrastInfo(palette.main);
  const isMainDark = Number(mainContrast.white.ratio) >= 4.5;
  const mainTextColor = isMainDark ? "text-white" : "text-slate-900";
  
  const goldenContrast = getContrastInfo(palette.color2);
  const isGoldenDark = Number(goldenContrast.white.ratio) >= 4.5;
  const goldenTextColor = isGoldenDark ? "text-white" : "text-slate-900";

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="w-full h-full bg-slate-50 rounded-3xl overflow-hidden shadow-[0_8px_30px_rgb(0,0,0,0.04)] ring-1 ring-slate-900/5 flex flex-col items-stretch select-none"
    >
      {/* Mock Browser Header */}
      <div className="h-10 bg-white border-b border-slate-100 flex items-center px-4 gap-2 shrink-0">
        <div className="flex gap-1.5">
          <div className="w-3 h-3 rounded-full bg-slate-200" />
          <div className="w-3 h-3 rounded-full bg-slate-200" />
          <div className="w-3 h-3 rounded-full bg-slate-200" />
        </div>
        <div className="flex-1 mx-4 h-5 bg-slate-50 rounded-md border border-slate-100 flex items-center px-2">
          <Search className="w-3 h-3 text-slate-300" />
        </div>
      </div>

      {/* Mock App Content */}
      <div className="flex flex-1 overflow-hidden">
        
        {/* Mock Sidebar */}
        <div className="w-16 md:w-48 bg-white border-r border-slate-100 flex flex-col p-3 gap-2">
          <div className="h-8 mb-4 flex items-center gap-2 px-2 text-slate-800 font-bold">
            <div className="w-6 h-6 rounded-md shrink-0 flex items-center justify-center" style={{ backgroundColor: palette.main }}>
              <Activity className={`w-4 h-4 ${mainTextColor}`} />
            </div>
            <span className="hidden md:block truncate">NexusApp</span>
          </div>
          
          <div className="flex items-center gap-2 p-2 rounded-lg bg-slate-50 text-slate-700 font-medium text-sm">
            <LayoutDashboard className="w-4 h-4 shrink-0" />
            <span className="hidden md:block">Dashboard</span>
          </div>
          <div className="flex items-center gap-2 p-2 rounded-lg text-slate-400 font-medium text-sm hover:bg-slate-50 transition-colors">
            <Users className="w-4 h-4 shrink-0" />
            <span className="hidden md:block">Customers</span>
          </div>
          <div className="flex items-center gap-2 p-2 rounded-lg text-slate-400 font-medium text-sm hover:bg-slate-50 transition-colors">
            <CreditCard className="w-4 h-4 shrink-0" />
            <span className="hidden md:block">Billing</span>
          </div>
          
          <div className="mt-auto flex items-center gap-2 p-2 rounded-lg text-slate-400 font-medium text-sm hover:bg-slate-50 transition-colors">
            <Settings className="w-4 h-4 shrink-0" />
            <span className="hidden md:block">Settings</span>
          </div>
        </div>

        {/* Mock Main Content Area */}
        <div className="flex-1 p-4 md:p-6 bg-slate-50 overflow-y-auto">
          
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-xl font-bold text-slate-800 tracking-tight">Overview</h1>
            <div className="flex gap-2">
              <button className="w-8 h-8 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-400 shadow-sm">
                <Bell className="w-4 h-4" />
              </button>
              <button 
                className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all shadow-sm ${mainTextColor}`}
                style={{ backgroundColor: palette.main }}
              >
                + New Report
              </button>
            </div>
          </div>

          {/* Stats Cards Using the Palette */}
          <div className="grid grid-cols-1 xl:grid-cols-2 2xl:grid-cols-3 gap-4 mb-6">
            
            {/* Main Color Card */}
            <div 
              className={`p-4 md:p-5 rounded-2xl shadow-sm flex flex-col gap-3 relative overflow-hidden ${mainTextColor}`}
              style={{ backgroundColor: palette.main }}
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl -mr-10 -mt-10 pointer-events-none" />
              
              <div className="flex justify-between items-start z-10">
                <div className="p-2 rounded-xl bg-white/20 backdrop-blur-md mix-blend-overlay">
                  <Activity className="w-5 h-5" />
                </div>
                <MoreVertical className="w-5 h-5 opacity-70" />
              </div>
              <div className="z-10 mt-2">
                <p className="opacity-80 text-xs font-medium uppercase tracking-wider mb-1 truncate">Total Revenue</p>
                <h3 className="text-2xl md:text-3xl font-bold tracking-tight truncate">$84,290</h3>
              </div>
            </div>

            {/* Golden Angle Card (Accent) */}
            <div 
              className={`p-4 md:p-5 rounded-2xl shadow-sm flex flex-col gap-3 relative overflow-hidden ${goldenTextColor}`}
              style={{ backgroundColor: palette.color2 }}
            >
              <div className="absolute bottom-0 right-0 w-24 h-24 bg-black/10 rounded-full blur-xl -mr-6 -mb-6 pointer-events-none" />
              
              <div className="flex justify-between items-start z-10">
                <div className="p-2 rounded-xl bg-black/10 backdrop-blur-md mix-blend-overlay">
                  <PieChart className="w-5 h-5" />
                </div>
                <MoreVertical className="w-5 h-5 opacity-70" />
              </div>
              <div className="z-10 mt-2">
                <p className="opacity-80 text-xs font-medium uppercase tracking-wider mb-1 truncate">Conversion</p>
                <div className="flex items-center gap-2 flex-wrap">
                  <h3 className="text-2xl md:text-3xl font-bold tracking-tight truncate">12.5%</h3>
                  <span className="flex items-center text-xs font-medium bg-black/10 px-1.5 py-0.5 rounded-md"><ArrowUpRight className="w-3 h-3 mr-0.5" /> 2.1%</span>
                </div>
              </div>
            </div>

            {/* Desaturated Card (Secondary) */}
            <div 
              className="p-4 md:p-5 rounded-2xl shadow-sm flex flex-col gap-3 relative overflow-hidden border border-slate-200"
              style={{ backgroundColor: 'white' }}
            >
              <div className="flex justify-between items-start z-10">
                <div 
                  className="p-2 rounded-xl"
                  style={{ backgroundColor: `${palette.color3}20`, color: palette.color3 }} // 20% opacity background
                >
                  <Users className="w-5 h-5" />
                </div>
                <MoreVertical className="w-5 h-5 text-slate-400" />
              </div>
              <div className="z-10 mt-2">
                <p className="text-slate-500 text-xs font-medium uppercase tracking-wider mb-1 truncate">Active Users</p>
                <h3 className="text-2xl md:text-3xl font-bold tracking-tight text-slate-800 truncate" style={{ color: palette.color3 }}>4,192</h3>
              </div>
            </div>

          </div>

          {/* Table/List Area using borders and accents */}
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-4">
             <div className="flex justify-between items-center mb-4">
                <h3 className="text-sm font-bold text-slate-800">Recent Transactions</h3>
                <span className="text-xs font-medium hover:underline cursor-pointer" style={{ color: palette.main }}>View All</span>
             </div>
             {[1, 2, 3].map((_, i) => (
               <div key={i} className="flex items-center justify-between py-3 border-b border-slate-100 last:border-0">
                 <div className="flex items-center gap-3">
                   <div className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold" style={{ backgroundColor: i === 0 ? palette.main : i === 1 ? palette.color2 : palette.color3 }}>
                     T{i + 1}
                   </div>
                   <div>
                     <p className="text-sm font-medium text-slate-800">Payment Processed</p>
                     <p className="text-xs text-slate-500">Just now</p>
                   </div>
                 </div>
                 <span className="text-sm font-semibold text-slate-700">+$250.00</span>
               </div>
             ))}
          </div>

        </div>
      </div>
    </motion.div>
  );
}
