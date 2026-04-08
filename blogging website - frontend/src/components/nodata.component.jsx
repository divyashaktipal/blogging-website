const NoData = ({ message = "No data available" }) => {
  return (
    <div className="flex items-center justify-center text-center py-16 md:py-32">
      <div>
        <i className="fi fi-rr-inbox text-6xl md:text-8xl text-dark-grey/30 mb-6"></i>
        <p className="text-dark-grey/60 text-xl md:text-2xl">{message}</p>
      </div>
    </div>
  );
};

export default NoData;
