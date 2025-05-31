const Preloader = () => {
  return (
    <div className="d-flex justify-content-right align-items-center vh-10 bg-ligh">
      <div className="spinner-border text-primary" role="status">
        <span className="visually-hidden">Loading...</span>
      </div>
    </div>
  );
};

export default Preloader;
