import { Layout } from './components/Layout';
import { getService } from './data/services';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { GalleryPage } from './pages/GalleryPage';
import { HomePage } from './pages/HomePage';
import { NotFoundPage } from './pages/NotFoundPage';
import { ServicePage } from './pages/ServicePage';
import { ServicesPage } from './pages/ServicesPage';
import { useLocation } from './router';

function Page({ path }: { path: string }) {
  switch (path) {
    case '/': return <HomePage />;
    case '/services': return <ServicesPage />;
    case '/gallery': return <GalleryPage />;
    case '/about': return <AboutPage />;
    case '/contact': return <ContactPage />;
  }
  const service = getService(path.slice(1));
  return service ? <ServicePage service={service} /> : <NotFoundPage />;
}

export default function App() {
  const { path } = useLocation();
  // `key` remounts the page on navigation so its state (form, filters) starts fresh.
  return <Layout><Page key={path} path={path} /></Layout>;
}
