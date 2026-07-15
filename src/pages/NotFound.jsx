import { Link } from 'react-router-dom';
import { FiArrowLeft } from 'react-icons/fi';
import './NotFound.css';

function NotFound() {
  return (
    <section className="not-found">
      <div className="container not-found-inner">
        <span className="not-found-code">404</span>
        <h1 className="not-found-title">Page not found</h1>
        <p className="not-found-text">The page you&apos;re looking for doesn&apos;t exist or has been moved.</p>
        <Link to="/" className="btn btn-primary">
          <FiArrowLeft size={17} /> Back to home
        </Link>
      </div>
    </section>
  );
}

export default NotFound;
