
import React, { useState, useEffect, useCallback } from 'react';
import { Student } from './types';
import Dashboard from './components/Dashboard';
import StudentProfile from './components/StudentProfile';
import Header from './components/Header';
import AddStudentModal from './components/AddStudentModal';

const App: React.FC = () => {
  const [students, setStudents] = useState<Student[]>([]);
  const [selectedStudentId, setSelectedStudentId] = useState<string | null>(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);

  // Initialize data from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('edu_manage_students');
    if (saved) {
      setStudents(JSON.parse(saved));
    }
    const dark = localStorage.getItem('edu_manage_darkmode');
    if (dark === 'true') {
      setIsDarkMode(true);
      document.documentElement.classList.add('dark');
    }
  }, []);

  // Persist data
  useEffect(() => {
    localStorage.setItem('edu_manage_students', JSON.stringify(students));
  }, [students]);

  const toggleDarkMode = () => {
    const newValue = !isDarkMode;
    setIsDarkMode(newValue);
    localStorage.setItem('edu_manage_darkmode', String(newValue));
    if (newValue) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  const addStudent = (studentData: Omit<Student, 'id' | 'attendance' | 'tests' | 'createdAt'>) => {
    const newStudent: Student = {
      ...studentData,
      id: crypto.randomUUID(),
      attendance: [],
      tests: [],
      createdAt: new Date().toISOString(),
    };
    setStudents(prev => [...prev, newStudent]);
    setIsAddModalOpen(false);
  };

  const updateStudent = (updated: Student) => {
    setStudents(prev => prev.map(s => s.id === updated.id ? updated : s));
  };

  const deleteStudent = (id: string) => {
    if (confirm('Are you sure you want to delete this student? All records will be lost.')) {
      setStudents(prev => prev.filter(s => s.id !== id));
      setSelectedStudentId(null);
    }
  };

  const selectedStudent = students.find(s => s.id === selectedStudentId);

  return (
    <div className={`min-h-screen transition-colors duration-200 ${isDarkMode ? 'dark bg-slate-900' : 'bg-slate-50'}`}>
      <Header 
        isDarkMode={isDarkMode} 
        onToggleDark={toggleDarkMode} 
        onAddStudent={() => setIsAddModalOpen(true)}
        onHome={() => setSelectedStudentId(null)}
        students={students}
      />
      
      <main className="max-w-7xl mx-auto px-4 py-8">
        {selectedStudent ? (
          <StudentProfile 
            student={selectedStudent} 
            onUpdate={updateStudent} 
            onDelete={deleteStudent}
            onBack={() => setSelectedStudentId(null)}
          />
        ) : (
          <Dashboard 
            students={students} 
            onSelectStudent={setSelectedStudentId}
            onAddStudent={() => setIsAddModalOpen(true)}
          />
        )}
      </main>

      {isAddModalOpen && (
        <AddStudentModal 
          onClose={() => setIsAddModalOpen(false)} 
          onAdd={addStudent} 
        />
      )}
    </div>
  );
};

export default App;
