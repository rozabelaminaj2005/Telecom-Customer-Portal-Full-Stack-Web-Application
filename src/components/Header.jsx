import Avatar from "../components/ui/Avatar";
import { Bell } from "lucide-react";
import { useState } from "react";

function Header({ currentCart }) {
  const [isHover, setIsHover] = useState(false);

  return (
    <div className="flex flex-row justify-end p-7 h-20 bg-white border-b border-gray-200 font-serif">
      <div className="flex flex-row gap-5 items-center">
        <div>
          <div
            onMouseEnter={() => setIsHover(true)}
            onMouseLeave={() => setIsHover(false)}
            className="relative flex items-center justify-center w-9 h-9 rounded-xl text-gray-500 bg-white border border-gray-300 hover:bg-gray-200 cursor-pointer">
            <Bell />

            {isHover && (
              <div className="absolute top-full right-0 mt-2 w-64 p-3 bg-white border border-gray-200 text-gray-800 rounded-xl shadow-lg ">
                <p className="text-sm font-semibold text-gray-900">
                  Notifications
                </p>
                <p className="text-xs text-gray-500 mt-1">
                  You have no new notifications right now.
                </p>
              </div>
            )}
          </div>
        </div>

        <Avatar person={currentCart} />
        <div className="flex flex-col ">
          <p className="text-s">
            {currentCart?.name} {currentCart?.lastName}
          </p>
          <p className="text-xs text-gray-500">Premium Costumer</p>
        </div>
      </div>
    </div>
  );
}
export default Header;
