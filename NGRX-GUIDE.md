# NgRx Architecture Guide

## Overview

This application demonstrates the complete NgRx state management pattern with all core concepts.

## Data Flow

```
Component → Action → Effect → Action → Reducer → Store → Selector → Component
     ↓                 ↓                    ↓                  ↓
  Dispatch        Async Op            State Update      Subscription
```

## 1. Actions (`src/app/store/actions/todo.actions.ts`)

Actions are events that describe something that happened in the application.

### Key Concepts:
- **Type-safe**: Uses `createAction` for type safety
- **Payload**: Uses `props` to attach data
- **Naming Convention**: `[Source] Event` format

### Example:
```typescript
export const addTodo = createAction(
  '[Todo] Add Todo',
  props<{ title: string; description: string }>()
);
```

### Actions in this app:
- Load operations: `loadTodos`, `loadTodosSuccess`, `loadTodosFailure`
- CRUD operations: `addTodo`, `updateTodo`, `deleteTodo`
- UI operations: `toggleTodoComplete`, `setFilter`, `clearCompleted`

## 2. Reducers (`src/app/store/reducers/todo.reducer.ts`)

Reducers are pure functions that take the current state and an action, and return a new state.

### Key Concepts:
- **Pure Functions**: No side effects
- **Immutability**: Always return new state object
- **State Shape**: Defines the structure of your state

### State Interface:
```typescript
export interface TodoState {
  todos: Todo[];
  filter: 'all' | 'active' | 'completed';
  loading: boolean;
  error: string | null;
}
```

### Example:
```typescript
on(TodoActions.addTodoSuccess, (state, { todo }) => ({
  ...state,
  todos: [...state.todos, todo],  // Immutable update
  loading: false,
  error: null
}))
```

### Reducer Patterns:
- Spread operator for immutability
- Array methods that return new arrays (.map, .filter)
- Never mutate state directly

## 3. Effects (`src/app/store/effects/todo.effects.ts`)

Effects handle side effects (async operations, API calls, logging) in response to actions.

### Key Concepts:
- **Observable Streams**: Uses RxJS operators
- **Action In, Action Out**: Listen for actions, dispatch new actions
- **Non-blocking**: Runs outside the normal action flow

### Example:
```typescript
addTodo$ = createEffect(() =>
  this.actions$.pipe(
    ofType(TodoActions.addTodo),           // Listen for action
    exhaustMap(({ title, description }) =>
      this.todoService.addTodo(title, description).pipe(
        map(todo => TodoActions.addTodoSuccess({ todo })),  // Success
        catchError(error =>
          of(TodoActions.addTodoFailure({ error: error.message }))  // Error
        )
      )
    )
  )
);
```

### RxJS Operators Used:
- `ofType`: Filter actions by type
- `exhaustMap`: Ignore new requests until current completes
- `map`: Transform data
- `catchError`: Handle errors
- `tap`: Side effects without changing stream

### Effect Types:
- **Load Effect**: Fetches data from service
- **Add/Update/Delete Effects**: CRUD operations
- **Log Effects**: Console logging (dispatch: false)

## 4. Selectors (`src/app/store/selectors/todo.selectors.ts`)

Selectors are pure functions for selecting, deriving, and composing pieces of state.

### Key Concepts:
- **Memoization**: Results cached until input changes
- **Composition**: Build complex selectors from simple ones
- **Performance**: Prevents unnecessary recalculation

### Feature Selector:
```typescript
export const selectTodoState = createFeatureSelector<TodoState>('todos');
```

### Basic Selector:
```typescript
export const selectAllTodos = createSelector(
  selectTodoState,
  (state: TodoState) => state.todos
);
```

### Composed Selector:
```typescript
export const selectFilteredTodos = createSelector(
  selectAllTodos,      // Input selector 1
  selectTodoFilter,    // Input selector 2
  (todos, filter) => { // Projector function
    switch (filter) {
      case 'active': return todos.filter(t => !t.completed);
      case 'completed': return todos.filter(t => t.completed);
      default: return todos;
    }
  }
);
```

### Selector Types:
- **Feature Selectors**: Top-level state slice
- **Property Selectors**: Individual properties
- **Computed Selectors**: Derived data
- **Parameterized Selectors**: Accept arguments

### Benefits:
- Centralized state queries
- Performance optimization
- Reusable logic
- Type-safe

## 5. Store DevTools Configuration

Configured in `src/app/app.module.ts`:

```typescript
StoreDevtoolsModule.instrument({
  maxAge: 25,              // History size
  logOnly: !isDevMode(),   // Production mode
  autoPause: true,         // Auto pause when closed
  trace: false,            // Stack traces
  connectInZone: true      // Angular zone integration
})
```

### DevTools Features:
- **Action Log**: See all dispatched actions
- **State Inspector**: View current state
- **Diff**: See state changes per action
- **Time Travel**: Jump to any point in history
- **Action Replay**: Replay actions
- **Import/Export**: Save and load state

### How to Use:
1. Install Redux DevTools browser extension
2. Run app in development mode
3. Open browser DevTools → Redux tab
4. Explore actions, state, and diff view

## Component Integration

### Component Setup:
```typescript
export class AppComponent {
  todos$: Observable<Todo[]>;
  
  constructor(private store: Store) {
    // Subscribe to selectors
    this.todos$ = this.store.select(selectFilteredTodos);
  }
  
  ngOnInit() {
    // Dispatch action
    this.store.dispatch(loadTodos());
  }
  
  addTodo() {
    // Dispatch with payload
    this.store.dispatch(addTodo({ title: '...', description: '...' }));
  }
}
```

### Template Binding:
```html
<div *ngFor="let todo of todos$ | async">
  {{ todo.title }}
</div>
```

### Key Patterns:
- Use async pipe for automatic subscription management
- Dispatch actions for state changes
- Never modify state directly
- Use observables for reactive updates

## Best Practices

### 1. Action Hygiene
- Descriptive names: `[Source] Event`
- Separate success/failure actions
- Minimal payload data

### 2. Reducer Purity
- No side effects
- Always return new state
- Use spread/immutable operations

### 3. Effect Patterns
- Handle errors gracefully
- Use appropriate RxJS operators
- Return observable of actions

### 4. Selector Optimization
- Use memoization
- Compose selectors
- Keep projector functions simple

### 5. Testing
- Actions: Simple object comparison
- Reducers: Pure function testing
- Effects: Mock dependencies
- Selectors: Input/output testing

## Common Patterns

### Loading State Pattern
```typescript
// State
loading: boolean
error: string | null

// Actions trigger loading
on(loadTodos, state => ({ ...state, loading: true }))
on(loadTodosSuccess, state => ({ ...state, loading: false }))
```

### Optimistic Updates
```typescript
// Update UI immediately, handle errors later
on(addTodo, (state, { todo }) => ({
  todos: [...state.todos, { ...todo, id: tempId }]
}))
```

### Error Handling
```typescript
catchError(error => 
  of(TodoActions.loadTodosFailure({ error: error.message }))
)
```

## State Management Benefits

1. **Predictable**: All changes through actions
2. **Centralized**: Single source of truth
3. **Debuggable**: DevTools integration
4. **Testable**: Pure functions
5. **Scalable**: Clear patterns
6. **Performant**: Memoized selectors

## Resources

- Actions: https://ngrx.io/guide/store/actions
- Reducers: https://ngrx.io/guide/store/reducers
- Effects: https://ngrx.io/guide/effects
- Selectors: https://ngrx.io/guide/store/selectors
- DevTools: https://ngrx.io/guide/store-devtools
