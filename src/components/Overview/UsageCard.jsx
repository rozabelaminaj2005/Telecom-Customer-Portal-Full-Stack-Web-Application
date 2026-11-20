import { BarChart3 } from "lucide-react";
import { useOutletContext } from "react-router-dom";
import { Link } from "react-router-dom";

function UsageCard() {
  const currentCart = useOutletContext();
  const used = currentCart?.usage?.usedGB ?? 0;
  const remaining = currentCart?.usage?.remainingGB ?? 0;
  const total = used + remaining;
  const percent = total ? Math.round((used / total) * 100) : 0;

  return (
    <div className="flex flex-col flex-1 p-6 rounded-xl bg-white shadow-sm gap-3 ">
      <div className="flex flex-row items-center justify-between ">
        <div className="flex flex-row items-center gap-2">
          <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-emerald-50">
            <BarChart3 className="text-emerald-500" />
          </div>
          <div className="flex flex-col">
            <p className="text-sm font-bold">Data usage</p>
            <p className="text-xs text-gray-500">Renews in 12 days</p>
          </div>
        </div>
        <div>
          <Link to="/usage">
            <p className="text-indigo-600 font-bold text-sm cursor-pointer">
              View details →
            </p>
          </Link>
        </div>
      </div>

      <div className="flex flex-row gap-2 mt-4">
        <p className="text-4xl font-bold">{currentCart?.usage?.usedGB}</p>
        <div className="text-sm text-gray-500">
          <p>GB used</p>
          <p>of 40 GB</p>
        </div>
      </div>

      <div className="w-full h-2 mt-2 rounded-full bg-gray-100 ">
        <div
          className="h-2 rounded-full bg-indigo-300 to-violet-500"
          style={{ width: `${Math.min(percent, 100)}%` }}
        />
      </div>
      <div className="flex flex-row-reverse text-xs">
        <p className="font-semibold text-indigo-600">
          {currentCart?.usage?.remainingGB} GB left
        </p>
      </div>
      <div className="flex flex-row justify-between items-center mt-4 ">
        <div>
          <p className="text-indigo-600 font-bold text-sm">Calls</p>
          <p className="text-xs text-gray-500">Unlimited</p>
        </div>
        <div>
          <p className="text-indigo-600 font-bold text-sm">Messages</p>
          <p className="text-xs text-gray-500">Unlimited</p>
        </div>
        <div>
          <p className="text-indigo-600 font-bold text-sm">Roaming</p>
          <p className="text-xs text-gray-500">2.1 GB left</p>
        </div>
      </div>
    </div>
  );
}
export default UsageCard;
