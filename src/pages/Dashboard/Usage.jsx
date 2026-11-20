import Welcome from "../../components/ui/Welcome";
import DetailsCrad from "../../components/Usage/DetailsCrad";
import UsageBreakdownCard from "../../components/Usage/UsageBreakdownCard";

function Usage() {
  return (
    <div className=" p-6 font-serif md:flex-row gap-6">
      <div>
        <Welcome
          text="Your usage"
          child="Track your data, calls, and messages at a glance."
        />
      </div>
      <div className="flex flex-col lg:flex-row gap-5 mt-6">
        <DetailsCrad />
        <UsageBreakdownCard />
      </div>
    </div>
  );
}
export default Usage;
