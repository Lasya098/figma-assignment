import BillingForm from "../components/checkout/BillingForm";
import OrderSummary from "../components/checkout/OrderSummary";
import WalletCard from "../components/checkout/WalletCard";
import CouponSection from "../components/checkout/CouponSection";
import PaymentSummary from "../components/checkout/PaymentSummary";

const CheckoutPage = () => {
  return (
    <div className="grid grid-cols-[2fr_1fr] gap-8 mt-8">

      <BillingForm />

      <div>
        <OrderSummary />
        <WalletCard />
        <CouponSection />
        <PaymentSummary />
      </div>

    </div>
  );
};

export default CheckoutPage;