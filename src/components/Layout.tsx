import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import { Header } from './Header';
import { Footer } from './Footer';
import { FloatingSocialButtons } from './FloatingSocialButtons';
import Chatbot from './chatbot/Chatbot';
import { chatConfig } from './chatbot/chatConfig';
import { DocumentMeta, MotionController, ScrollManager } from './PageEffects';

export function Layout() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  return (
    <div className="flex min-h-screen flex-col">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <DocumentMeta />
      <ScrollManager />
      <MotionController />
      <Header />
      <main id="main-content" tabIndex={-1} className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <FloatingSocialButtons />
      <Chatbot config={chatConfig} page={pathname} onNavigate={(path) => navigate(path)} />
    </div>
  );
}
