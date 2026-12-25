import { Component, EventEmitter, Input, OnChanges, Output, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Student } from '../../models/student';
import { StudentService } from '../../services/student';

@Component({
  selector: 'app-student-form',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './student-form.html',
  styleUrl: './student-form.css'
})
export class StudentForm implements OnChanges {
  @Input() studentToEdit: Student | null = null;
  @Output() formSubmitted = new EventEmitter<void>();
  @Output() editCancelled = new EventEmitter<void>();

  private fb = inject(FormBuilder);
  private studentService = inject(StudentService);

  studentForm = this.fb.group({
    fullName: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, Validators.email]],
    course: ['', Validators.required],
    age: [null as number | null, [Validators.required, Validators.min(16), Validators.max(100)]]
  });

  ngOnChanges(): void {
    if (this.studentToEdit) {
      this.studentForm.patchValue(this.studentToEdit);
    } else {
      this.studentForm.reset();
    }
  }

  onSubmit(): void {
    if (this.studentForm.invalid) {
      this.studentForm.markAllAsTouched();
      return;
    }

    const formValue = this.studentForm.getRawValue();
    const studentData = {
      fullName: formValue.fullName!,
      email: formValue.email!,
      course: formValue.course!,
      age: Number(formValue.age)
    };

    if (this.studentToEdit) {
      this.studentService.updateStudent({ id: this.studentToEdit.id, ...studentData })
        .subscribe(() => {
          this.studentForm.reset();
          this.formSubmitted.emit();
        });
    } else {
      this.studentService.addStudent(studentData)
        .subscribe(() => {
          this.studentForm.reset();
          this.formSubmitted.emit();
        });
    }
  }

  onCancel(): void {
    this.studentForm.reset();
    this.editCancelled.emit();
  }
}
