import { StoreProvider } from './context/StoreContext';
import { ThemeProvider } from './context/ThemeContext';
import { ProductsProvider } from './context/ProductsContext';
import useRoute from './hooks/useRoute';
import { lazy, Suspense } from 'react';

const AdminApp = lazy(() => import('./admin/AdminApp'));
import Home from './pages/Home';

export default function App() {
  const { path } = useRoute();
  const isAdmin = path === '/admin' || path.startsWith('/admin/');
  return (
    <ThemeProvider>
      <ProductsProvider>
        {isAdmin ? (
          <Suspense fallback={<div className="admin-loading">Loading admin…</div>}>
            <AdminApp />
          </Suspense>
        ) : (
          <StoreProvider>
            <Home />
          </StoreProvider>
        )}
      </ProductsProvider>
    </ThemeProvider>
  );
}
