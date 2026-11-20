import Welcome from "../../components/ui/Welcome";
import BalanceCard from "../../components/Bills/BalanceCard";
import PaymentsCard from "../../components/Bills/PaymentsCard";

function Bills() {
  return (
    <div className="p-6 font-serif md:flex-row gap-6">
      <div>
        <Welcome
          text="Bills & payments."
          child="Review your balance and recent transactions."
        />
      </div>
      <div className="flex flex-col lg:flex-row gap-5 mt-6">
        <BalanceCard />
        <PaymentsCard />
      </div>
    </div>
  );
}

export default Bills;
