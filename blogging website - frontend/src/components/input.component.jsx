const InputBox = ({ name, type = "text", id, value, placeholder, onChange, icon, disabled = false }) => {
  return (
    <div className="relative w-full">
      <input
        name={name}
        type={type}
        id={id}
        value={value}
        placeholder={placeholder}
        onChange={onChange}
        disabled={disabled}
        className="w-full bg-grey px-4 py-2 rounded-lg border border-transparent focus:border-purple/50 focus:bg-white transition-all placeholder-dark-grey/50 text-black"
      />
      {icon && <i className={`fi ${icon} absolute right-4 top-2.5 text-dark-grey`}></i>}
    </div>
  );
};

export default InputBox;
