import React from 'react';
import { AppView } from '../types';
import { LayoutDashboard, Target, Calculator, ShieldAlert, ListTodo, Menu, X } from 'lucide-react';

interface LayoutProps {
  currentView: AppView;
  setCurrentView: (view: AppView) => void;
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ currentView, setCurrentView, children }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);

  const navItems = [
    { view: AppView.DASHBOARD, label: '项目总览', icon: <LayoutDashboard size={20} /> },
    { view: AppView.STRATEGY, label: '战略指挥中心', icon: <Target size={20} /> }, 
    { view: AppView.SIMULATOR, label: '利润模型演算', icon: <Calculator size={20} /> },
    { view: AppView.ROADMAP, label: '落地执行路线', icon: <ListTodo size={20} /> },
    { view: AppView.RISK, label: '合规风险评估', icon: <ShieldAlert size={20} /> },
  ];

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden font-sans">
      {/* Sidebar - Desktop (Hidden on Print) */}
      <aside className="hidden md:flex flex-col w-64 bg-slate-900 text-white shadow-xl z-20 print-hide">
        <div className="p-6 border-b border-slate-700 bg-slate-950">
          <h1 className="text-xl font-bold tracking-wider flex items-center gap-2">
            <span className="bg-gradient-to-r from-blue-600 to-indigo-600 px-2 py-0.5 rounded text-sm">PURE</span> Scope
          </h1>
          <p className="text-[10px] text-slate-400 mt-2 uppercase tracking-widest">Strategy Commander</p>
        </div>
        <nav className="flex-1 overflow-y-auto py-6">
          <ul className="space-y-1 px-3">
            {navItems.map((item) => (
              <li key={item.view}>
                <button
                  onClick={() => setCurrentView(item.view)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                    currentView === item.view
                      ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/50'
                      : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                  }`}
                >
                  {item.icon}
                  <span className="font-medium text-sm">{item.label}</span>
                </button>
              </li>
            ))}
          </ul>
        </nav>
        <div className="p-4 border-t border-slate-800 text-xs text-slate-600 text-center bg-slate-950">
           v2.0.1 Stable
        </div>
      </aside>

      {/* Mobile Header (Hidden on Print) */}
      <div className="md:hidden fixed top-0 w-full bg-slate-900 text-white z-30 p-4 flex justify-between items-center shadow-lg mobile-header print-hide">
        <h1 className="font-bold">PureScope Strategy</h1>
        <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 bg-slate-900 z-40 pt-16 px-4 md:hidden print-hide">
           <ul className="space-y-2">
            {navItems.map((item) => (
              <li key={item.view}>
                <button
                  onClick={() => {
                    setCurrentView(item.view);
                    setIsMobileMenuOpen(false);
                  }}
                  className={`w-full flex items-center gap-3 px-4 py-4 rounded-lg text-white ${
                    currentView === item.view ? 'bg-blue-600' : 'hover:bg-slate-800'
                  }`}
                >
                  {item.icon}
                  <span>{item.label}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto pt-16 md:pt-0 relative bg-gray-50 print:bg-white print:pt-0">
        <div className="max-w-7xl mx-auto p-4 md:p-8 min-h-full print:p-0">
          {children}
        </div>
      </main>
    </div>
  );
};

export default Layout;