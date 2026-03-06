export function getGrade(marks: number, fullMarks: number = 100): { grade: string, gpa: number | null, remarks: string } {
  const percentage = (marks / fullMarks) * 100;
  
  if (percentage >= 90) return { grade: 'A+', gpa: 4.0, remarks: 'Outstanding' };
  if (percentage >= 80) return { grade: 'A', gpa: 3.6, remarks: 'Excellent' };
  if (percentage >= 70) return { grade: 'B+', gpa: 3.2, remarks: 'Very Good' };
  if (percentage >= 60) return { grade: 'B', gpa: 2.8, remarks: 'Good' };
  if (percentage >= 50) return { grade: 'C+', gpa: 2.4, remarks: 'Satisfactory' };
  if (percentage >= 40) return { grade: 'C', gpa: 2.0, remarks: 'Acceptable' };
  if (percentage >= 35) return { grade: 'D', gpa: 1.6, remarks: 'Basic' };
  return { grade: 'NG', gpa: null, remarks: 'Non Graded' };
}

export function calculateGPA(marks: { obtainedMarks: number, fullMarks: number }[]): number | null {
  if (marks.length === 0) return 0;
  
  let totalGPA = 0;
  let hasNG = false;
  
  for (const mark of marks) {
    const { gpa, grade } = getGrade(mark.obtainedMarks, mark.fullMarks);
    if (grade === 'NG' || gpa === null) {
      hasNG = true;
    } else {
      totalGPA += gpa;
    }
  }
  
  if (hasNG) return null; // If any subject is NG, overall GPA is not awarded (or NG)
  
  return Number((totalGPA / marks.length).toFixed(2));
}
