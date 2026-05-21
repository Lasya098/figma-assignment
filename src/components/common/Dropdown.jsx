const Dropdown = ({ label }) => {
  return (
    <div className="flex flex-col gap-2">

      <label className="text-sm font-medium text-gray-700">
        {label}
      </label>

      <select className="border border-gray-200 rounded-md px-3 py-2 text-sm bg-white outline-none focus:border-blue-500">
        <option>Select {label}</option>
      </select>

    </div>
  );
};

export default Dropdown;