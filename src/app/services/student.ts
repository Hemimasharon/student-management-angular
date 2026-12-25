import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Student } from '../models/student';

@Injectable({
  providedIn: 'root'
})
export class StudentService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:8080/api/students';

  getStudents(search?: string): Observable<Student[]> {
    const url = search && search.trim()
      ? `${this.apiUrl}?search=${encodeURIComponent(search.trim())}`
      : this.apiUrl;
    return this.http.get<Student[]>(url);
  }

  addStudent(student: Omit<Student, 'id'>): Observable<Student> {
    return this.http.post<Student>(this.apiUrl, student);
  }

  updateStudent(updated: Student): Observable<Student> {
    return this.http.put<Student>(`${this.apiUrl}/${updated.id}`, updated);
  }

  deleteStudent(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
