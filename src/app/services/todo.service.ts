import { Injectable } from '@angular/core';
import { Observable, of, delay, throwError } from 'rxjs';
import { Todo } from '../models/todo.model';

@Injectable({
  providedIn: 'root'
})
export class TodoService {
  private todos: Todo[] = [
    {
      id: 1,
      title: 'Learn Angular',
      description: 'Study Angular framework and its core concepts',
      completed: false,
      createdAt: new Date()
    },
    {
      id: 2,
      title: 'Learn NgRx',
      description: 'Master state management with NgRx',
      completed: false,
      createdAt: new Date()
    },
    {
      id: 3,
      title: 'Build an App',
      description: 'Create a real-world application using Angular and NgRx',
      completed: false,
      createdAt: new Date()
    }
  ];

  private nextId = 4;

  getTodos(): Observable<Todo[]> {
    // Simulate API call with delay
    return of([...this.todos]).pipe(delay(500));
  }

  addTodo(title: string, description: string): Observable<Todo> {
    const newTodo: Todo = {
      id: this.nextId++,
      title,
      description,
      completed: false,
      createdAt: new Date()
    };
    this.todos.push(newTodo);
    return of(newTodo).pipe(delay(300));
  }

  updateTodo(id: number, changes: Partial<Todo>): Observable<Todo> {
    const index = this.todos.findIndex(t => t.id === id);
    if (index !== -1) {
      this.todos[index] = { ...this.todos[index], ...changes };
      return of(this.todos[index]).pipe(delay(300));
    }
    return throwError(() => new Error('Todo not found'));
  }

  deleteTodo(id: number): Observable<void> {
    const index = this.todos.findIndex(t => t.id === id);
    if (index !== -1) {
      this.todos.splice(index, 1);
      return of(void 0).pipe(delay(300));
    }
    return throwError(() => new Error('Todo not found'));
  }
}
