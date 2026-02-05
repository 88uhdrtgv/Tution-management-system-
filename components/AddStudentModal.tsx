
import React, { useState } from 'react';
import { X, User, Users, Phone, Shield } from 'lucide-react';

interface AddStudentModalProps {
  onClose: () => void;
  onAdd: (data: { name: string, className: string, fatherName: string, mobile: string }) => void;
}

const AddStudentModal: React.FC<AddStudentModalProps> = ({ onClose, onAdd }) => {
  const [formData, setFormData] = useState({
    name: '',
    className: '',
    fatherName: '',
    mobile: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.className || !formData.fatherName || !formData.mobile) {
      alert('Please fill all fields');
      return;
    }
    onAdd(formData);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-300" onClick={onClose}></div>
      <div className="bg-white dark:bg-slate-800 w-full max-w-md rounded-3xl shadow-2xl overflow-hidden relative z-10 animate-in zoom-in-95 duration-200">
        <div className="px-8 py-6 border-b border-slate-100 dark:border-slate-700 flex justify-between items-center bg-indigo-600">
          <h3 className="text-xl font-bold text-white">Add New Student</h3>
          <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full text-white transition-colors">
            <X className="w-6 h-6" />
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="p-8 space-y-6">
          <div className="space-y-4">
            <div className="relative group">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1 block">Full Name</label>
              <div className="flex items-center bg-slate-50 dark:bg-slate-900 rounded-2xl p-3 ring-1 ring-slate-200 dark:ring-slate-700 group-focus-within:ring-2 group-focus-within:ring-indigo-500 transition-all">
                <User className="w-5 h-5 text-slate-400 mr-3" />
                <input 
                  type="text" 
                  placeholder="Student's Name" 
                  className="bg-transparent border-none outline-none w-full text-slate-800 dark:text-white font-medium"
                  value={formData.name}
                  onChange={e => setFormData({...formData, name: e.target.value})}
                  autoFocus
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="relative group">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1 block">Class</label>
                <div className="flex items-center bg-slate-50 dark:bg-slate-900 rounded-2xl p-3 ring-1 ring-slate-200 dark:ring-slate-700 group-focus-within:ring-2 group-focus-within:ring-indigo-500 transition-all">
                  <Users className="w-5 h-5 text-slate-400 mr-3" />
                  <input 
                    type="text" 
                    placeholder="e.g. 10" 
                    className="bg-transparent border-none outline-none w-full text-slate-800 dark:text-white font-medium"
                    value={formData.className}
                    onChange={e => setFormData({...formData, className: e.target.value})}
                  />
                </div>
              </div>

              <div className="relative group">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1 block">Mobile</label>
                <div className="flex items-center bg-slate-50 dark:bg-slate-900 rounded-2xl p-3 ring-1 ring-slate-200 dark:ring-slate-700 group-focus-within:ring-2 group-focus-within:ring-indigo-500 transition-all">
                  <Phone className="w-5 h-5 text-slate-400 mr-3" />
                  <input 
                    type="text" 
                    placeholder="Mobile No" 
                    className="bg-transparent border-none outline-none w-full text-slate-800 dark:text-white font-medium"
                    value={formData.mobile}
                    onChange={e => setFormData({...formData, mobile: e.target.value})}
                  />
                </div>
              </div>
            </div>

            <div className="relative group">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1 block">Father's Name</label>
              <div className="flex items-center bg-slate-50 dark:bg-slate-900 rounded-2xl p-3 ring-1 ring-slate-200 dark:ring-slate-700 group-focus-within:ring-2 group-focus-within:ring-indigo-500 transition-all">
                <Shield className="w-5 h-5 text-slate-400 mr-3" />
                <input 
                  type="text" 
                  placeholder="Father's Name" 
                  className="bg-transparent border-none outline-none w-full text-slate-800 dark:text-white font-medium"
                  value={formData.fatherName}
                  onChange={e => setFormData({...formData, fatherName: e.target.value})}
                />
              </div>
            </div>
          </div>

          <button 
            type="submit"
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-4 rounded-2xl shadow-xl shadow-indigo-100 dark:shadow-none transition-all transform active:scale-[0.98]"
          >
            Add Student Profile
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddStudentModal;
