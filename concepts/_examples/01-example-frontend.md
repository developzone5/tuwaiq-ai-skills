# 01 - State Management with Zustand

## What Is It?

State management is how your app remembers things — who's logged in, what's in the cart, whether the sidebar is open. Zustand is a lightweight store that holds this state in one place so any component can read or update it without prop drilling.

## Old Way vs New Way

| Old Way | New Way |
|---------|---------|
| Pass props through 5 levels of components | Any component reads directly from the store |
| Redux: actions, reducers, action types, middleware | Zustand: one file, plain functions, done |
| Context API re-renders everything on change | Zustand only re-renders components that use the changed value |
| Complex setup with Provider wrappers | No providers needed — just import and use |

## Real Code Example

```typescript
// stores/authStore.ts
import { create } from 'zustand';

interface AuthState {
  user: User | null;
  token: string | null;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  isAuthenticated: () => boolean;
}

export const useAuthStore = create<AuthState>((set, get) => ({
  user: null,
  token: localStorage.getItem('token'),

  login: async (email, password) => {
    const response = await api.post('/auth/login', { email, password });
    const { token, user } = response.data;
    localStorage.setItem('token', token);
    set({ user, token });
  },

  logout: () => {
    localStorage.removeItem('token');
    set({ user: null, token: null });
  },

  isAuthenticated: () => !!get().token,
}));

// Any component — no props needed
function Navbar() {
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);

  return (
    <nav>
      <span>Welcome, {user?.name}</span>
      <button onClick={logout}>Logout</button>
    </nav>
  );
}
```

## How It Works (Step by Step)

1. **Create a store** — `create()` takes a function that returns your state + actions
2. **Define state** — Plain values: `user`, `token`, etc.
3. **Define actions** — Functions that call `set()` to update state
4. **Use in components** — Call `useAuthStore(state => state.thing)` to subscribe
5. **Auto re-render** — When `set()` is called, only components reading that specific value re-render

## Common Mistakes

- **Mistake**: Selecting the entire store: `useAuthStore()` with no selector
  **Fix**: Always select specific values: `useAuthStore(s => s.user)`. Selecting everything causes re-renders on ANY change.

- **Mistake**: Putting server data (API responses) in Zustand
  **Fix**: Use React Query for server state (caching, refetching). Zustand is for client state (UI preferences, auth).

- **Mistake**: Creating one massive store for everything
  **Fix**: Split into focused stores: `useAuthStore`, `useUIStore`, `useCartStore`.

## Checklist

- [ ] I understand why state management exists (vs just passing props)
- [ ] I can create a Zustand store with state and actions
- [ ] I know how to use selectors to avoid unnecessary re-renders
- [ ] I understand when to use Zustand vs React Query
- [ ] I could add a new store to an existing project
