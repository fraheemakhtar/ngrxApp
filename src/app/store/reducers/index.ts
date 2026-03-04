import { ActionReducerMap } from '@ngrx/store';
import { todoReducer, TodoState } from './todo.reducer';

export interface AppState {
  todos: TodoState;
}

export const reducers: ActionReducerMap<AppState> = {
  todos: todoReducer
};
