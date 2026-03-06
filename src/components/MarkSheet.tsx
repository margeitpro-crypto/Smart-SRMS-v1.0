import { Student, Result } from '../types';
import { getGrade, calculateGPA } from '../utils/grading';
import { ArrowLeft, Printer } from 'lucide-react';

interface MarkSheetProps {
  student: Student;
  result: Result;
  onBack: () => void;
}

export function MarkSheet({ student, result, onBack }: MarkSheetProps) {
  const overallGPA = calculateGPA(result.marks);
  
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-6 print:hidden">
        <button
          onClick={onBack}
          className="flex items-center space-x-2 text-zinc-600 hover:text-zinc-900 transition-colors"
        >
          <ArrowLeft size={20} />
          <span>Back to Results</span>
        </button>
        <button
          onClick={handlePrint}
          className="flex items-center space-x-2 bg-zinc-900 text-white px-4 py-2 rounded-xl hover:bg-zinc-800 transition-colors"
        >
          <Printer size={18} />
          <span>Print Marksheet</span>
        </button>
      </div>

      <div className="bg-white p-10 rounded-2xl shadow-sm border border-zinc-200 max-w-4xl mx-auto print:shadow-none print:border-0 print:p-0">
        <div className="text-center mb-8 border-b border-zinc-200 pb-6">
          <h1 className="text-3xl font-bold text-zinc-900 uppercase tracking-wider mb-2">Smart School</h1>
          <p className="text-zinc-600">Kathmandu, Nepal</p>
          <h2 className="text-xl font-bold text-zinc-800 mt-6 uppercase tracking-widest">{result.term} Examination</h2>
          <p className="text-zinc-500 mt-1">GRADE SHEET</p>
        </div>

        <div className="grid grid-cols-2 gap-x-12 gap-y-4 mb-8 text-sm">
          <div className="flex border-b border-zinc-100 pb-2">
            <span className="w-32 font-bold text-zinc-700">Student's Name:</span>
            <span className="font-medium text-zinc-900">{student.name}</span>
          </div>
          <div className="flex border-b border-zinc-100 pb-2">
            <span className="w-32 font-bold text-zinc-700">Roll No:</span>
            <span className="font-medium text-zinc-900">{student.rollNo}</span>
          </div>
          <div className="flex border-b border-zinc-100 pb-2">
            <span className="w-32 font-bold text-zinc-700">Class:</span>
            <span className="font-medium text-zinc-900">{student.class}</span>
          </div>
          <div className="flex border-b border-zinc-100 pb-2">
            <span className="w-32 font-bold text-zinc-700">Section:</span>
            <span className="font-medium text-zinc-900">{student.section}</span>
          </div>
        </div>

        <table className="w-full text-left text-sm border-collapse border border-zinc-300 mb-8">
          <thead className="bg-zinc-50">
            <tr>
              <th className="border border-zinc-300 px-4 py-3">Subjects</th>
              <th className="border border-zinc-300 px-4 py-3 text-center w-24">Full Marks</th>
              <th className="border border-zinc-300 px-4 py-3 text-center w-24">Pass Marks</th>
              <th className="border border-zinc-300 px-4 py-3 text-center w-24">Obtained</th>
              <th className="border border-zinc-300 px-4 py-3 text-center w-24">Grade</th>
              <th className="border border-zinc-300 px-4 py-3 text-center w-24">Grade Point</th>
              <th className="border border-zinc-300 px-4 py-3 text-center w-32">Remarks</th>
            </tr>
          </thead>
          <tbody>
            {result.marks.map((mark) => {
              const { grade, gpa, remarks } = getGrade(mark.obtainedMarks, mark.fullMarks);
              return (
                <tr key={mark.subjectId}>
                  <td className="border border-zinc-300 px-4 py-3 font-medium text-zinc-900">{mark.subjectName}</td>
                  <td className="border border-zinc-300 px-4 py-3 text-center">{mark.fullMarks}</td>
                  <td className="border border-zinc-300 px-4 py-3 text-center">{mark.passMarks}</td>
                  <td className="border border-zinc-300 px-4 py-3 text-center font-medium">{mark.obtainedMarks}</td>
                  <td className="border border-zinc-300 px-4 py-3 text-center font-bold">{grade}</td>
                  <td className="border border-zinc-300 px-4 py-3 text-center">{gpa !== null ? gpa.toFixed(1) : '-'}</td>
                  <td className="border border-zinc-300 px-4 py-3 text-center text-xs">{remarks}</td>
                </tr>
              );
            })}
          </tbody>
          <tfoot className="bg-zinc-50 font-bold">
            <tr>
              <td colSpan={5} className="border border-zinc-300 px-4 py-3 text-right">Grade Point Average (GPA):</td>
              <td className="border border-zinc-300 px-4 py-3 text-center text-lg">{overallGPA !== null ? overallGPA.toFixed(2) : 'NG'}</td>
              <td className="border border-zinc-300 px-4 py-3 text-center text-xs">
                {overallGPA !== null ? 'Promoted' : 'Not Graded'}
              </td>
            </tr>
          </tfoot>
        </table>

        <div className="grid grid-cols-3 gap-8 mt-16 text-center text-sm font-bold text-zinc-700">
          <div className="border-t border-zinc-400 pt-2">Class Teacher</div>
          <div className="border-t border-zinc-400 pt-2">School Seal</div>
          <div className="border-t border-zinc-400 pt-2">Principal</div>
        </div>
        
        <div className="mt-12 pt-6 border-t border-zinc-200 text-xs text-zinc-500">
          <p className="font-bold mb-2">Grading System Reference:</p>
          <div className="grid grid-cols-4 gap-2">
            <div>A+ (90-100%) : 4.0</div>
            <div>A (80-89%) : 3.6</div>
            <div>B+ (70-79%) : 3.2</div>
            <div>B (60-69%) : 2.8</div>
            <div>C+ (50-59%) : 2.4</div>
            <div>C (40-49%) : 2.0</div>
            <div>D (35-39%) : 1.6</div>
            <div>NG (&lt;35%) : -</div>
          </div>
        </div>
      </div>
    </div>
  );
}
