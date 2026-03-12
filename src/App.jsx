import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import AdminLayout from './admin/AdminLayout';
import LoginScreen from './screens/LoginScreen';
import RegisterScreen from './screens/RegisterScreen';
import ForgotPasswordScreen from './screens/ForgotPasswordScreen';
import UserListScreen from './admin/UserListScreen';
import ProductListScreen from './admin/ProductListScreen';
import ProductEditScreen from './admin/ProductEditScreen';
import ProductCreateScreen from './admin/ProductCreateScreen';
import UserEditScreen from './admin/UserEditScreen';
import OrderListScreen from './admin/OrderListScreen';
import OrderScreen from './screens/OrderScreen';
import DashboardScreen from './admin/DashboardScreen';
import AdminRoute from './components/AdminRoute';

import AnalyticsScreen from './admin/AnalyticsScreen';
import InventoryScreen from './admin/InventoryScreen';
import ReturnsScreen from './admin/ReturnsScreen';
import ReportsScreen from './admin/ReportsScreen';
import SettingsScreen from './admin/SettingsScreen';

function App() {
  return (
    <Router>
      <Routes>
        {/* Public Admin Root - Login, Register, Forgot Password */}
        <Route path="/" element={<Navigate to="/admin/dashboard" replace />} />
        <Route path="/admin/login" element={<LoginScreen />} />
        <Route path="/admin/register" element={<RegisterScreen />} />
        <Route path="/admin/forgot-password" element={<ForgotPasswordScreen />} />

        {/* Private Admin Workspace */}
        <Route path="/admin" element={<AdminRoute />}>
          <Route element={<AdminLayout />}>
            <Route path="dashboard" element={<DashboardScreen />} />
            <Route path="userlist" element={<UserListScreen />} />
            <Route path="productlist" element={<ProductListScreen />} />
            <Route path="productlist/:pageNumber" element={<ProductListScreen />} />
            <Route path="product/create" element={<ProductCreateScreen />} />
            <Route path="product/:id/edit" element={<ProductEditScreen />} />
            <Route path="user/:id/edit" element={<UserEditScreen />} />
            <Route path="orderlist" element={<OrderListScreen />} />
            <Route path="order/:id" element={<OrderScreen />} />
            
            <Route path="analytics" element={<AnalyticsScreen />} />
            <Route path="inventory" element={<InventoryScreen />} />
            <Route path="returns" element={<ReturnsScreen />} />
            <Route path="reports" element={<ReportsScreen />} />
            <Route path="settings" element={<SettingsScreen />} />
          </Route>
        </Route>
      </Routes>
      <ToastContainer />
    </Router>
  );
}

export default App;
