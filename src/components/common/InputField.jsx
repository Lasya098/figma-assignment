const InputField = ({ label, placeholder, type = "text" }) => {
  return (
    <div className="flex flex-col gap-2">

      <label className="text-sm font-medium text-gray-700">
        {label}
      </label>

      <input
        type={type}
        placeholder={placeholder}
        className="border border-gray-200 rounded-md px-3 py-2 text-sm outline-none focus:border-blue-500"
      />

    </div>
  );
};

export default InputField;