import { Routes, Route, Link } from 'react-router-dom';
import Layout from './components/layout/Layout';

import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Industries from './pages/Industries';
import WorkforceSolutions from './pages/WorkforceSolutions';
import Compliance from './pages/Compliance';
import Resources from './pages/Resources';
import Careers from './pages/Careers';
import Workers from './pages/Workers';
import Contact from './pages/Contact';
import RequestManpower from './pages/RequestManpower';
import PrivacyPolicy from './pages/PrivacyPolicy';
import Terms from './pages/Terms';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="services" element={<Services />} />
        <Route path="industries" element={<Industries />} />
        <Route path="workforce-solutions" element={<WorkforceSolutions />} />
        <Route path="compliance" element={<Compliance />} />
        <Route path="resources" element={<Resources />} />
        <Route path="careers" element={<Careers />} />
        <Route path="workers" element={<Workers />} />
        <Route path="contact" element={<Contact />} />
        <Route path="request-manpower" element={<RequestManpower />} />
        <Route path="privacy-policy" element={<PrivacyPolicy />} />
        <Route path="terms" element={<Terms />} />
        <Route path="*" element={
          <div className="flex flex-col items-center justify-center min-h-[60vh] px-4 text-center">
            <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center text-accent mb-6">
              <span className="text-2xl font-bold">404</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
              Looks like this page took a wrong turn.
            </h2>
            <p className="text-lg text-muted max-w-lg mb-8">
              The workforce you're looking for may be elsewhere. Let's get you back to operations.
            </p>
            <Link to="/" className="inline-flex items-center justify-center px-6 py-3 font-bold rounded-md bg-accent text-white hover:bg-orange-600 transition-colors shadow-md hover:shadow-lg">
              BACK TO HOME
            </Link>
          </div>
        } />
      </Route>
    </Routes>
  );
}

export default App;
