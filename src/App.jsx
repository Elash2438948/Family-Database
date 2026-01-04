import { BrowserRouter, Routes, Route } from 'react-router-dom';
import useTheme from './hooks/useTheme';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute'; // Import ProtectedRoute
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard'; // Import Dashboard
import FamilyTree from './pages/FamilyTree';
import Education from './pages/Education';
import Jobs from './pages/Jobs';
import Finance from './pages/Finance';
import Assets from './pages/Assets';
import Contact from './pages/Contact';
import About from './pages/About';
import Privacy from './pages/Privacy';
import Privacy from './pages/Privacy';
import Terms from './pages/Terms';
import ForgotPassword from './pages/ForgotPassword';

function AppContent() {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className={`min-h-screen flex flex-col bg-pearl-white dark:bg-dark-bg text-charcoal-gray dark:text-soft-white transition-colors duration-300`}>
      <Header theme={theme} toggleTheme={toggleTheme} />

      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          {/* Protected Routes */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />
          <Route path="/family-tree" element={<FamilyTree />} />
          <Route path="/education" element={<Education />} />
          <Route path="/jobs" element={<Jobs />} />
          <Route path="/finance" element={<Finance />} />
          <Route path="/assets" element={<Assets />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/about" element={<About />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/terms" element={<Terms />} />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </BrowserRouter>
  );
}
