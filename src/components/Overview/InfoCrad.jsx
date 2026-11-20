import { useOutletContext } from "react-router-dom";
import Avatar from "../ui/Avatar";
import button from "../ui/button";
import { useNavigate } from "react-router-dom";

function InfoCrad() {
  const currentCart = useOutletContext();
  const navigate = useNavigate();
  return (
    <div className=" flex flex-col justify-between p-8 rounded-2xl bg-white shadow-sm ">
      <div className="flex flex-row justify-between ">
        <div className="flex flex-row items-center gap-5 ">
          <div>
            <Avatar person={currentCart} />
          </div>
          <div className="text-xs">
            <p className="text-gray-500">Primary number</p>
            <p>{currentCart?.phoneNumber}</p>
          </div>
          <div className="text-xs">
            <p className="text-gray-500">Costumer ID</p>
            <p>{currentCart?.id}</p>
          </div>
        </div>
        <div>
          <button
            onClick={() => navigate("/Profile")}
            className="text-sm bg-white text-indigo-600 border border-indigo-200 hover:bg-indigo-50 rounded-lg p-2 m-2 cursor-pointer">
            Manage account
          </button>
        </div>
      </div>
    </div>
  );
}

export default InfoCrad;
