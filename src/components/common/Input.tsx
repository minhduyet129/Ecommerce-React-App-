interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export function Input({
  label,
  error,
  className = "",
  id,
  ...props
}: InputProps) {
  const inputId = id || props.name;

  return (
    <div className="w-full space-y-2">
      {label && (
        <label
          htmlFor={inputId}
          className="block text-xs font-black uppercase tracking-widest text-slate-900 ml-1"
        >
          {label}
        </label>
      )}
      <input
        id={inputId}
        className={`w-full px-5 py-4 bg-white border-2 rounded-2xl transition-all duration-200 outline-none
        ${error 
          ? "border-red-100 bg-red-50 text-red-900 focus:border-red-500" 
          : "border-slate-100 text-slate-900 focus:border-primary-600 focus:bg-white"
        }
        ${className}`}
        {...props}
      />
      {error && <p className="text-xs font-bold text-red-500 ml-1 animate-fade-in">{error}</p>}
    </div>
  );
}
