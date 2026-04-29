import React, { useState, useEffect, useMemo } from 'react';
import StudentModal from './components/StudentModal';

export default function App() {
  const [students, setStudents] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [courseFilter, setCourseFilter] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [studentToEdit, setStudentToEdit] = useState(null);
  const [toasts, setToasts] = useState([]);

  const API = '/students';

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    try {
      const res = await fetch(API);
      if (!res.ok) throw new Error("Failed to fetch");
      const data = await res.json();
      setStudents(data);
    } catch (error) {
      showToast("Failed to load students.", "error");
    }
  };

  const showToast = (message, type) => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 3000);
  };

  const handleSaveStudent = async (studentData, id) => {
    const method = id ? 'PUT' : 'POST';
    const url = id ? `${API}/${id}` : API;

    try {
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(studentData)
      });
      if (res.ok) {
        showToast(id ? 'Student updated successfully.' : 'Student registered successfully.', 'success');
        setIsModalOpen(false);
        fetchStudents();
      } else {
        showToast('Failed to save student.', 'error');
      }
    } catch (error) {
      showToast('Network error occurred.', 'error');
    }
  };

  const handleDeleteStudent = async (id) => {
    if (!window.confirm("Are you sure you want to delete this student record?")) return;
    try {
      const res = await fetch(`${API}/${id}`, { method: 'DELETE' });
      if (res.ok) {
        showToast('Student deleted successfully.', 'success');
        fetchStudents();
      } else {
        showToast('Failed to delete student.', 'error');
      }
    } catch (error) {
      showToast('Network error occurred.', 'error');
    }
  };

  const openAddModal = () => {
    setStudentToEdit(null);
    setIsModalOpen(true);
  };

  const openEditModal = (student) => {
    setStudentToEdit(student);
    setIsModalOpen(true);
  };

  const uniqueCourses = useMemo(() => [...new Set(students.map(s => s.course))].sort(), [students]);
  const filteredStudents = useMemo(() => {
    return students.filter(s => {
      const matchesQuery = s.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                           s.email.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCourse = courseFilter ? s.course === courseFilter : true;
      return matchesQuery && matchesCourse;
    });
  }, [students, searchQuery, courseFilter]);

  const colors = [
    "text-indigo-400 bg-indigo-500/10 border-indigo-500/20",
    "text-purple-400 bg-purple-500/10 border-purple-500/20",
    "text-blue-400 bg-blue-500/10 border-blue-500/20",
    "text-emerald-400 bg-emerald-500/10 border-emerald-500/20"
  ];

  return (
    <>
      <div className="toast-container">
        {toasts.map(t => (
          <div key={t.id} className={`toast toast-${t.type}`}>
            <span className="material-symbols-outlined">{t.type === 'success' ? 'check_circle' : 'error'}</span>
            <span>{t.message}</span>
          </div>
        ))}
      </div>

      <StudentModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onSave={handleSaveStudent} 
        studentToEdit={studentToEdit} 
      />

      <div className="p-8 overflow-y-auto max-w-7xl mx-auto w-full pt-12">
        <div className="flex justify-between items-end mb-8">
          <div>
            <h2 className="text-3xl font-bold text-white mb-1">Students Dashboard</h2>
            <p className="text-slate-400 text-sm">Welcome to our Spring Boot powered student management application</p>
            <p className="text-slate-500 text-[10px] uppercase tracking-widest mt-1 opacity-70">Powered By PostgreSQL</p>
          </div>
          <button onClick={openAddModal} className="bg-gradient-to-b from-indigo-500 to-indigo-600 hover:from-indigo-400 hover:to-indigo-500 text-white rounded-lg py-2.5 px-5 text-sm flex items-center gap-2 transition-all duration-300 shadow-[0_2px_15px_rgba(99,102,241,0.3)] shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]">
            <span className="material-symbols-outlined text-[18px]">add</span> Add Student
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
          <div className="bg-[#0F172A]/50 backdrop-blur-xl border border-white/10 rounded-xl p-6 relative overflow-hidden group hover:border-indigo-500/30 transition-all duration-500 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]">
            <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 rounded-full blur-3xl -mr-10 -mt-10 transition-all duration-500 group-hover:bg-indigo-500/20"></div>
            <div className="flex justify-between items-start mb-4 relative z-10">
              <div>
                <p className="text-slate-400 text-xs uppercase tracking-wider mb-1">Total Students</p>
                <h3 className="text-4xl font-bold text-white">{students.length}</h3>
              </div>
              <div className="w-10 h-10 rounded-lg bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400">
                <span className="material-symbols-outlined">group</span>
              </div>
            </div>
          </div>
          <div className="bg-[#0F172A]/50 backdrop-blur-xl border border-white/10 rounded-xl p-6 relative overflow-hidden group hover:border-purple-500/30 transition-all duration-500 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]">
            <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/10 rounded-full blur-3xl -mr-10 -mt-10 transition-all duration-500 group-hover:bg-purple-500/20"></div>
            <div className="flex justify-between items-start mb-4 relative z-10">
              <div>
                <p className="text-slate-400 text-xs uppercase tracking-wider mb-1">Active Courses</p>
                <h3 className="text-4xl font-bold text-white">{uniqueCourses.length}</h3>
              </div>
              <div className="w-10 h-10 rounded-lg bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400">
                <span className="material-symbols-outlined">school</span>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-[#0F172A]/40 backdrop-blur-md border border-white/10 rounded-xl shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] overflow-hidden">
          <div className="p-5 border-b border-white/5 flex flex-col sm:flex-row justify-between items-center gap-4 bg-white/[0.02]">
            <h3 className="text-xl font-semibold text-white">Records</h3>
            <div className="flex items-center gap-3 w-full sm:w-auto">
              <div className="relative w-full sm:w-64">
                <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-[18px]">search</span>
                <input value={searchQuery} onChange={e => setSearchQuery(e.target.value)} className="w-full bg-black/40 border border-white/10 rounded-lg py-2 pl-9 pr-4 text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all duration-300" placeholder="Search students..." type="text"/>
              </div>
              <div className="relative">
                <select value={courseFilter} onChange={e => setCourseFilter(e.target.value)} className="appearance-none bg-black/40 border border-white/10 rounded-lg py-2 pl-4 pr-10 text-sm text-slate-300 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all duration-300 cursor-pointer">
                  <option value="">All Courses</option>
                  {uniqueCourses.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
                <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none text-[18px]">expand_more</span>
              </div>
            </div>
          </div>

          <div className="overflow-x-auto min-h-[300px]">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-white/[0.01] border-b border-white/5 text-slate-400 text-xs uppercase tracking-wider">
                  <th className="py-4 px-6 font-medium">ID</th>
                  <th className="py-4 px-6 font-medium">Name</th>
                  <th className="py-4 px-6 font-medium">Email</th>
                  <th className="py-4 px-6 font-medium">Course</th>
                  <th className="py-4 px-6 font-medium text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-sm">
                {filteredStudents.length === 0 ? (
                  <tr><td colSpan="5" className="py-8 text-center text-slate-500">No students found.</td></tr>
                ) : (
                  filteredStudents.map((s, idx) => (
                    <tr key={s.id} className="hover:bg-white/[0.02] transition-colors duration-200 group">
                      <td className="py-4 px-6 text-slate-400 font-mono text-xs">#STU-{s.id}</td>
                      <td className="py-4 px-6"><span className="text-slate-200 font-medium group-hover:text-white transition-colors">{s.name}</span></td>
                      <td className="py-4 px-6 text-slate-400">{s.email}</td>
                      <td className="py-4 px-6">
                        <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium border ${colors[idx % colors.length]}`}>
                          {s.course}
                        </span>
                      </td>
                      <td className="py-4 px-6 text-right flex justify-end gap-2">
                        <button onClick={() => openEditModal(s)} className="text-slate-400 hover:text-indigo-400 transition-colors p-1 rounded hover:bg-indigo-500/10" title="Edit">
                          <span className="material-symbols-outlined text-[20px]">edit</span>
                        </button>
                        <button onClick={() => handleDeleteStudent(s.id)} className="text-slate-400 hover:text-red-400 transition-colors p-1 rounded hover:bg-red-500/10" title="Delete">
                          <span className="material-symbols-outlined text-[20px]">delete</span>
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  );
}
