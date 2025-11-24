function Button({ children, onClick, color = "bg-blue-500", type = "button" }) {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`${color} text-white font-bold rounded-lg w-60 py-3 mt-2 hover:bg-blue-600 transition`}
    >
      {children}
    </button>
  );
}
export default Button;