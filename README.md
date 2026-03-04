# Angular + NgRx State Management App

A comprehensive Todo application demonstrating NgRx state management patterns in Angular.

## Features

✅ **Actions** - Type-safe action creators for all todo operations
✅ **Reducers** - Pure functions handling state transitions
✅ **Effects** - Side effect management for async operations
✅ **Selectors** - Memoized state queries for optimal performance
✅ **Store DevTools** - Full Redux DevTools integration for debugging

## Project Structure

```
src/
├── app/
│   ├── models/
│   │   └── todo.model.ts         # Todo interface
│   ├── services/
│   │   └── todo.service.ts       # Mock API service
│   ├── store/
│   │   ├── actions/
│   │   │   └── todo.actions.ts   # Action definitions
│   │   ├── reducers/
│   │   │   ├── index.ts          # Root reducer
│   │   │   └── todo.reducer.ts   # Todo reducer
│   │   ├── effects/
│   │   │   └── todo.effects.ts   # Side effects handling
│   │   └── selectors/
│   │       └── todo.selectors.ts # State selectors
│   ├── app.component.ts          # Main component
│   ├── app.component.html        # Component template
│   ├── app.component.css         # Component styles
│   └── app.module.ts             # App module with NgRx config
├── main.ts                       # Bootstrap file
├── index.html                    # HTML entry point
└── styles.css                    # Global styles
```

## NgRx Concepts Demonstrated

### 1. Actions
Actions are payloads of information that send data from your application to your store.

**File:** `src/app/store/actions/todo.actions.ts`

- Load todos (with success/failure)
- Add todo (with success/failure)
- Update todo (with success/failure)
- Delete todo (with success/failure)
- Toggle todo completion
- Set filter
- Clear completed todos

### 2. Reducers
Reducers specify how the application's state changes in response to actions.

**File:** `src/app/store/reducers/todo.reducer.ts`

- Immutable state updates
- Pure functions
- Handles all todo-related actions
- Manages loading and error states

### 3. Effects
Effects handle side effects like HTTP requests, logging, and more.

**File:** `src/app/store/effects/todo.effects.ts`

- Async operations (simulated API calls)
- Success/failure handling
- Action chaining
- Logging effects

### 4. Selectors
Selectors are pure functions for deriving and composing slices of state.

**File:** `src/app/store/selectors/todo.selectors.ts`

- Memoized computations
- Filtered todos (all/active/completed)
- Stats calculations
- Optimized re-rendering

### 5. Store DevTools
Redux DevTools integration for powerful debugging.

**Configuration:** `src/app/app.module.ts`

Features:
- Time-travel debugging
- Action history
- State inspection
- Action replay
- State import/export

## Getting Started

### Installation

```bash
npm install
```

### Development Server

```bash
npm start
```

Navigate to `http://localhost:4200/`

### Build

```bash
npm run build
```

## Using Redux DevTools

1. Install Redux DevTools extension for your browser:
   - [Chrome](https://chrome.google.com/webstore/detail/redux-devtools/lmhkpmbekcpmknklioeibfkpmmfibljd)
   - [Firefox](https://addons.mozilla.org/en-US/firefox/addon/reduxdevtools/)

2. Open the application in development mode
3. Open browser DevTools
4. Navigate to Redux tab
5. Inspect actions, state, and use time-travel debugging

## State Shape

```typescript
{
  todos: {
    todos: Todo[],
    filter: 'all' | 'active' | 'completed',
    loading: boolean,
    error: string | null
  }
}
```

## Available Actions

| Action | Description |
|--------|-------------|
| `loadTodos` | Fetch all todos |
| `addTodo` | Create a new todo |
| `updateTodo` | Update existing todo |
| `deleteTodo` | Remove a todo |
| `toggleTodoComplete` | Toggle completion status |
| `setFilter` | Change active filter |
| `clearCompleted` | Remove all completed todos |

## Todo Model

```typescript
interface Todo {
  id: number;
  title: string;
  description: string;
  completed: boolean;
  createdAt: Date;
}
```

## Key Benefits of NgRx

1. **Centralized State Management** - Single source of truth
2. **Predictability** - State mutations are explicit and trackable
3. **Testability** - Pure functions are easy to test
4. **DevTools** - Powerful debugging capabilities
5. **Time-Travel** - Rewind and replay state changes
6. **Performance** - Memoized selectors prevent unnecessary re-renders

## Learn More

- [NgRx Documentation](https://ngrx.io/)
- [Redux Pattern](https://redux.js.org/)
- [RxJS](https://rxjs.dev/)

## License

MIT
