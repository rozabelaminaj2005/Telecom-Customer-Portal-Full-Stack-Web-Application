import { useOutletContext } from "react-router-dom";
import { CreditCard } from "lucide-react";
import Badge from "../ui/Badge";
import button from "../ui/button";
import { useNavigate } from "react-router-dom";

function BillCard() {
  const currentCart = useOutletContext();
  const navigate = useNavigate();
  return (
    <div className="flex flex-col justify-between min-h-50 p-7  sm:p-8 rounded-2xl bg-white  shadow-sm w-3/5">
      <div className="flex flex-row items-center justify-between">
        <div className="flex flex-row gap-2">
          <div className="flex items-center justify-center w-12 h-12 rounded-xl text-purple-500 bg-purple-100">
            <CreditCard />
          </div>
          <div className="flex flex-col ">
            <p className="text-sm">Next bill</p>
            <p className="text-sm text-gray-500">
              Due {currentCart?.bill?.dueDate}
            </p>
          </div>
        </div>
        <div>
          <Badge
            text="UPCOMING"
            className="bg-purple-200 px-7 text-purple-500"
          />
        </div>
      </div>
      <div>
        <div className="flex flex-row items-center justify-between">
          <div className="flex flex-col">
            <p className="text-2xl font-bold">
              {currentCart?.bill?.amount} ALL
            </p>
            <p className="text-xs text-gray-500">Automatic payment is on</p>
          </div>
          <div>
            <button
              onClick={() => navigate("/Bills")}
              className="text-sm bg-white text-indigo-600 border border-indigo-200 hover:bg-indigo-50 rounded-lg p-2 m-2 cursor-pointer">
              View bills
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
export default BillCard;
