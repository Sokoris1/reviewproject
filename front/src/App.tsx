import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { AuthModal } from './auth/AuthModal';
import { AuthProvider } from './auth/AuthProvider';
import { Footer } from './components/layout/Footer';
import { Header } from './components/layout/Header';
import { ErrorBoundary } from './components/ui/ErrorBoundary';
import ScrollToTop from './components/ui/ScrollToTop';
import { ToastProvider } from './components/ui/ToastProvider';
import { About } from './pages/About';
import { Auth } from './pages/Auth';
import { Community } from './pages/Community';
import { Contacts } from './pages/Contacts';
import { Extra } from './pages/Extra';
import { Home } from './pages/Home';
import { NewMusic } from './pages/NewMusic';
import { NotFound } from './pages/NotFound';
import { Policy } from './pages/Policy';
import { Reviews } from './pages/Reviews';
import { Terms } from './pages/Terms';

function App() {
  return (
    <BrowserRouter>
      <ToastProvider>
        <AuthProvider>
          <div className="flex min-h-screen flex-col">
            <Header />
            <ScrollToTop />

            <main className="flex-1">
              <ErrorBoundary>
                <Routes>
                  <Route path="/" element={<Home />}></Route>
                  <Route path="/about" element={<About />}></Route>
                  <Route path="/auth" element={<Auth />}></Route>
                  <Route path="/extra" element={<Extra />}></Route>
                  <Route path="/contacts" element={<Contacts />}></Route>
                  <Route path="/policy" element={<Policy />}></Route>
                  <Route path="/terms" element={<Terms />}></Route>
                  <Route path="/reviews" element={<Reviews />}></Route>
                  <Route path="/community" element={<Community />}></Route>
                  <Route path="/new-music" element={<NewMusic />}></Route>
                  <Route path="*" element={<NotFound />} />
                </Routes>
              </ErrorBoundary>
            </main>

            <Footer />
            <AuthModal />
          </div>
        </AuthProvider>
      </ToastProvider>
    </BrowserRouter>
  );
}

export default App;
