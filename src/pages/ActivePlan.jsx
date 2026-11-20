import Welcome from "../components/ui/Welcome";
import ActivedCard from "../components/ActivePlan.jsx/ActivatedCard";
import GiftCard from "../components/ActivePlan.jsx/GiftCard";
function ActivePlan() {
  return (
    <div className="p-6 font-serif md:flex-row gap-6 w-full">
      <Welcome text="PLAN CONFIRMATION" child="Your plan is activated!" />
      <div className="flex flex-col lg:flex-row gap-5 mt-6 items-center justify-center">
        <ActivedCard />
        <GiftCard />
      </div>
    </div>
  );
}
export default ActivePlan;
