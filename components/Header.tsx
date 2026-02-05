
import React from 'react';
import { LayoutDashboard, Moon, Sun, Plus, Download, GraduationCap } from 'lucide-react';
import { Student } from '../types';

interface HeaderProps {
  isDarkMode: boolean;
  onToggleDark: () => void;
  onAddStudent: () => void;
  onHome: () => void;
  students: Student[];
}

const Header: React.FC<HeaderProps> = ({ isDarkMode, onToggleDark, onAddStudent, onHome, students }) => {
  const exportData = () => {
    const dataStr = JSON.stringify(students, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    const exportFileDefaultName = `students_data_${new Date().toISOString().split('T')[0]}.json`;

    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
  };

  return (
    <header className="sticky top-0 z-40 w-full glass border-b border-slate-200 dark:border-slate-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        <div 
          onClick={onHome}
          className="flex items-center gap-2 cursor-pointer group"
        >
          <div className="p-2 bg-indigo-600 rounded-lg group-hover:bg-indigo-700 transition-colors">
            <GraduationCap className="w-6 h-6 text-white" />
          </div>
          <span className="text-xl font-bold tracking-tight text-slate-800 dark:text-white">EduManage</span>
        </div>

        <div className="flex items-center gap-2 md:gap-4">
          <button 
            onClick={exportData}
            className="hidden md:flex items-center gap-2 px-3 py-2 text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
          >
            <Download className="w-4 h-4" />
            Export Data
          </button>
          
          <button 
            onClick={onToggleDark}
            className="p-2 rounded-full hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 transition-colors"
          >
            {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>

          <button 
            onClick={onAddStudent}
            className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg font-semibold text-sm transition-all shadow-lg shadow-indigo-200 dark:shadow-none"
          >
            <Plus className="w-4 h-4" />
            <span className="hidden sm:inline">Add Student</span>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
