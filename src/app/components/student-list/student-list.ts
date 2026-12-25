import { Component, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Student } from '../../models/student';
import { StudentService } from '../../services/student';
import { StudentForm } from '../student-form/student-form';

@Component({
  selector: 'app-student-list',
  standalone: true,
  imports: [FormsModule, StudentForm],
  templateUrl: './student-list.html',
  styleUrl: './student-list.css'
})
export class StudentList implements OnInit {
  private studentService = inject(StudentService);

  students: Student[] = [];
  searchTerm = '';
  selectedStudent: Student | null = null;
  statusMessage = '';

  ngOnInit(): void {
    this.loadStudents();
  }

  loadStudents(): void {
    const allStudents = this.studentService.getStudents();
    const term = this.searchTerm.toLowerCase().trim();

    if (!term) {
      this.students = allStudents;
    } else {
      this.students = allStudents.filter(s =>
        s.fullName.toLowerCase().includes(term) ||
        s.email.toLowerCase().includes(term) ||
        s.course.toLowerCase().includes(term)
      );
    }
  }

  onFormSaved(): void {
    this.statusMessage = this.selectedStudent
      ? 'Student updated successfully!'
      : 'Student added successfully!';
    this.selectedStudent = null;
    this.loadStudents();
  }

  onEdit(student: Student): void {
    this.selectedStudent = { ...student };
    this.statusMessage = '';
  }

  onDelete(student: Student): void {
    const confirmed = confirm(`Are you sure you want to delete ${student.fullName}?`);
    if (confirmed) {
      this.studentService.deleteStudent(student.id);
      if (this.selectedStudent?.id === student.id) {
        this.selectedStudent = null;
      }
      this.statusMessage = 'Student deleted.';
      this.loadStudents();
    }
  }
}
