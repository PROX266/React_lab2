import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { CartProvider } from './context/CartContext';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import Catalog from './pages/Catalog';
import Cart from './pages/Cart';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import './App.css';

export default function App() {
    return (
        <ThemeProvider>
            <CartProvider>
                <AuthProvider>
                    <BrowserRouter>
                        <Navbar />
                        <main>
                            <Routes>
                                <Route path="/" element={<Catalog />} />
                                <Route path="/cart" element={<Cart />} />
                                <Route path="/login" element={<Login />} />
                                <Route path="/dashboard" element={<Dashboard />} />
                            </Routes>
                        </main>
                    </BrowserRouter>
                </AuthProvider>
            </CartProvider>
        </ThemeProvider>
    );
}