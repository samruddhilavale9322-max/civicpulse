import { BrowserRouter } from 'react-router-dom';
import { CivicStoreProvider } from '@/hooks/CivicStoreProvider';
import { AppRoutes } from '@/routes/AppRoutes';

export function App() {
  return (
    <CivicStoreProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </CivicStoreProvider>
  );
}

export default App;
