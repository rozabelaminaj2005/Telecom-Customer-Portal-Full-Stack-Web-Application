import { Wifi } from "lucide-react";
import { useOutletContext } from "react-router-dom";

function DetailsCrad() {
  const currentCart = useOutletContext();
  const used = currentCart?.usage?.usedGB ?? 0;
  const remaining = currentCart?.usage?.remainingGB ?? 0;
  const total = used + remaining;
  const percent = total ? Math.round((used / total) * 100) : 0;
  return (
    <div className="flex flex-col min-h-96 p-7  rounded-2xl bg-white shadow-sm w-3/5 gap-4">
      <div className="flex items-center justify-center w-12 h-12 rounded-xl text-blue-500 bg-blue-100">
        <Wifi />
      </div>
      <div>
        <p className="text-3xl font-bold">{currentCart?.usage?.remainingGB} remaning</p>
        <p className="text-lg text-gray-500">of your 40 GB monthly allowance</p>
      </div>
      <div className="w-full rounded-full bg-gray-100 ">
        <div
          className="h-2 rounded-full bg-indigo-300 to-violet-500"
          style={{ width: `${Math.min(percent, 100)}%` }}
        />
      </div>
      <div className="flex flex-row items-end gap-2 h-48">
        <div className="w-15 h-24 rounded-t-md bg-blue-400"></div>
        <div className="w-15 h-32 rounded-t-md bg-blue-400"></div>
        <div className="w-15 h-16 rounded-t-md bg-blue-400"></div>
        <div className="w-15 h-24 rounded-t-md bg-blue-400"></div>
        <div className="w-15 h-24 rounded-t-md bg-blue-400"></div>
        <div className="w-15 h-32 rounded-t-md bg-blue-400"></div>
        <div className="w-15 h-10 rounded-t-md bg-blue-400"></div>
        <div className="w-15 h-16 rounded-t-md bg-blue-400"></div>
        <div className="w-15 h-23 rounded-t-md bg-blue-400"></div>
        <div className="w-15 h-30 rounded-t-md bg-blue-400"></div>
      </div>
      <div className="text-sm text-gray-500">
        <p>Data use over the last 12 days</p>
      </div>
    </div>
  );
}
export default DetailsCrad;
