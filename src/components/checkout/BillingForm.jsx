import InputField from "../common/InputField";
import Dropdown from "../common/Dropdown";
import Button from "../common/Button";

const BillingForm = () => {
  return (
    <div className="bg-white rounded-card shadow-card p-8">

      <h2 className="text-2xl font-semibold mb-8">
        Review your details
      </h2>

      <div className="grid grid-cols-2 gap-6">

        <InputField
          label="Company Name"
          placeholder="abhiyaan"
        />

        <InputField
          label="Email"
          placeholder="abc@gmail.com"
        />

        <InputField
          label="GST Number (Optional)"
          placeholder="GST Number"
        />

        <InputField
          label="PAN Number (Optional)"
          placeholder="PAN Number"
        />

        <InputField
          label="Premise/House no."
          placeholder="Premise/House no."
        />

        <InputField
          label="Street"
          placeholder="Street"
        />

        <Dropdown label="State" />

        <Dropdown label="City" />

        <InputField
          label="Country"
          placeholder="India"
        />

        <InputField
          label="Pin Code"
          placeholder="Pincode"
        />

      </div>

      <div className="flex justify-end gap-4 mt-10 border-t pt-6">

        <Button className="border border-gray-300 bg-white text-gray-700">
          Cancel
        </Button>

        <Button className="bg-primary text-white">
          Save Details
        </Button>

      </div>
    </div>
  );
};

export default BillingForm;