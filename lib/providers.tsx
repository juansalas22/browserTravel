'use client';

import { Provider } from 'react-redux';
import { store } from '@/store';

// Wrapper para Redux - necesita ser client component
export function Providers({ children }: { children: React.ReactNode }) {
  return <Provider store={store}>{children}</Provider>;
}
