import { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './components/AuthContext';
import Login from './components/Login';
import DashboardLayout from './components/DashboardLayout';
import Dashboard from './components/Dashboard';
import PostDetail from './components/PostDetail';
import ProtectedRoute from './components/ProtectedRoute';

// Import previous exercises components
import Layout from './components/Layout';
import Home from './components/Home';
import About from './components/About';
import UserProfile from './components/UserProfile';
import MouseTracker from './components/MouseTracker';
import UncontrolledLogin from './components/UncontrolledLogin';
import PostFetcher from './components/PostFetcher';
import ControlledSignup from './components/ControlledSignup';
import { ThemeContext } from './components/ThemeContext';
import ThemedComponent from './components/ThemedComponent';
import Counter from './components/Counter';

// Wrapper for ProtectedRoute to use AuthContext
const AuthProtectedRoute = ({ children }) => {
  const { isAuthenticated } = useAuth();
  if (!isAuthenticated) {
    return <Navigate to="/" replace />;
  }
  return children;
};

function App() {
  // Theme state for Part 6
  const [theme, setTheme] = useState('light');

  return (
    <AuthProvider>
      <ThemeContext.Provider value={{ theme, setTheme }}>
        <div className={`app ${theme}`} style={{ minHeight: '100vh', backgroundColor: theme === 'light' ? '#fff' : '#222', color: theme === 'light' ? '#000' : '#fff' }}>
          <BrowserRouter>
            <Routes>
              {/* Capstone Project Routes */}
              <Route path="/" element={<Login />} />

              <Route path="/dashboard" element={
                <AuthProtectedRoute>
                  <DashboardLayout />
                </AuthProtectedRoute>
              }>
                <Route index element={<Dashboard />} />
                <Route path="post/:postId" element={<PostDetail />} />
              </Route>

              {/* Previous Exercises Routes - Moved under /exercises to keep them separated but accessible */}
              <Route path="/exercises" element={<Layout />}>
                <Route index element={<Home />} />
                <Route path="about" element={<About />} />
                <Route path="users/:userId" element={<UserProfile />} />
                <Route path="part1" element={<MouseTracker />} />
                <Route path="part2" element={<UncontrolledLogin />} />
                <Route path="part3" element={<PostFetcher />} />
                <Route path="part4" element={<ControlledSignup />} />
                <Route path="part6" element={<ThemedComponent />} />
                <Route path="part7" element={<Counter />} />
                {/* Note: The old 'dashboard' route from Part 5 is removed/replaced by the Capstone Dashboard */}
              </Route>

              {/* Redirects for legacy routes */}
              <Route path="/part1" element={<Navigate to="/exercises/part1" replace />} />
              <Route path="/part2" element={<Navigate to="/exercises/part2" replace />} />
              <Route path="/part3" element={<Navigate to="/exercises/part3" replace />} />
              <Route path="/part4" element={<Navigate to="/exercises/part4" replace />} />
              <Route path="/part6" element={<Navigate to="/exercises/part6" replace />} />
              <Route path="/part7" element={<Navigate to="/exercises/part7" replace />} />
              <Route path="/about" element={<Navigate to="/exercises/about" replace />} />

            </Routes>
          </BrowserRouter>
        </div>
      </ThemeContext.Provider>
    </AuthProvider>
  );
}

export default App;
