import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
export function ProtectedRoute({ children }: {children: React.ReactNode;}) {
  const { currentUser, isLoading } = useAuth();
  const location = useLocation();
  if (isLoading) {
    return null;
  }
  if (!currentUser) {
    return (
      <Navigate
        to="/login"
        state={{
          from: location
        }}
        replace />);


  }
  return <>{children}</>;
}
export function AdminRoute({ children }: {children: React.ReactNode;}) {
  const { currentUser, isLoading } = useAuth();
  const location = useLocation();
  if (isLoading) {
    return null;
  }
  if (!currentUser) {
    return (
      <Navigate
        to="/login"
        state={{
          from: location
        }}
        replace />);


  }
  if (currentUser.role !== 'admin') {
    return <Navigate to="/" replace />;
  }
  return <>{children}</>;
}
