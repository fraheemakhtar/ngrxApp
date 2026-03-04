import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { of } from 'rxjs';
import { map, catchError, exhaustMap, tap } from 'rxjs/operators';
import { TodoService } from '../../services/todo.service';
import * as TodoActions from '../actions/todo.actions';

@Injectable()
export class TodoEffects {
  // Load Todos Effect
  loadTodos$ = createEffect(() =>
    this.actions$.pipe(
      ofType(TodoActions.loadTodos),
      exhaustMap(() =>
        this.todoService.getTodos().pipe(
          map(todos => TodoActions.loadTodosSuccess({ todos })),
          catchError(error =>
            of(TodoActions.loadTodosFailure({ error: error.message }))
          )
        )
      )
    )
  );

  // Add Todo Effect
  addTodo$ = createEffect(() =>
    this.actions$.pipe(
      ofType(TodoActions.addTodo),
      exhaustMap(({ title, description }) =>
        this.todoService.addTodo(title, description).pipe(
          map(todo => TodoActions.addTodoSuccess({ todo })),
          catchError(error =>
            of(TodoActions.addTodoFailure({ error: error.message }))
          )
        )
      )
    )
  );

  // Update Todo Effect
  updateTodo$ = createEffect(() =>
    this.actions$.pipe(
      ofType(TodoActions.updateTodo),
      exhaustMap(({ id, changes }) =>
        this.todoService.updateTodo(id, changes).pipe(
          map(todo => TodoActions.updateTodoSuccess({ todo })),
          catchError(error =>
            of(TodoActions.updateTodoFailure({ error: error.message }))
          )
        )
      )
    )
  );

  // Delete Todo Effect
  deleteTodo$ = createEffect(() =>
    this.actions$.pipe(
      ofType(TodoActions.deleteTodo),
      exhaustMap(({ id }) =>
        this.todoService.deleteTodo(id).pipe(
          map(() => TodoActions.deleteTodoSuccess({ id })),
          catchError(error =>
            of(TodoActions.deleteTodoFailure({ error: error.message }))
          )
        )
      )
    )
  );

  // Log success/failure effects for demonstration
  logSuccess$ = createEffect(
    () =>
      this.actions$.pipe(
        ofType(
          TodoActions.addTodoSuccess,
          TodoActions.updateTodoSuccess,
          TodoActions.deleteTodoSuccess
        ),
        tap(action => console.log('Success:', action))
      ),
    { dispatch: false }
  );

  logFailure$ = createEffect(
    () =>
      this.actions$.pipe(
        ofType(
          TodoActions.loadTodosFailure,
          TodoActions.addTodoFailure,
          TodoActions.updateTodoFailure,
          TodoActions.deleteTodoFailure
        ),
        tap(action => console.error('Error:', action))
      ),
    { dispatch: false }
  );

  constructor(
    private actions$: Actions,
    private todoService: TodoService
  ) {}
}
