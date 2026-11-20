import Welcome from "../components/ui/Welcome";
import PricingCard from "../components/ManagePlan/PricingCard";
import { useState } from "react";

function ManagePlan() {
  const [activePlan, setActivePlan] = useState("");

  return (
    <div className="p-6 font-serif md:flex-row gap-6 w-full">
      <Welcome
        text="Plans and pricing."
        child="Manage your plan - switch anytime, changes apply from your next billing cycle."
      />
      <div className="flex flex-1 p-8 gap-5 mt-6 rounded-xl bg-white shadow-sm min-h-120 overflow-auto ">
        <PricingCard
          id="basic"
          isActive={activePlan === "basic"}
          onSelect={() => setActivePlan("basic")}
          text="9.99"
          text1="Basic"
          text2="Simple plan for light use."
          text3="100 min calls"
          text4="100 SMS"
          text5="10 GB data"
        />
        <PricingCard
          id="unlimited"
          isActive={activePlan === "unlimited"}
          onSelect={() => setActivePlan("unlimited")}
          text="14.99 "
          text1="One Unlimited"
          text2="Everything unlimited, made simple."
          text3="Unlimited calls"
          text4="Unlimited SMS"
          text5="40 GB data"
        />
        <PricingCard
          id="premium"
          isActive={activePlan === "premium"}
          onSelect={() => setActivePlan("premium")}
          text="29.99"
          text1="Premium"
          text2="For heavy users and families."
          text3="Unlimited calls and SMS"
          text4="100 GB data"
          text5="5 GB roaming included"
        />
      </div>
    </div>
  );
}
export default ManagePlan;
