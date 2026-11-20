import { useOutletContext } from "react-router-dom";
import Badge from "../ui/Badge";
import { ShieldCheck } from "lucide-react";

function OrderCard() {
  const currentCart = useOutletContext();

  return (
    <div className=" flex flex-1 min-h-60 p-8 rounded-2xl bg-white shadow-sm  gap-4">
      <div className="flex flex-col w-full">
        <div>
          <p className="text-sm text-gray-500">ORDER SUMMARY</p>
        </div>

        <div className="flex flex-row justify-between items-center mt-2">
          <div className="flex flex-col">
            <div>
              <p className="text-sm">Premium plan</p>
            </div>
            <div className="flex flex-row gap-1 text-sm text-gray-500">
              <div>
                <p>
                  {currentCart?.name} {currentCart?.lastName}
                </p>
              </div>
              <div>
                <p> · {currentCart?.city}</p>
              </div>
            </div>
          </div>
          <div className="text-base font-black">
            {currentCart?.plan?.price} ALL
          </div>
        </div>
        <div className="flex flex-row justify-between items-center mt-2">
          <p className="text-gray-600">Taxes and fees</p>
          <p className="font-black">0.00 ALL</p>
        </div>

        <div className="border-b border-gray-200 mt-3"></div>

        <div className="flex flex-row justify-between items-center mt-1 text-base font-black">
          <div className="flex flex-col">
            <div className="flex flex-row">
              <div>
                <p>Total due</p>
              </div>
            </div>
          </div>
          <div>{currentCart?.plan?.price} ALL</div>
        </div>

        <div className="flex flex-row justify-between items-center mt-2 text-sm text-gray-500">
          <div className="flex flex-col">
            <div className="flex flex-row">
              <div>
                <p>Due date</p>
              </div>
            </div>
          </div>
          <div>{currentCart?.bill?.dueDate} ALL</div>
        </div>
        <div className="flex items-center justify-center mt-3">
          <Badge
            icon={<ShieldCheck fill="green" className="text-green-500" />}
            text="All services stay active after this payment."
            className="bg-green-700 text-green-500 p-2"
          />
        </div>
      </div>
    </div>
  );
}
export default OrderCard;
