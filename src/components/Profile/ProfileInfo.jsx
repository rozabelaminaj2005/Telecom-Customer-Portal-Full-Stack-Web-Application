import Input from "../ui/inputs";
import { useOutletContext } from "react-router-dom";
import Avatar from "../ui/Avatar";
import { useState, useEffect } from "react";

function ProfileInfo() {
  const currentCart = useOutletContext();

  return (
    <div className="flex flex-col min-h-96 p-7  rounded-2xl bg-white shadow-sm w-4/5 gap-6">
      <div className="flex flex-row items-center gap-2">
        <div className="">
          <Avatar person={currentCart} />
        </div>
        <div>
          <p className="text-sm">
            {currentCart?.name} {currentCart?.lastName}
          </p>
          <p className="text-sm text-gray-500">
            Customer since: {currentCart?.memberSince}
          </p>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-5 ">
        <div>
          <Input
            label="Full name"
            type="text"
            value={`${currentCart?.name} ${currentCart?.lastName}`}
          />
        </div>
        <div>
          <Input label="Email" type="emal" value={currentCart?.email} />
        </div>
        <div>
          <Input
            label="Phone number"
            type="text"
            value={currentCart?.phoneNumber}
          />
        </div>
        <div>
          <Input label="City" type="text" value={currentCart?.city} />
        </div>
      </div>
    </div>
  );
}
export default ProfileInfo;
