
import React, { useState, useMemo } from 'react';
import { Search, UserCircle, Phone, BookOpen, GraduationCap, TrendingUp, Users, CalendarCheck } from 'lucide-react';
import { Student } from '../types';

interface DashboardProps {
  students: Student[];
  onSelectStudent: (id: string) => void;
  onAddStudent: () => void;
}

const Dashboard: React.FC<DashboardProps> = ({ students, onSelectStudent, onAddStudent }) => {
  const [search, setSearch] = useState('');

  const filteredStudents = useMemo(() => {
    const term = search.toLowerCase();
    return students.filter(s => 
      s.name.toLowerCase().includes(term) ||
      s.className.toLowerCase().includes(term) ||
      s.fatherName.toLowerCase().includes(term) ||
      s.mobile.includes(term)
    );
  }, [students, search]);

  const stats = useMemo(() => {
    const total = students.length;
    if (total === 0) return { total: 0, avgAtt: 0, avgPerf: 0 };

    const totalAttendance = students.reduce((acc, s) => {
      if (s.attendance.length === 0) return acc;
      const present = s.attendance.filter(a => a.status === 'present').length;
      return acc + (present / s.attendance.length);
    }, 0);

    const totalPerf = students.reduce((acc, s) => {
      if (s.tests.length === 0) return acc;
      const avg = s.tests.reduce((tAcc, t) => tAcc + (t.marks / t.total), 0) / s.tests.length;
      return acc + avg;
    }, 0);

    return {
      total,
      avgAtt: Math.round((totalAttendance / total) * 100),
      avgPerf: Math.round((totalPerf / total) * 100)
    };
  }, [students]);

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 flex items-center gap-4">
          <div className="p-3 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-xl">
            <Users className="w-6 h-6" />
          </div>
          <div>
            <p className="text-sm font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">Total Students</p>
            <h3 className="text-2xl font-bold text-slate-800 dark:text-white">{stats.total}</h3>
          </div>
        </div>
        <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 flex items-center gap-4">
          <div className="p-3 bg-teal-100 dark:bg-teal-900/30 text-teal-600 dark:text-teal-400 rounded-xl">
            <CalendarCheck className="w-6 h-6" />
          </div>
          <div>
            <p className="text-sm font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">Avg Attendance</p>
            <h3 className="text-2xl font-bold text-slate-800 dark:text-white">{stats.avgAtt}%</h3>
          </div>
        </div>
        <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 flex items-center gap-4">
          <div className="p-3 bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 rounded-xl">
            <TrendingUp className="w-6 h-6" />
          </div>
          <div>
            <p className="text-sm font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">Avg Performance</p>
            <h3 className="text-2xl font-bold text-slate-800 dark:text-white">{stats.avgPerf}%</h3>
          </div>
        </div>
      </div>

      {/* Large Smart Search Bar */}
      <div className="max-w-2xl mx-auto w-full relative group">
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
          <Search className="h-5 w-5 text-slate-400 group-focus-within:text-indigo-500 transition-colors" />
        </div>
        <input
          type="text"
          placeholder="Search by name, class, father name or mobile..."
          className="block w-full pl-11 pr-4 py-4 bg-white dark:bg-slate-800 border-2 border-transparent focus:border-indigo-500 dark:focus:border-indigo-400 rounded-2xl shadow-md text-lg transition-all outline-none dark:text-white"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Student Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredStudents.length > 0 ? (
          filteredStudents.map(student => (
            <div 
              key={student.id}
              onClick={() => onSelectStudent(student.id)}
              className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 hover:shadow-xl hover:-translate-y-1 transition-all cursor-pointer group"
            >
              <div className="flex justify-between items-start mb-4">
                <div className="h-12 w-12 bg-indigo-100 dark:bg-indigo-900/30 rounded-full flex items-center justify-center text-indigo-600 dark:text-indigo-400 font-bold text-xl group-hover:scale-110 transition-transform">
                  {student.name.charAt(0)}
                </div>
                <span className="px-3 py-1 bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 rounded-full text-xs font-bold uppercase tracking-wider">
                  Class {student.className}
                </span>
              </div>
              <h4 className="text-lg font-bold text-slate-800 dark:text-white mb-2">{student.name}</h4>
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
                  <UserCircle className="w-4 h-4" />
                  <span>{student.fatherName}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
                  <Phone className="w-4 h-4" />
                  <span>{student.mobile}</span>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="col-span-full py-20 text-center">
            <div className="inline-block p-6 bg-slate-100 dark:bg-slate-800 rounded-full mb-4">
              <GraduationCap className="w-12 h-12 text-slate-400" />
            </div>
            <h3 className="text-xl font-bold text-slate-700 dark:text-slate-300">No students found</h3>
            <p className="text-slate-500 dark:text-slate-400 mb-6">Try adjusting your search or add a new student.</p>
            <button 
              onClick={onAddStudent}
              className="px-6 py-2 bg-indigo-600 text-white rounded-lg font-semibold hover:bg-indigo-700 transition-colors"
            >
              Add Your First Student
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
