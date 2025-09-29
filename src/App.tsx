import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import Layout from './components/Layout/Layout';
import HomePage from './components/Home/HomePage';
import ConceptPage from './components/Pages/ConceptPage';
import HistoryPage from './components/Pages/HistoryPage';
import LoginForm from './components/Auth/LoginForm';
import RegisterForm from './components/Auth/RegisterForm';
import ConsumerDashboard from './components/Consumer/Dashboard';
import OffersList from './components/Consumer/OffersList';
import Cart from './components/Consumer/Cart';
import MerchantDashboard from './components/Merchant/Dashboard';
import DonationPage from './components/Pages/DonationPage';

// Composant pour protéger les routes
const ProtectedRoute: React.FC<{ children: React.ReactNode; role?: 'consumer' | 'merchant' }> = ({ 
  children, 
  role 
}) => {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (role && user.role !== role) {
    return <Navigate to="/dashboard" replace />;
  }

  return <>{children}</>;
};

// Composant pour rediriger selon le rôle
const DashboardRedirect: React.FC = () => {
  const { user } = useAuth();
  
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (user.role === 'consumer') {
    return <Navigate to="/consumer/dashboard" replace />;
  }

  if (user.role === 'merchant') {
    return <Navigate to="/merchant/dashboard" replace />;
  }

  return <Navigate to="/" replace />;
};

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <Router>
          <Layout>
            <Routes>
              {/* Routes publiques */}
              <Route path="/" element={<HomePage />} />
              <Route path="/concept" element={<ConceptPage />} />
              <Route path="/history" element={<HistoryPage />} />
              <Route path="/login" element={<LoginForm />} />
              <Route path="/register" element={<RegisterForm />} />
              <Route path="/donation" element={<DonationPage />} />
              
              {/* Redirection dashboard */}
              <Route path="/dashboard" element={<DashboardRedirect />} />
              
              {/* Routes consommateur */}
              <Route 
                path="/consumer/dashboard" 
                element={
                  <ProtectedRoute role="consumer">
                    <ConsumerDashboard />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/consumer/offers" 
                element={
                  <ProtectedRoute role="consumer">
                    <OffersList />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/consumer/cart" 
                element={
                  <ProtectedRoute role="consumer">
                    <Cart />
                  </ProtectedRoute>
                } 
              />
              
              {/* Routes commerçant */}
              <Route 
                path="/merchant/dashboard" 
                element={
                  <ProtectedRoute role="merchant">
                    <MerchantDashboard />
                  </ProtectedRoute>
                } 
              />
              
              {/* Route par défaut */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Layout>
        </Router>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;