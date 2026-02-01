import { Code2, User } from 'lucide-react';

interface NavbarProps {
  activeTab: 'problems' | 'playground' | 'history';
  onTabChange: (tab: 'problems' | 'playground' | 'history') => void;
}

export function Navbar({ activeTab, onTabChange }: NavbarProps) {
  return (
    <nav className="h-14 bg-[#1a1a1a] border-b border-[#2d2d2d] flex items-center justify-between px-6">
      {/* Logo */}
      <div className="flex items-center gap-2">
        <Code2 className="w-6 h-6 text-[#ffa116]" />
        <span className="text-xl font-semibold text-white">SnapSolve AI</span>
      </div>

      {/* Navigation Tabs */}
      <div className="flex items-center gap-1">
        <button
          onClick={() => onTabChange('problems')}
          className={`px-4 py-2 rounded-md transition-colors ${
            activeTab === 'problems'
              ? 'bg-[#2d2d2d] text-white'
              : 'text-gray-400 hover:text-white hover:bg-[#252525]'
          }`}
        >
          Problems
        </button>
        <button
          onClick={() => onTabChange('playground')}
          className={`px-4 py-2 rounded-md transition-colors ${
            activeTab === 'playground'
              ? 'bg-[#2d2d2d] text-white'
              : 'text-gray-400 hover:text-white hover:bg-[#252525]'
          }`}
        >
          Playground
        </button>
        <button
          onClick={() => onTabChange('history')}
          className={`px-4 py-2 rounded-md transition-colors ${
            activeTab === 'history'
              ? 'bg-[#2d2d2d] text-white'
              : 'text-gray-400 hover:text-white hover:bg-[#252525]'
          }`}
        >
          History
        </button>
      </div>

      {/* Profile Icon */}
      <div className="flex items-center">
        <button className="w-9 h-9 rounded-full bg-[#2d2d2d] flex items-center justify-center hover:bg-[#3d3d3d] transition-colors">
          <User className="w-5 h-5 text-gray-400" />
        </button>
      </div>
    </nav>
  );
}
