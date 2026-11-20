import Badge from "../ui/Badge";
import { Smartphone } from "lucide-react";
import { useOutletContext } from "react-router-dom";
import { Link, useNavigate } from "react-router-dom";

function PlanCard() {
  const currentCart = useOutletContext();
  const navigate = useNavigate();
  return (
    <div className="flex flex-col p-6 sm:p-8 rounded-2xl bg-indigo-500 text-white shadow-sm w-full lg:max-w-sm ">
      <div className="flex flex-row items-center justify-between mb-6">
        <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-white/15">
          <Smartphone />
        </div>
        <Badge text="Active plan" className="bg-emerald-400 px-8" />
      </div>
      <div className="flex flex-col">
        <p className="text-sm">Mobile plan</p>
        <p className="text-2xl sm:text-3xl">One Unlimited</p>
      </div>
      <div className="flex flex-row items-end gap-2 mt-4">
        <p className="text-4xl sm:text-5xl">{currentCart?.plan?.price}</p>
        <div className="flex flex-col text-[10px] mb-1">
          <p>All</p>
          <p>/month</p>
        </div>
      </div>
      <div className="flex flex-row gap-2 text-xs mt-2">
        <p>✓ Unlimited calls</p>
        <p>✓ Unlimited SMS</p>
        <p>✓ 40 GB data</p>
      </div>
      <Link to="/manage" className="mt-2">
        Manage plan →
      </Link>
    </div>
  );
}
export default PlanCard;
