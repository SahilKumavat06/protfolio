import { FiArrowUp } from 'react-icons/fi';
import { useScrollPosition } from '../hooks/useScrollPosition.js';
import './ScrollToTopButton.css';

function ScrollToTopButton() {
  const visible = useScrollPosition(480);

  const handleClick = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <button
      type="button"
      className={`scroll-top ${visible ? 'scroll-top-visible' : ''}`}
      onClick={handleClick}
      aria-label="Scroll back to top"
    >
      <FiArrowUp size={18} />
    </button>
  );
}

export default ScrollToTopButton;
