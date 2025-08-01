// src/types.ts

// Define types for login page props
export interface LoginPageProps {
  setIsAuthenticated: (isAuthenticated: boolean) => void;
}

// Define types for overall app state that might be passed around
export type ConversionInputMethod = 'upload' | 'paste' | 'connect';

export interface WorkflowStatus {
  apiSpecBuilder: 'completed' | 'in-progress' | 'pending';
  mapping: 'completed' | 'in-progress' | 'pending';
  flowBuilder: 'completed' | 'in-progress' | 'pending';
}