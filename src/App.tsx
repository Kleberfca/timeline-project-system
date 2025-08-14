// src/App.tsx
/**
 * Componente principal da aplicação
 * Gerencia rotas e providers globais
 */

import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { NotificationProvider } from './contexts/NotificationContext';
import { SystemConfigProvider } from './contexts/SystemConfigContext';
import { ErrorBoundary } from './components/ErrorBoundary';

// Layouts
import { PrivateLayout } from './layouts/PrivateLayout';
import { PublicLayout } from './layouts/PublicLayout';

// Páginas públicas
import { Login } from './pages/Login';
import { ForgotPassword } from './pages/ForgotPassword';

// Páginas admin
import { Dashboard } from './pages/admin/Dashboard';
import { ClientesList } from './pages/admin/ClientesList';
import { ClienteForm } from './pages/admin/ClienteForm';
import { ProjetosList } from './pages/admin/ProjetosList';
import { ProjetoForm } from './pages/admin/ProjetoForm';
import { ProjetoDetails } from './pages/admin/ProjetoDetails';
import { SystemConfig } from './pages/admin/SystemConfig';

// Páginas cliente
import { ClienteDashboard } from './pages/cliente/Dashboard';
import { ClienteProjetos } from './pages/cliente/Projetos';
import { ClienteProjetoDetails } from './pages/cliente/ProjetoDetails';

// Páginas comuns
import { Profile } from './pages/Profile';
import { ChangePassword } from './pages/ChangePassword';

// Componente 404
import { NotFound } from './components/ErrorBoundary';

function App() {
  return (
    <ErrorBoundary>
      <SystemConfigProvider>
        <AuthProvider>
          <NotificationProvider>
            <Routes>
              {/* Rotas públicas */}
              <Route element={<PublicLayout />}>
                <Route path="/login" element={<Login />} />
                <Route path="/esqueci-senha" element={<ForgotPassword />} />
              </Route>

              {/* Rotas privadas - Admin */}
              <Route path="/admin" element={<PrivateLayout requiredRole="admin" />}>
                <Route index element={<Navigate to="/admin/dashboard" />} />
                <Route path="dashboard" element={<Dashboard />} />
                
                {/* Clientes */}
                <Route path="clientes" element={<ClientesList />} />
                <Route path="clientes/novo" element={<ClienteForm />} />
                <Route path="clientes/:id" element={<ClienteForm />} />
                
                {/* Projetos */}
                <Route path="projetos" element={<ProjetosList />} />
                <Route path="projetos/novo" element={<ProjetoForm />} />
                <Route path="projetos/:id" element={<ProjetoDetails />} />
                <Route path="projetos/:id/editar" element={<ProjetoForm />} />
                
                {/* Configurações */}
                <Route path="config" element={<SystemConfig />} />
              </Route>

              {/* Rotas privadas - Cliente */}
              <Route path="/cliente" element={<PrivateLayout requiredRole="cliente" />}>
                <Route index element={<Navigate to="/cliente/dashboard" />} />
                <Route path="dashboard" element={<ClienteDashboard />} />
                <Route path="projetos" element={<ClienteProjetos />} />
                <Route path="projetos/:id" element={<ClienteProjetoDetails />} />
              </Route>

              {/* Rotas comuns (autenticadas) */}
              <Route element={<PrivateLayout />}>
                <Route path="/perfil" element={<Profile />} />
                <Route path="/alterar-senha" element={<ChangePassword />} />
              </Route>

              {/* Redirect raiz */}
              <Route path="/" element={<Navigate to="/login" />} />

              {/* 404 */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </NotificationProvider>
        </AuthProvider>
      </SystemConfigProvider>
    </ErrorBoundary>
  );
}

export default App;