import { AnimatePresence } from 'framer-motion';
import { Modal } from '../components/ui/Modal';
import { useAuth } from './AuthContext';
import { Login } from './Login';
import { Register } from './Register';

export const AuthModal = () => {
  const { isAuthModalOpen, authMode, closeAuthModal, switchAuthMode } = useAuth();

  return (
    <AnimatePresence>
      {isAuthModalOpen && (
        <Modal isOpen={isAuthModalOpen} onClose={closeAuthModal}>
          {authMode === 'login' ? (
            <Login
              onSwitchToRegister={() => switchAuthMode('register')}
              onSuccess={closeAuthModal}
            />
          ) : (
            <Register onSwitchToLogin={() => switchAuthMode('login')} onSuccess={closeAuthModal} />
          )}
        </Modal>
      )}
    </AnimatePresence>
  );
};
