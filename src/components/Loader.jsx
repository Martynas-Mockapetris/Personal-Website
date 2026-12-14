const Loader = ({isLoading}) => {
  return (
    <div className={`fixed inset-0 bg-white dark:bg-gray-900 z-50 grid place-items-center ${isLoading ? 'opacity-60' : 'opacity-0 pointer-events-none'}`}>
      <img src="images/loader.gif" alt="Loading..." className="w-40" />

    </div>
  );
};

export default Loader;
