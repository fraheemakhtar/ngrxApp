import { createFeatureSelector, createSelector } from '@ngrx/store';
import { TodoState } from '../reducers/todo.reducer';

// Feature selector
export const selectTodoState = createFeatureSelector<TodoState>('todos');

// Basic selectors
export const selectAllTodos = createSelector(
  selectTodoState,
  (state: TodoState) => state.todos
);

export const selectTodoFilter = createSelector(
  selectTodoState,
  (state: TodoState) => state.filter
);

export const selectTodoLoading = createSelector(
  selectTodoState,
  (state: TodoState) => state.loading
);

export const selectTodoError = createSelector(
  selectTodoState,
  (state: TodoState) => state.error
);

// Computed selectors
export const selectFilteredTodos = createSelector(
  selectAllTodos,
  selectTodoFilter,
  (todos, filter) => {
    switch (filter) {
      case 'active':
        return todos.filter(todo => !todo.completed);
      case 'completed':
        return todos.filter(todo => todo.completed);
      default:
        return todos;
    }
  }
);

export const selectActiveTodos = createSelector(
  selectAllTodos,
  (todos) => todos.filter(todo => !todo.completed)
);

export const selectCompletedTodos = createSelector(
  selectAllTodos,
  (todos) => todos.filter(todo => todo.completed)
);

export const selectTodoById = (id: number) => createSelector(
  selectAllTodos,
  (todos) => todos.find(todo => todo.id === id)
);

export const selectTodoCount = createSelector(
  selectAllTodos,
  (todos) => todos.length
);

export const selectActiveCount = createSelector(
  selectActiveTodos,
  (todos) => todos.length
);

export const selectCompletedCount = createSelector(
  selectCompletedTodos,
  (todos) => todos.length
);

export const selectHasCompletedTodos = createSelector(
  selectCompletedCount,
  (count) => count > 0
);

// Stats selector
export const selectTodoStats = createSelector(
  selectTodoCount,
  selectActiveCount,
  selectCompletedCount,
  (total, active, completed) => ({ total, active, completed })
);
