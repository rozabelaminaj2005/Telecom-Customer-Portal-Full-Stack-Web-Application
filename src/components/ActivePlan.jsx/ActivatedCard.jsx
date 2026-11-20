import { Check } from "lucide-react";
import Button from "../ui/button";
import { useNavigate } from "react-router-dom";

function ActivedCard() {
  const navigate = useNavigate();
  return (
    <div className="flex flex-col w-2/5 p-7 rounded-xl bg-white shadow-sm gap-3 min-h-120">
      <div className="flex flex-col justify-center items-center text-center">
        <div className="flex items-center justify-center w-14 h-14 rounded-full bg-purple-200 text-purple-500">
          <Check />
        </div>
        <div className="mt-4">
          <p className="text-2xl font-black">Your plan is activated!</p>
          <p className="text-lg mt-2">
            Your new plan will start from your next billing cycle.
          </p>
          <p className="text-base">We've sent a confirmation to your email.</p>
        </div>
      </div>

      <div className="flex flex-col items-start ml-2 gap-4">
        <div className="flex flex-row gap-1 justify-center items-center">
          <div className="w-7 h-7 rounded-full bg-purple-100 flex items-center justify-center z-10">
            <Check className="w-3.5 h-3.5 text-purple-600" />
          </div>
          <p className="text-sm mt-1">Request received</p>
        </div>
        <div className="flex flex-row gap-1 justify-center items-center">
          <div className="w-7 h-7 rounded-full bg-purple-100 flex items-center justify-center z-10">
            <Check className="w-3.5 h-3.5 text-purple-600" />
          </div>
          <p className="text-sm mt-1">Plan activated</p>
        </div>
        <div className="flex flex-row gap-1 justify-center items-center">
          <div className=" text-purple-600 w-7 h-7 rounded-full bg-purple-100 flex flex-row items-center justify-center ">
            <p className="text-xs">3</p>
          </div>
          <p className="text-sm mt-1">Starts next billing cycle</p>
        </div>
      </div>

      <div className="mt-2 flex flex-col gap-4 ">
        <Button
          onClick={() => navigate("/manage")}
          text="Back to Plans"
          className="w-full py-3 rounded-xl font-medium text-base bg-white text-indigo-600 border border-indigo-200 hover:bg-indigo-50 cursor-pointer"
        />
        <Button
          onClick={() => navigate("/overview ")}
          text="Go to Overview"
          className="w-full py-3 rounded-xl font-medium text-base bg-white text-indigo-600 border border-indigo-200 hover:bg-indigo-50 cursor-pointer"
        />
      </div>
    </div>
  );
}
export default ActivedCard;
