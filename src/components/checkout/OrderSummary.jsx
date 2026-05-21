import Button from "../common/Button";

const OrderSummary = () => {
  return (
    <div className="bg-white rounded-card shadow-card p-6">

      <h3 className="text-xl font-semibold mb-6">
        Order Summary
      </h3>

      <div className="border rounded-xl p-5 flex justify-between items-center">

        <div>
          <h2 className="text-3xl font-bold">
            ₹4,999
          </h2>

          <p className="text-sm text-gray-500">
            /month
          </p>

          <p className="text-xs text-gray-400 mt-1">
            Includes 5,000 credits/mo.
          </p>
        </div>

        <div className="text-right">

          <p className="text-xs text-blue-600 font-semibold uppercase">
            Selected Plan
          </p>

          <h4 className="font-bold text-lg">
            Startup
          </h4>

        </div>
      </div>

      <Button className="w-full mt-5 border border-blue-500 text-blue-500 bg-white">
        Upgrade to Growth Plan
      </Button>

    </div>
  );
};

export default OrderSummary;