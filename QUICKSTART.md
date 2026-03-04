# Quick Start Guide

## Installation

```bash
npm install
```

## Run Development Server

```bash
npm start
```

Then open: http://localhost:4200

## Project Features

### ✅ Actions
Location: `src/app/store/actions/todo.actions.ts`

All todo operations are defined as type-safe actions:
- Load, Add, Update, Delete todos
- Toggle completion status
- Filter todos (all/active/completed)
- Clear completed todos

### ✅ Reducers
Location: `src/app/store/reducers/todo.reducer.ts`

Pure functions that handle state updates:
- Immutable state transitions
- Loading and error state management
- Filter state management

### ✅ Effects
Location: `src/app/store/effects/todo.effects.ts`

Side effect handling for:
- Async operations (simulated API calls)
- Success/failure action dispatching
- Logging effects

### ✅ Selectors
Location: `src/app/store/selectors/todo.selectors.ts`

Memoized state queries:
- Basic selectors (all todos, filter, loading, error)
- Computed selectors (filtered todos, stats)
- Parameterized selectors (todo by ID)

### ✅ Store DevTools
Location: `src/app/app.module.ts`

Fully configured Redux DevTools:
- Time-travel debugging
- Action history and replay
- State inspection and diff view

## Using Redux DevTools

1. Install browser extension:
   - Chrome: https://chrome.google.com/webstore/detail/redux-devtools/lmhkpmbekcpmknklioeibfkpmmfibljd
   - Firefox: https://addons.mozilla.org/en-US/firefox/addon/reduxdevtools/

2. Run the app: `npm start`

3. Open browser DevTools (F12)

4. Click on "Redux" tab

5. Try these features:
   - View all dispatched actions
   - Inspect state after each action
   - Use the slider to time-travel
   - Toggle actions on/off
   - Export/import state

## Test the NgRx Implementation

### 1. Add a Todo
- Type a title and description
- Click "Add Todo"
- Watch the action in DevTools: `[Todo] Add Todo` → `[Todo] Add Todo Success`

### 2. Toggle Completion
- Click checkbox on a todo
- Watch action: `[Todo] Toggle Todo Complete`
- See state update in DevTools

### 3. Filter Todos
- Click "Active", "Completed", or "All" buttons
- Watch action: `[Todo] Set Filter`
- See state.filter change in DevTools

### 4. Delete a Todo
- Click "Delete" button
- Watch actions: `[Todo] Delete Todo` → `[Todo] Delete Todo Success`

### 5. Clear Completed
- Complete some todos
- Click "Clear Completed"
- Watch action: `[Todo] Clear Completed`

## File Structure

```
src/app/
├── models/
│   └── todo.model.ts           # Todo interface
├── services/
│   └── todo.service.ts         # Mock API service
├── store/
│   ├── actions/
│   │   └── todo.actions.ts     # ✅ Actions
│   ├── reducers/
│   │   ├── index.ts            # Root reducer
│   │   └── todo.reducer.ts     # ✅ Reducers
│   ├── effects/
│   │   └── todo.effects.ts     # ✅ Effects
│   └── selectors/
│       └── todo.selectors.ts   # ✅ Selectors
├── app.component.ts
├── app.component.html
├── app.component.css
└── app.module.ts               # ✅ Store & DevTools Config
```

## Key NgRx Concepts in Action

### Actions (Event Descriptors)
```typescript
// Dispatching an action
this.store.dispatch(addTodo({ title: 'Learn NgRx', description: 'Master state management' }));
```

### Reducers (State Updaters)
```typescript
// Pure function that returns new state
on(addTodoSuccess, (state, { todo }) => ({
  ...state,
  todos: [...state.todos, todo]
}))
```

### Effects (Side Effect Handlers)
```typescript
// Listen for action, perform async operation, dispatch new action
addTodo$ = createEffect(() =>
  this.actions$.pipe(
    ofType(addTodo),
    exhaustMap(({ title, description }) =>
      this.todoService.addTodo(title, description).pipe(
        map(todo => addTodoSuccess({ todo }))
      )
    )
  )
);
```

### Selectors (State Queries)
```typescript
// Memoized selector
export const selectFilteredTodos = createSelector(
  selectAllTodos,
  selectTodoFilter,
  (todos, filter) => todos.filter(...)
);

// Usage in component
this.todos$ = this.store.select(selectFilteredTodos);
```

### Store DevTools (Debugging)
- Configured in AppModule with `StoreDevtoolsModule.instrument()`
- Provides full Redux DevTools integration
- Time-travel debugging enabled

## Dependencies

All NgRx packages are included in package.json:
- `@ngrx/store` - Core store
- `@ngrx/effects` - Side effects
- `@ngrx/store-devtools` - DevTools integration

## Learn More

- README.md - Project overview
- NGRX-GUIDE.md - Detailed architecture guide
- Official docs: https://ngrx.io

## Tips

1. Open Redux DevTools while using the app to see the magic!
2. Every user interaction dispatches actions
3. All state changes are visible in DevTools
4. Use the time-travel slider to go back in time
5. Export state to reproduce bugs
