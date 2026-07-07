import React from 'react';
import { RouterProvider } from 'react-router';
import { router } from './router/router';
import { AuthProvider } from './context/AuthContext';

export function App() {
  return (
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  );
}
export default App;
