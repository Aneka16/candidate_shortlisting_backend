import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import AuthPage from './pages/AuthPage.jsx';
import TranslatorPage from './pages/TranslatorPage.jsx';

function RequireAuth({ children }) {
  const token = localStorage.getItem('flavorshift_token');
  if (!token) {
    return <Navigate to="/auth/login" replace />;
  }
  return children;
}

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-slate-950 text-slate-100">
        <AnimatePresence mode="wait">
          <Routes>
            <Route path="/auth/*" element={<AuthPage />} />
            <Route
              path="/"
              element={
                <RequireAuth>
                  <TranslatorPage />
                </RequireAuth>
              }
            />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </AnimatePresence>
      </div>
    </BrowserRouter>
  );
}

export default App;
