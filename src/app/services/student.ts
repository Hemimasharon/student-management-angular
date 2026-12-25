import { Injectable } from '@angular/core';
import { Student } from '../models/student';

@Injectable({
  providedIn: 'root'
})
export class StudentService {
  private students: Student[] = [
    { id: 1, fullName: 'Rahul Sharma', email: 'rahul@example.com', course: 'Java', age: 22 },
    { id: 2, fullName: 'Priya Verma', email: 'priya@example.com', course: 'Angular', age: 21 }
  ];
  private nextId = 3;

  getStudents(): Student[] {
    return [...this.students];
  }

  addStudent(student: Omit<Student, 'id'>): void {
    this.students.push({ id: this.nextId++, ...student });
  }

  updateStudent(updated: Student): void {
    const index = this.students.findIndex(s => s.id === updated.id);
    if (index !== -1) {
      this.students[index] = updated;
    }
  }

  deleteStudent(id: number): void {
    this.students = this.students.filter(s => s.id !== id);
  }
}
