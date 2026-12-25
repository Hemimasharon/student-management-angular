import { Component, OnInit, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { StudentService } from '../../services/student';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard implements OnInit {
  private studentService = inject(StudentService);
  totalStudents = signal(0);

  ngOnInit(): void {
    this.studentService.getStudents().subscribe(data => {
      this.totalStudents.set(data.length);
    });
  }
}
