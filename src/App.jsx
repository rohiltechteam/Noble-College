import { lazy, Suspense } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, MotionConfig } from 'motion/react';
import { ThemeProvider } from './context/ThemeContext';
import { ToastProvider } from './components/Toast';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import RouteLoader from './components/RouteLoader';
import CustomCursor from './components/CustomCursor';

const Home = lazy(() => import('./pages/Home'));
const About = lazy(() => import('./pages/About'));
const Academics = lazy(() => import('./pages/Academics'));
const Departments = lazy(() => import('./pages/Departments'));
const DepartmentDetail = lazy(() => import('./pages/DepartmentDetail'));
const CampusLife = lazy(() => import('./pages/CampusLife'));
const Infrastructure = lazy(() => import('./pages/Infrastructure'));
const Admissions = lazy(() => import('./pages/Admissions'));
const ResearchAchievements = lazy(() => import('./pages/ResearchAchievements'));
const NewsEvents = lazy(() => import('./pages/NewsEvents'));
const NewsEventDetail = lazy(() => import('./pages/NewsEventDetail'));
const Contact = lazy(() => import('./pages/Contact'));
const ApplyNow = lazy(() => import('./pages/ApplyNow'));
const Downloads = lazy(() => import('./pages/Downloads'));

function AppRoutes() {
  const location = useLocation();

  return (
    <Suspense fallback={<RouteLoader />}>
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/academics" element={<Academics />} />
          <Route path="/departments" element={<Departments />} />
          <Route path="/departments/:slug" element={<DepartmentDetail />} />
          <Route path="/campus-life" element={<CampusLife />} />
          <Route path="/infrastructure" element={<Infrastructure />} />
          <Route path="/admissions" element={<Admissions />} />
          <Route path="/research-achievements" element={<ResearchAchievements />} />
          <Route path="/news-events" element={<NewsEvents />} />
          <Route path="/news-events/:slug" element={<NewsEventDetail />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/apply" element={<ApplyNow />} />
          <Route path="/downloads" element={<Downloads />} />

          {/* Legacy route aliases preserved cleanly */}
          <Route path="/student-life" element={<Navigate to="/campus-life" replace />} />
          <Route path="/achievements" element={<Navigate to="/research-achievements" replace />} />
          <Route path="/nirf" element={<Navigate to="/research-achievements#disclosures" replace />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AnimatePresence>
    </Suspense>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ThemeProvider>
        <ToastProvider>
          <BrowserRouter>
            <CustomCursor />
            <a href="#main-content" className="skip-link">
              Skip to Main Content
            </a>
            <ScrollToTop />
            <Navbar />
            <main id="main-content">
              <AppRoutes />
            </main>
            <Footer />
          </BrowserRouter>
        </ToastProvider>
      </ThemeProvider>
    </MotionConfig>
  );
}
