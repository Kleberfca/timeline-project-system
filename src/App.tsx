import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from '@/contexts/AuthContext';
import { AuthGuard } from '@/components/auth/AuthGuard';
import { Layout } from '@/components/layout/Layout';
import { LoginPage } from '@/pages/auth/LoginPage';
import { AdminDashboardPage } from '@/pages/dashboard/AdminDashboardPage';
import { ClientDashboardPage } from '@/pages/dashboard/ClientDashboardPage';
import { NotFoundPage } from '@/pages/NotFoundPage';
import { UnauthorizedPage } from '@/pages/UnauthorizedPage';
import { useAuthContext } from '@/contexts/AuthContext';

/**
 * Componente para redirecionar para o dashboard correto baseado no tipo de usuário
 */
const DashboardRedirect: React.FC = () => {
  const { user } = useAuthContext();
  
  if (!user) return null;
  
  if (user.user_type === 'admin') {
    return <AdminDashboardPage />;
  } else {
    return <ClientDashboardPage />;
  }
};

function App() {
  return (
    <Router>
      <AuthProvider>
        <Routes>
          {/* Rota de login - sem autenticação */}
          <Route 
            path="/login" 
            element={
              <AuthGuard requireAuth={false}>
                <LoginPage />
              </AuthGuard>
            } 
          />

          {/* Rotas protegidas com layout */}
          <Route 
            path="/" 
            element={
              <AuthGuard>
                <Layout />
              </AuthGuard>
            }
          >
            {/* Dashboard baseado no tipo de usuário */}
            <Route path="dashboard" element={<DashboardRedirect />} />
            
            {/* Rotas específicas do admin */}
            <Route 
              path="clientes" 
              element={
                <AuthGuard requiredUserType="admin">
                  <div>Página de Clientes (Em desenvolvimento)</div>
                </AuthGuard>
              } 
            />
            
            <Route 
              path="projetos" 
              element={<div>Página de Projetos (Em desenvolvimento)</div>} 
            />
            
            <Route 
              path="templates" 
              element={
                <AuthGuard requiredUserType="admin">
                  <div>Página de Templates (Em desenvolvimento)</div>
                </AuthGuard>
              } 
            />
            
            <Route 
              path="sistema" 
              element={
                <AuthGuard requiredUserType="admin">
                  <div>Página de Sistema (Em desenvolvimento)</div>
                </AuthGuard>
              } 
            />
            
            <Route 
              path="timeline" 
              element={<div>Página de Timeline (Em desenvolvimento)</div>} 
            />

            {/* Redirecionar raiz para dashboard */}
            <Route path="" element={<Navigate to="/dashboard" replace />} />
          </Route>

          {/* Páginas de erro */}
          <Route path="/unauthorized" element={<UnauthorizedPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </AuthProvider>
    </Router>
  );
}

export default App;