import { useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { ToastProvider } from './components/ui/Toast';
import LandingPage from './pages/LandingPage';
import AboutUsPage from './pages/AboutUsPage';
import ContactUsPage from './pages/ContactUsPage';
import SigninPage from './pages/SigninPage';
import SignUpPage from './pages/SignUpPage';
import ProfileMenuPage from './pages/ProfileMenuPage';
import EditProfilePage from './pages/EditProfilePage';
import AdminDashboardPage from './pages/AdminDashboardPage';

// Each new page starts at the top
function ScrollToTop() {
  const { pathname } = useLocation();
  // The braces matter: an effect must not return anything (some browsers return a value here)
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function App() {
  return (
    <BrowserRouter>
      <ToastProvider>
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/aboutus" element={<AboutUsPage />} />
          <Route path="/contactus" element={<ContactUsPage />} />
          <Route path="/signin" element={<SigninPage />} />
          <Route path="/signup" element={<SignUpPage />} />
          <Route path="/profilemenupage" element={<ProfileMenuPage />} />
          <Route path="/editprofile" element={<EditProfilePage />} />
          <Route path="/admindashboardpage" element={<AdminDashboardPage />} />
        </Routes>
      </ToastProvider>
    </BrowserRouter>
  );
}

export default App;
