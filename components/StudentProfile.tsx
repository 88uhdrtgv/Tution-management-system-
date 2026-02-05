
import React, { useState } from 'react';
import { ArrowLeft, User, BookOpen, Calendar, PieChart as PieChartIcon, LineChart as LineChartIcon, Trash2, Plus, Pencil } from 'lucide-react';
import { Student, AttendanceStatus, TestType, TestRecord } from '../types';
import { 
  PieChart, Pie, Cell, ResponsiveContainer, Tooltip as RechartsTooltip, 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Legend 
} from 'recharts';

interface StudentProfileProps {
  student: Student;
  onUpdate: (updated: Student) => void;
  onDelete: (id: string) => void;
  onBack: () => void;
}

const StudentProfile: React.FC<StudentProfileProps> = ({ student, onUpdate, onDelete, onBack }) => {
  const [activeTab, setActiveTab] = useState<'attendance' | 'tests'>('attendance');
  const [showAddTest, setShowAddTest] = useState(false);
  const [newTest, setNewTest] = useState({ name: '', type: TestType.WRITTEN, marks: '', total: '' });

  // Attendance Logic
  const markAttendance = (status: AttendanceStatus) => {
    const today = new Date().toISOString().split('T')[0];
    const existing = student.attendance.find(a => a.date === today);
    
    let newAttendance = [...student.attendance];
    if (existing) {
      newAttendance = newAttendance.map(a => a.date === today ? { ...a, status } : a);
    } else {
      newAttendance.push({ date: today, status });
    }
    
    onUpdate({ ...student, attendance: newAttendance });
  };

  const attendanceStats = (() => {
    const present = student.attendance.filter(a => a.status === AttendanceStatus.PRESENT).length;
    const absent = student.attendance.filter(a => a.status === AttendanceStatus.ABSENT).length;
    return [
      { name: 'Present', value: present, color: '#10b981' },
      { name: 'Absent', value: absent, color: '#ef4444' },
    ];
  })();

  // Test Performance Logic
  const addTest = () => {
    if (!newTest.name || !newTest.marks || !newTest.total) return;
    
    const record: TestRecord = {
      id: crypto.randomUUID(),
      name: newTest.name,
      type: newTest.type,
      marks: parseFloat(newTest.marks),
      total: parseFloat(newTest.total),
      date: new Date().toISOString()
    };
    
    onUpdate({ ...student, tests: [...student.tests, record] });
    setNewTest({ name: '', type: TestType.WRITTEN, marks: '', total: '' });
    setShowAddTest(false);
  };

  const performanceData = student.tests.map(t => ({
    name: t.name,
    percentage: Math.round((t.marks / t.total) * 100)
  }));

  const getPerformanceBadge = (percentage: number) => {
    if (percentage >= 85) return { text: 'Excellent', color: 'bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-300' };
    if (percentage >= 70) return { text: 'Good', color: 'bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300' };
    if (percentage >= 50) return { text: 'Average', color: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/40 dark:text-yellow-300' };
    return { text: 'Needs Improvement', color: 'bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300' };
  };

  return (
    <div className="space-y-8 animate-in slide-in-from-right duration-300">
      <div className="flex items-center justify-between">
        <button onClick={onBack} className="flex items-center gap-2 text-slate-500 hover:text-indigo-600 transition-colors">
          <ArrowLeft className="w-5 h-5" />
          <span>Back to Dashboard</span>
        </button>
        <button 
          onClick={() => onDelete(student.id)}
          className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
        >
          <Trash2 className="w-5 h-5" />
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Student Info */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white dark:bg-slate-800 p-8 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-700 text-center">
            <div className="w-24 h-24 bg-indigo-600 text-white rounded-3xl mx-auto flex items-center justify-center text-4xl font-bold mb-4 shadow-xl shadow-indigo-100 dark:shadow-none">
              {student.name.charAt(0)}
            </div>
            <h2 className="text-2xl font-bold text-slate-800 dark:text-white">{student.name}</h2>
            <p className="text-indigo-600 font-semibold mb-6 uppercase tracking-widest text-sm">Class {student.className}</p>
            
            <div className="space-y-4 text-left border-t border-slate-100 dark:border-slate-700 pt-6">
              <div>
                <label className="text-xs text-slate-400 uppercase font-bold tracking-wider">Father's Name</label>
                <p className="font-medium text-slate-700 dark:text-slate-200">{student.fatherName}</p>
              </div>
              <div>
                <label className="text-xs text-slate-400 uppercase font-bold tracking-wider">Mobile Number</label>
                <p className="font-medium text-slate-700 dark:text-slate-200">{student.mobile}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Tabs & Data */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white dark:bg-slate-800 p-2 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 flex">
            <button 
              onClick={() => setActiveTab('attendance')}
              className={`flex-1 py-3 px-4 rounded-xl font-semibold transition-all flex items-center justify-center gap-2 ${activeTab === 'attendance' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-700'}`}
            >
              <Calendar className="w-4 h-4" />
              Attendance
            </button>
            <button 
              onClick={() => setActiveTab('tests')}
              className={`flex-1 py-3 px-4 rounded-xl font-semibold transition-all flex items-center justify-center gap-2 ${activeTab === 'tests' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-700'}`}
            >
              <BookOpen className="w-4 h-4" />
              Test Performance
            </button>
          </div>

          <div className="bg-white dark:bg-slate-800 p-8 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-700 min-h-[400px]">
            {activeTab === 'attendance' ? (
              <div className="space-y-8">
                <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
                  <div>
                    <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-1">Mark Attendance</h3>
                    <p className="text-slate-500 dark:text-slate-400 text-sm">Mark today's presence status</p>
                  </div>
                  <div className="flex gap-4">
                    <button 
                      onClick={() => markAttendance(AttendanceStatus.PRESENT)}
                      className="px-6 py-2 bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl font-bold shadow-lg shadow-emerald-100 dark:shadow-none transition-all"
                    >
                      Present
                    </button>
                    <button 
                      onClick={() => markAttendance(AttendanceStatus.ABSENT)}
                      className="px-6 py-2 bg-rose-500 hover:bg-rose-600 text-white rounded-xl font-bold shadow-lg shadow-rose-100 dark:shadow-none transition-all"
                    >
                      Absent
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center pt-8 border-t border-slate-100 dark:border-slate-700">
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={attendanceStats}
                          cx="50%"
                          cy="50%"
                          innerRadius={60}
                          outerRadius={80}
                          paddingAngle={5}
                          dataKey="value"
                        >
                          {attendanceStats.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                        <RechartsTooltip />
                        <Legend />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="space-y-4">
                    <h4 className="font-bold text-slate-700 dark:text-slate-300">Quick Stats</h4>
                    <div className="p-4 bg-slate-50 dark:bg-slate-900/50 rounded-2xl flex justify-between">
                      <span className="text-slate-500">Total Present</span>
                      <span className="font-bold text-emerald-600">{attendanceStats[0].value} days</span>
                    </div>
                    <div className="p-4 bg-slate-50 dark:bg-slate-900/50 rounded-2xl flex justify-between">
                      <span className="text-slate-500">Total Absent</span>
                      <span className="font-bold text-rose-600">{attendanceStats[1].value} days</span>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="space-y-8">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-1">Tests & Exams</h3>
                    <p className="text-slate-500 dark:text-slate-400 text-sm">Track academic progress over time</p>
                  </div>
                  <button 
                    onClick={() => setShowAddTest(!showAddTest)}
                    className="p-2 bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 rounded-xl hover:bg-indigo-200 transition-colors"
                  >
                    <Plus className="w-6 h-6" />
                  </button>
                </div>

                {showAddTest && (
                  <div className="p-6 bg-slate-50 dark:bg-slate-900/50 rounded-3xl border border-indigo-100 dark:border-indigo-900/50 animate-in zoom-in-95 duration-200">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                      <input 
                        type="text" 
                        placeholder="Test Name (e.g. Unit Test 1)" 
                        className="p-3 rounded-xl border-0 bg-white dark:bg-slate-800 text-slate-700 dark:text-white outline-none ring-1 ring-slate-200 dark:ring-slate-700 focus:ring-2 focus:ring-indigo-500"
                        value={newTest.name}
                        onChange={e => setNewTest({...newTest, name: e.target.value})}
                      />
                      <select 
                        className="p-3 rounded-xl border-0 bg-white dark:bg-slate-800 text-slate-700 dark:text-white outline-none ring-1 ring-slate-200 dark:ring-slate-700 focus:ring-2 focus:ring-indigo-500"
                        value={newTest.type}
                        onChange={e => setNewTest({...newTest, type: e.target.value as TestType})}
                      >
                        <option value={TestType.WRITTEN}>Written</option>
                        <option value={TestType.ORAL}>Oral</option>
                      </select>
                      <input 
                        type="number" 
                        placeholder="Marks Obtained" 
                        className="p-3 rounded-xl border-0 bg-white dark:bg-slate-800 text-slate-700 dark:text-white outline-none ring-1 ring-slate-200 dark:ring-slate-700 focus:ring-2 focus:ring-indigo-500"
                        value={newTest.marks}
                        onChange={e => setNewTest({...newTest, marks: e.target.value})}
                      />
                      <input 
                        type="number" 
                        placeholder="Total Marks" 
                        className="p-3 rounded-xl border-0 bg-white dark:bg-slate-800 text-slate-700 dark:text-white outline-none ring-1 ring-slate-200 dark:ring-slate-700 focus:ring-2 focus:ring-indigo-500"
                        value={newTest.total}
                        onChange={e => setNewTest({...newTest, total: e.target.value})}
                      />
                    </div>
                    <div className="flex justify-end gap-3">
                      <button onClick={() => setShowAddTest(false)} className="px-4 py-2 text-slate-500 font-bold hover:text-slate-700">Cancel</button>
                      <button onClick={addTest} className="px-6 py-2 bg-indigo-600 text-white rounded-xl font-bold shadow-lg shadow-indigo-100 dark:shadow-none transition-all">Add Record</button>
                    </div>
                  </div>
                )}

                {student.tests.length > 0 ? (
                  <div className="space-y-8">
                    <div className="h-72 w-full">
                      <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={performanceData}>
                          <CartesianGrid strokeDasharray="3 3" vertical={false} />
                          <XAxis dataKey="name" />
                          <YAxis domain={[0, 100]} />
                          <RechartsTooltip />
                          <Line 
                            type="monotone" 
                            dataKey="percentage" 
                            stroke="#4f46e5" 
                            strokeWidth={3} 
                            dot={{ fill: '#4f46e5', strokeWidth: 2, r: 6 }}
                            activeDot={{ r: 8, strokeWidth: 0 }}
                          />
                        </LineChart>
                      </ResponsiveContainer>
                    </div>

                    <div className="space-y-4">
                      <h4 className="font-bold text-slate-700 dark:text-slate-300">History</h4>
                      <div className="overflow-hidden rounded-2xl border border-slate-100 dark:border-slate-700">
                        <table className="w-full text-left">
                          <thead className="bg-slate-50 dark:bg-slate-900/50">
                            <tr>
                              <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Test Name</th>
                              <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider text-center">Score</th>
                              <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider text-right">Performance</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
                            {student.tests.slice().reverse().map(test => {
                              const pct = Math.round((test.marks / test.total) * 100);
                              const badge = getPerformanceBadge(pct);
                              return (
                                <tr key={test.id} className="hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors">
                                  <td className="px-6 py-4">
                                    <p className="font-bold text-slate-800 dark:text-white">{test.name}</p>
                                    <p className="text-xs text-slate-500">{test.type}</p>
                                  </td>
                                  <td className="px-6 py-4 text-center font-bold text-slate-700 dark:text-slate-300">
                                    {test.marks}/{test.total}
                                  </td>
                                  <td className="px-6 py-4 text-right">
                                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${badge.color}`}>
                                      {badge.text} ({pct}%)
                                    </span>
                                  </td>
                                </tr>
                              );
                            })}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="py-12 text-center text-slate-400">
                    <BookOpen className="w-12 h-12 mx-auto mb-4 opacity-20" />
                    <p>No test records found. Add one to start tracking performance.</p>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentProfile;
