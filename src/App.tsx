import { Routes, Route, useLocation } from 'react-router';
import { useEffect } from 'react';
import { BlogProvider } from '@/contexts/BlogContext';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import Home from '@/pages/Home';
import Article from '@/pages/Article';
import Blog from '@/pages/Blog';
import About from '@/pages/About';
import Login from '@/pages/Login';
import Dashboard from '@/pages/Dashboard';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Navigation />
      {children}
      <Footer />
    </>
  );
}

export default function App() {
  const location = useLocation();
  const isDashboard = location.pathname === '/dashboard';

  return (
    <BlogProvider>
      <ScrollToTop />
      <Routes>
        <Route
          path="/"
          element={
            isDashboard ? (
              <Dashboard />
            ) : (
              <Layout>
                <Home />
              </Layout>
            )
          }
        />
        <Route
          path="/writing"
          element={
            <Layout>
              <Blog />
            </Layout>
          }
        />
        <Route
          path="/writing/:slug"
          element={
            <Layout>
              <Article />
            </Layout>
          }
        />
        <Route
          path="/about"
          element={
            <Layout>
              <About />
            </Layout>
          }
        />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
    </BlogProvider>
  );
}

