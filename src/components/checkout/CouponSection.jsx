const CouponSection = () => {
  return (
    <div className="bg-white rounded-card shadow-card p-4 mt-4">

      <h4 className="font-medium mb-4">
        Apply Coupon
      </h4>

      <div className="flex gap-2 mb-4">

        <input
          type="text"
          placeholder="Enter coupon code"
          className="flex-1 border rounded-md px-3 py-2 text-sm"
        />

        <button className="bg-primary text-white px-4 rounded-md">
          Apply
        </button>

      </div>

      <div className="space-y-3">

        <div className="border rounded-md p-3 flex justify-between items-center">

          <div>
            <p className="font-semibold">
              WELCOME20
            </p>

            <p className="text-xs text-gray-500">
              20% off on your first month
            </p>
          </div>

          <input type="radio" />

        </div>

        <div className="border rounded-md p-3 flex justify-between items-center">

          <div>
            <p className="font-semibold">
              ANNUAL50
            </p>

            <p className="text-xs text-gray-500">
              50% off annual plans
            </p>
          </div>

          <input type="radio" />

        </div>

      </div>
    </div>
  );
};

export default CouponSection;