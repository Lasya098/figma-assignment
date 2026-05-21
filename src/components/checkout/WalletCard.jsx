const WalletCard = () => {
  return (
    <div className="bg-white rounded-card shadow-card p-4 mt-4 flex justify-between items-center">

      <div>
        <p className="text-sm font-medium">
          Wallet Balance
        </p>

        <p className="text-xs text-gray-500">
          ₹500.00 available
        </p>
      </div>

      <button className="border border-blue-500 text-blue-500 px-4 py-1 rounded-md text-sm">
        Apply
      </button>

    </div>
  );
};

export default WalletCard;