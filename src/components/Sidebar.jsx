import { Home, BarChart3, FileText, User, Smartphone } from "lucide-react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import Button from "./ui/button";

function Sidebar() {
  const navigate = useNavigate();

  const handleClickLogOut = () => {
    localStorage.clear();
    navigate("/");
    console.log("======", localStorage.getItem("currentCart"));
  };

  return (
    <div className="w-60 h-screen shrink-0 bg-white border-r border-gray-200 p-4 flex flex-col gap-8 font-serif hidden md:flex md:flex-col md:w-64">
      <div className="font-bold">
        <p className="text-2xl inline-block bg-linear-to-r from-indigo-950 via-indigo-50 to-amber-300 bg-clip-text text-transparent mb-4">
          ONE.
        </p>
      </div>

      <div className="flex flex-col gap-3">
        <NavLink to="/overview" className="w-full">
          {({ isActive }) => (
            <button
              className={`flex items-center gap-3 w-full px-3 py-2 rounded-lg border transition-colors cursor-pointer ${
                isActive
                  ? "bg-indigo-50 text-indigo-600 border-indigo-200 font-medium"
                  : "bg-white text-gray-600 border-gray-200 hover:bg-indigo-50 hover:text-indigo-600 hover:border-indigo-200" // Default style
              }`}>
              <Home className="w-5 h-5" />
              <span>Overview</span>
            </button>
          )}
        </NavLink>

        <NavLink to="/usage" className="w-full">
          {({ isActive }) => (
            <button
              className={`flex items-center gap-3 w-full px-3 py-2 rounded-lg border transition-colors cursor-pointer ${
                isActive
                  ? "bg-indigo-50 text-indigo-600 border-indigo-200 font-medium"
                  : "bg-white text-gray-600 hover:bg-indigo-50 hover:text-indigo-600 border border-gray-200 hover:border-indigo-200"
              }`}>
              <BarChart3 className="w-5 h-5" />
              <span>Usage</span>
            </button>
          )}
        </NavLink>

        <NavLink to="/bills">
          {({ isActive }) => (
            <button
              className={`flex items-center gap-3 w-full px-3 py-2 rounded-lg border transition-colors cursor-pointer ${
                isActive
                  ? "bg-indigo-50 text-indigo-600 border-indigo-200 font-medium"
                  : "text-gray-600 hover:bg-indigo-50 hover:text-indigo-600  border-gray-200 hover:border-indigo-200"
              }`}>
              <FileText className="w-5 h-5" />
              <span>Bill & payments</span>
            </button>
          )}
        </NavLink>

        <NavLink to="/profile">
          {({ isActive }) => (
            <button
              className={`flex items-center gap-3 w-full px-3 py-2 rounded-lg border transition-colors cursor-pointer ${
                isActive
                  ? "bg-indigo-50 text-indigo-600 border-indigo-200 font-medium"
                  : "text-gray-600 hover:bg-indigo-50 hover:text-indigo-600  border-gray-200 hover:border-indigo-200"
              }`}>
              <User className="w-5 h-5" />
              <span>Profile</span>
            </button>
          )}
        </NavLink>
      </div>

      <div className="flex flex-col mt-auto gap-4">
        <div className="flex flex-col  bg-indigo-50 rounded-2xl p-4 gap-1 ">
          <Smartphone className="w-4 h-4 text-indigo-600" />
          <p className="text-sm text-gray-900 font-bold">Need a hand?</p>
          <p className="text-sm text-gray-500">
            Our support team is here 24/7.
          </p>
          <Link
            to="get-help"
            className="text-sm text-indigo-600 cursor-pointer">
            Get help →
          </Link>
        </div>

        <div className="w-full max-w-sm min-w-50 ">
          <Button
            text="Sign out"
            onClick={handleClickLogOut}
            className="text-sm bg-white text-indigo-600 border border-indigo-200 hover:bg-indigo-50 cursor-pointer"
          />
        </div>
      </div>
    </div>
  );
}
export default Sidebar;
