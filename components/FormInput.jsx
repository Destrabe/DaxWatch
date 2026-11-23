export default function FormInput({
  label,
  icon,
  type = "text",
  value,
  onChange,
  placeholder,
  required = true,
}) {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-300 mb-1.5">
        {label}
      </label>
      <div className="relative">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <svg className="h-5 w-5 text-gray-500 shrink-0">
            <use href={`/sprite.svg#${icon}`} />
          </svg>
        </div>
        <input
          type={type}
          required={required}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className="w-full pl-10 pr-4 py-2.5 bg-[#2b2b2b] border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-[#61c4a5] focus:ring-1 focus:ring-[#61c4a5] transition-colors"
        />
      </div>
    </div>
  );
}
