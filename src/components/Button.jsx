function Button({ children, onClick }) {
  return (
    <button
      onClick={onClick}
      className="rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-indigo-700"
    >
      {children}
    </button>
  );
}

export default Button;