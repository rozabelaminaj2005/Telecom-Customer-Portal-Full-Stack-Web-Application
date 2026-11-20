function Button({ text, className, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`w-full py-2 rounded-lg font-medium ${className}`}>
      {text}
    </button>
  );
}

export default Button;
