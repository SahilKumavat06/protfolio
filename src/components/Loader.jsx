import './Loader.css';

function Loader() {
  return (
    <div className="loader" role="status" aria-label="Loading portfolio">
      <span className="loader-mark">SK</span>
      <span className="loader-bar">
        <span className="loader-bar-fill" />
      </span>
    </div>
  );
}

export default Loader;
