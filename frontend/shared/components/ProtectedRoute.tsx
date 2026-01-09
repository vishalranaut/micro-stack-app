/**
 * Protected Route component
 */

import React from 'react';
import { Navigate } from 'react-router-dom';
import { authStorage } from '../utils/auth';

interface ProtectedRouteProps {
  children: React.ReactNode;
}

export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children }) => {
  if (!authStorage.isAuthenticated()) {
    return <Navigate to="/auth/login" replace />;
  }

  return <>{children}</>;
};

