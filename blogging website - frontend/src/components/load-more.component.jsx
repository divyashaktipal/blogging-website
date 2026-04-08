const LoadMore = ({ onClick }) => {
  return (
    <button
      onClick={onClick}
      className="mx-auto block py-3 px-8 bg-black text-white rounded-lg hover:bg-opacity-80 transition-all text-base font-medium"
    >
      Load More
    </button>
  );
};

export default LoadMore;
