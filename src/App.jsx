import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import InventoryPage from './pages/InventoryPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import ProtectedRoute from './componenets/ProtectedRoute'; 
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <nav className="navbar">
        <Link to="/" className="nav-link">Inventory</Link> |
        <Link to="/login" className="nav-link">Login</Link> |
        <Link to="/register" className="nav-link">Register</Link>
      </nav>
      <hr />
      
      <Routes>
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <InventoryPage />
            </ProtectedRoute>
          }
        />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;