import Button from "../ui/button";
import { Check } from "lucide-react";
import { useNavigate } from "react-router-dom";

function PricingCard({
  text,
  text1,
  text2,
  text3,
  text4,
  text5,
  isActive,
  onSelect,
}) {
  const navigate = useNavigate();

  return (
    <div
      onClick={onSelect}
      className={
        isActive
          ? "bg-slate-100  text-white w-1/3 border border-slate-100 rounded-2xl p-10 -mt-6 py-12"
          : "bg-purple-100 w-1/3 border border-purple-200 rounded-2xl p-10 hover:bg-purple-200 hover:-translate-y-6 transition-transform duration-3"
      }>
      <div className="flex flex-row items-center gap-1">
        <p className="text-5xl text-fuchsia-900">${text}</p>
        <div className="text-sm text-fuchsia-900">
          <p>/month</p>
        </div>
      </div>
      <div className="mt-5">
        <p className="text-3xl text-violet-800">{text1}</p>
        <p className="text-l text-violet-800">{text2}</p>
      </div>
      <div className="mt-5 text-xl">
        <div className="flex flex-row items-center  gap-1">
          <div className="flex items-center justify-center w-5 h-5 text-white  rounded-2xl bg-violet-300">
            <Check size={15} />
          </div>
          <p className="text-gray-500">{text3}</p>
        </div>
        <div className="flex flex-row items-center gap-1 mt-2">
          <div className="flex items-center justify-center w-5 h-5 text-white  rounded-2xl bg-violet-300">
            <Check size={15} />
          </div>
          <p className="text-gray-500">{text4}</p>
        </div>
        <div className="flex flex-row items-center gap-1 mt-2">
          <div className="flex items-center justify-center w-5 h-5 text-white  rounded-2xl bg-violet-300">
            <Check size={15} />
          </div>
          <p className="text-gray-500">{text5}</p>
        </div>
      </div>
      <Button
        onClick={() => navigate("/active-plan")}
        text="Active plan"
        className="border border-purple-500 bg-purple-400 mt-10 text-white cursor-pointer"
      />
    </div>
  );
}
export default PricingCard;
