export interface Student {
  id: string;
  name: string;
  rollNo: string;
  class: string;
  section: string;
}

export interface SubjectMarks {
  subjectId: string;
  subjectName: string;
  fullMarks: number;
  passMarks: number;
  obtainedMarks: number;
}

export interface Result {
  id: string;
  studentId: string;
  term: string;
  marks: SubjectMarks[];
  date: string;
}
