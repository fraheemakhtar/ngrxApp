import { Component, OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { Todo } from './models/todo.model';
import * as TodoActions from './store/actions/todo.actions';
import * as TodoSelectors from './store/selectors/todo.selectors';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {
  title = 'Angular NgRx Todo App';
  
  todos$: Observable<Todo[]>;
  loading$: Observable<boolean>;
  error$: Observable<string | null>;
  stats$: Observable<{ total: number; active: number; completed: number }>;
  filter$: Observable<'all' | 'active' | 'completed'>;
  hasCompleted$: Observable<boolean>;

  newTodoTitle = '';
  newTodoDescription = '';

  constructor(private store: Store) {
    this.todos$ = this.store.select(TodoSelectors.selectFilteredTodos);
    this.loading$ = this.store.select(TodoSelectors.selectTodoLoading);
    this.error$ = this.store.select(TodoSelectors.selectTodoError);
    this.stats$ = this.store.select(TodoSelectors.selectTodoStats);
    this.filter$ = this.store.select(TodoSelectors.selectTodoFilter);
    this.hasCompleted$ = this.store.select(TodoSelectors.selectHasCompletedTodos);
  }

  ngOnInit(): void {
    this.store.dispatch(TodoActions.loadTodos());
  }

  addTodo(): void {
    if (this.newTodoTitle.trim()) {
      this.store.dispatch(
        TodoActions.addTodo({
          title: this.newTodoTitle,
          description: this.newTodoDescription
        })
      );
      this.newTodoTitle = '';
      this.newTodoDescription = '';
    }
  }

  toggleTodo(id: number): void {
    this.store.dispatch(TodoActions.toggleTodoComplete({ id }));
  }

  deleteTodo(id: number): void {
    this.store.dispatch(TodoActions.deleteTodo({ id }));
  }

  setFilter(filter: 'all' | 'active' | 'completed'): void {
    this.store.dispatch(TodoActions.setFilter({ filter }));
  }

  clearCompleted(): void {
    this.store.dispatch(TodoActions.clearCompleted());
  }
}
