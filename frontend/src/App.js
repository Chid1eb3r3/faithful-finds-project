import { AuthProvider } from "./context/AuthContext";
import { Routes, Route, BrowserRouter } from 'react-router-dom';
import LandingPage from './LandingPage';
import LoginPage from './LoginPage';
import ProfileEdit from "./ProfileEdit";  
import SignupPage from './SignupPage';
import HomePage from './HomePage';
import Cart from './Cart';
import ProfilePage from './ProfilePage';
import OrdersPage from './OrdersPage';
import AboutPage from './AboutPage';  
import FaithPage from './FaithPage';
import CulturePage from './CulturePage';
import InspirationPage from './InspirationPage';
import "./App.css";

function App() {
  return (
    <AuthProvider>
      <Routes>
        {/* existing – untouched */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/profile/edit" element={<ProfileEdit />} />
        <Route path="/home" element={<HomePage />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/orders" element={<OrdersPage />} />
        <Route path="/about" element={<AboutPage />} />
        {/* 🔹 ADDED (aliases for Shop) */}
        <Route path="/shop" element={<HomePage />} />
        <Route path="/shop/:category" element={<HomePage />} />
        <Route path="/faith" element={<FaithPage />} />
        <Route path="/culture" element={<CulturePage />} />
        <Route path="/inspiration" element={<InspirationPage />} />
      </Routes>
    </AuthProvider>
  );
}

export default App;


