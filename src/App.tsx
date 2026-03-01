import { useEffect, useState } from 'react';
import { AdminProvider, useAdmin } from './context/AdminContext';
import Header          from './components/Header';
import Hero            from './components/Hero';
import Stats           from './components/Stats';
import Imoveis         from './components/Imoveis';
import Sobre           from './components/Sobre';
import Servicos        from './components/Servicos';
import Depoimentos     from './components/Depoimentos';
import Contato         from './components/Contato';
import Footer          from './components/Footer';
import WhatsappFloat   from './components/WhatsappFloat';
import AdminLogin      from './components/admin/AdminLogin';
import AdminDashboard  from './components/admin/AdminDashboard';

function SiteContent() {
  const { isAdmin } = useAdmin();
  const [showLogin, setShowLogin] = useState(false);

  // Fade-in on scroll via IntersectionObserver
  useEffect(() => {
    if (isAdmin) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    );
    const id = setTimeout(() => {
      document.querySelectorAll('.fade-in').forEach((el) => observer.observe(el));
    }, 150);
    return () => { clearTimeout(id); observer.disconnect(); };
  }, [isAdmin]);

  if (isAdmin) return <AdminDashboard />;

  return (
    <>
      <Header />
      <main>
        <Hero />
        <Stats />
        <Imoveis />
        <Sobre />
        <Servicos />
        <Depoimentos />
        <Contato />
      </main>
      <Footer onAdminClick={() => setShowLogin(true)} />
      <WhatsappFloat />
      {showLogin && <AdminLogin onClose={() => setShowLogin(false)} />}
    </>
  );
}

export default function App() {
  return (
    <AdminProvider>
      <SiteContent />
    </AdminProvider>
  );
}


