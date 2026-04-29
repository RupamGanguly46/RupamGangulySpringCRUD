import React, { useState, useEffect } from 'react';

export default function StudentModal({ isOpen, onClose, onSave, studentToEdit }) {
  const [formData, setFormData] = useState({ name: '', email: '', course: '' });

  useEffect(() => {
    if (studentToEdit) {
      setFormData({
        name: studentToEdit.name,
        email: studentToEdit.email,
        course: studentToEdit.course
      });
    } else {
      setFormData({ name: '', email: '', course: '' });
    }
  }, [studentToEdit, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData, studentToEdit?.id);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-[20px] flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-[#0F172A]/80 border border-white/10 rounded-xl shadow-[0_20px_60px_rgba(0,0,0,0.8),inset_0_1px_0_rgba(255,255,255,0.1)] overflow-hidden relative flex flex-col">
        <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-primary/50 to-transparent"></div>
        <div className="px-6 py-5 border-b border-white/5 flex justify-between items-center">
          <div>
            <h2 className="font-headline-md text-2xl font-bold text-on-surface">
              {studentToEdit ? 'Update Student' : 'Add Student'}
            </h2>
            <p className="text-on-surface-variant text-sm font-normal mt-1">
              {studentToEdit ? 'Modify enrollment details for this record.' : 'Register a new student record.'}
            </p>
          </div>
          <button type="button" onClick={onClose} className="text-outline hover:text-on-surface transition-colors duration-300 flex items-center justify-center">
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="px-6 py-6 flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <label className="font-label-sm text-sm text-on-surface-variant" htmlFor="name">Full Name</label>
              <div className="relative group">
                <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline group-focus-within:text-primary transition-colors">person</span>
                <input required id="name" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full bg-surface-container-low border border-outline-variant rounded-lg py-2.5 pl-10 pr-4 text-on-surface text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/50 transition-all shadow-inner" placeholder="John Doe" type="text" />
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <label className="font-label-sm text-sm text-on-surface-variant" htmlFor="email">Email Address</label>
              <div className="relative group">
                <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline group-focus-within:text-primary transition-colors">mail</span>
                <input required id="email" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} className="w-full bg-surface-container-low border border-outline-variant rounded-lg py-2.5 pl-10 pr-4 text-on-surface text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/50 transition-all shadow-inner" placeholder="john@example.com" type="email" />
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <label className="font-label-sm text-sm text-on-surface-variant" htmlFor="course">Course Name</label>
              <div className="relative group">
                <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline group-focus-within:text-primary transition-colors">school</span>
                <input required id="course" value={formData.course} onChange={e => setFormData({...formData, course: e.target.value})} className="w-full bg-surface-container-low border border-outline-variant rounded-lg py-2.5 pl-10 pr-4 text-on-surface text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/50 transition-all shadow-inner" placeholder="Computer Science 101" type="text" />
              </div>
            </div>
          </div>
          <div className="px-6 py-5 bg-surface-container-low/50 border-t border-white/5 flex justify-end gap-3 items-center">
            <button type="button" onClick={onClose} className="px-4 py-2 rounded-lg text-sm text-on-surface-variant border border-outline-variant/30 hover:bg-white/5 hover:text-on-surface transition-all duration-300">
              Cancel
            </button>
            <button type="submit" className="px-6 py-2 rounded-lg text-sm font-medium text-on-primary bg-primary border border-primary-fixed-dim/50 shadow-[0_0_15px_rgba(192,193,255,0.3)] hover:shadow-[0_0_25px_rgba(192,193,255,0.5)] hover:bg-primary-fixed transition-all duration-300">
              {studentToEdit ? 'Update Student' : 'Save Student'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
