import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';

// 1. Define an Interface for Type Safety
interface Student {
  id: number;
  name: string;
  email: string;
}

@Component({
  selector: 'app-test',
  standalone: true, // Explicitly standalone (optional in v19, required in v17/18)
  imports: [FormsModule, CommonModule],
  templateUrl: './test.html',
  styleUrl: './test.css',
})
export class Test {
  // 2. Modern Dependency Injection
  private http = inject(HttpClient);

  private apiUrl = 'http://localhost:5042/api/Std';

  // 3. Signal for the list of students (Reactive)
  students = signal<Student[]>([]);

  // Form State
  student: Student = {
    id: 0,
    name: '',
    email: '',
  };

  ngOnInit() {
    this.getUsers();
  }

  // GET
  getUsers() {
    this.http.get<Student[]>(this.apiUrl).subscribe({
      next: (res) => {
        // Update the signal value
        this.students.set(res);
      },
      error: (err) => console.error('Error fetching:', err),
    });
  }

  // POST
  create() {
    this.http.post<Student>(this.apiUrl, this.student).subscribe(() => {
      this.getUsers();
      this.clearForm();
    });
  }

  // PUT
  update() {
    // FIX: Added '${}' around this.apiUrl
    this.http.put<any>(`${this.apiUrl}/${this.student.id}`, this.student).subscribe(() => {
      this.getUsers();
      this.clearForm();
    });
  }

  // DELETE
  del(id: number) {
    // FIX: Added '${}' around this.apiUrl
    this.http.delete<any>(`${this.apiUrl}/${id}`).subscribe(() => {
      this.getUsers();
      this.clearForm();
    });
  }

  editStudent(s: Student) {
    // Create a copy to break reference
    this.student = { ...s };
  }

  clearForm() {
    this.student = { id: 0, name: '', email: '' };
  }
}
