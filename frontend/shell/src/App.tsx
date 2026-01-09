import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { ProtectedRoute } from '../../shared/components/ProtectedRoute';
import { AuthModule } from '../../modules/auth/AuthModule';
import { ProfileModule } from '../../modules/profile/ProfileModule';
import { Layout } from './components/Layout';

const App: React.FC = () => {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Navigate to="/profile" replace />} />
        <Route path="/auth/*" element={<AuthModule />} />
        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <ProfileModule />
            </ProtectedRoute>
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Layout>
  );
};

export default App;
