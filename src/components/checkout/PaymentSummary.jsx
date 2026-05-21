const PaymentSummary = () => {
  return (
    <div className="bg-white rounded-card shadow-card p-4 mt-4">

      <div className="space-y-3 text-sm">

        <div className="flex justify-between">
          <span>Subtotal</span>
          <span>₹14,999.00</span>
        </div>

        <div className="flex justify-between">
          <span>Tax (18% GST)</span>
          <span>₹1,079.64</span>
        </div>

      </div>

      <div className="flex justify-between items-center mt-5 border-t pt-4">

        <span className="font-semibold text-lg">
          Total due today
        </span>

        <span className="text-3xl font-bold text-primary">
          16,078.64
        </span>

      </div>

      <button className="w-full bg-primary text-white py-3 rounded-md mt-6 font-medium">
        Proceed to Payment
      </button>

    </div>
  );
};

export default PaymentSummary;