import React, { useState } from 'react';
import { Student } from '../types';
import { generateId } from '../utils/id';
import { Plus, Trash2 } from 'lucide-react';

interface StudentsProps {
  students: Student[];
  setStudents: (students: Student[]) => void;
}

export function Students({ students, setStudents }: StudentsProps) {
  const [isAdding, setIsAdding] = useState(false);
  const [formData, setFormData] = useState({ name: '', rollNo: '', class: '', section: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newStudent: Student = {
      id: generateId(),
      ...formData
    };
    setStudents([...students, newStudent]);
    setFormData({ name: '', rollNo: '', class: '', section: '' });
    setIsAdding(false);
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this student?')) {
      setStudents(students.filter(s => s.id !== id));
    }
  };

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-zinc-900">Students</h2>
        <button
          onClick={() => setIsAdding(!isAdding)}
          className="flex items-center space-x-2 bg-zinc-900 text-white px-4 py-2 rounded-xl hover:bg-zinc-800 transition-colors"
        >
          <Plus size={18} />
          <span>Add Student</span>
        </button>
      </div>

      {isAdding && (
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-zinc-100 mb-8">
          <h3 className="text-lg font-bold text-zinc-900 mb-4">Add New Student</h3>
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-zinc-700 mb-1">Full Name</label>
              <input
                required
                type="text"
                value={formData.name}
                onChange={e => setFormData({...formData, name: e.target.value})}
                className="w-full px-4 py-2 rounded-xl border border-zinc-200 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                placeholder="John Doe"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-zinc-700 mb-1">Roll Number</label>
              <input
                required
                type="text"
                value={formData.rollNo}
                onChange={e => setFormData({...formData, rollNo: e.target.value})}
                className="w-full px-4 py-2 rounded-xl border border-zinc-200 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                placeholder="101"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-zinc-700 mb-1">Class</label>
              <input
                required
                type="text"
                value={formData.class}
                onChange={e => setFormData({...formData, class: e.target.value})}
                className="w-full px-4 py-2 rounded-xl border border-zinc-200 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                placeholder="10"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-zinc-700 mb-1">Section</label>
              <input
                required
                type="text"
                value={formData.section}
                onChange={e => setFormData({...formData, section: e.target.value})}
                className="w-full px-4 py-2 rounded-xl border border-zinc-200 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                placeholder="A"
              />
            </div>
            <div className="md:col-span-2 flex justify-end space-x-3 mt-2">
              <button
                type="button"
                onClick={() => setIsAdding(false)}
                className="px-4 py-2 text-zinc-600 hover:text-zinc-900 font-medium"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-6 py-2 bg-emerald-500 text-white rounded-xl hover:bg-emerald-600 font-medium transition-colors"
              >
                Save Student
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="bg-white rounded-2xl shadow-sm border border-zinc-100 overflow-hidden">
        {students.length === 0 ? (
          <div className="p-8 text-center text-zinc-500">
            No students added yet. Click "Add Student" to get started.
          </div>
        ) : (
          <table className="w-full text-left text-sm">
            <thead className="text-xs text-zinc-500 uppercase bg-zinc-50 border-b border-zinc-100">
              <tr>
                <th className="px-6 py-4">Name</th>
                <th className="px-6 py-4">Roll No</th>
                <th className="px-6 py-4">Class</th>
                <th className="px-6 py-4">Section</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {students.map((student) => (
                <tr key={student.id} className="border-b border-zinc-50 last:border-0 hover:bg-zinc-50/50 transition-colors">
                  <td className="px-6 py-4 font-medium text-zinc-900">{student.name}</td>
                  <td className="px-6 py-4 text-zinc-600">{student.rollNo}</td>
                  <td className="px-6 py-4 text-zinc-600">{student.class}</td>
                  <td className="px-6 py-4 text-zinc-600">{student.section}</td>
                  <td className="px-6 py-4 text-right">
                    <button
                      onClick={() => handleDelete(student.id)}
                      className="text-red-500 hover:text-red-700 p-2 rounded-lg hover:bg-red-50 transition-colors"
                    >
                      <Trash2 size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
