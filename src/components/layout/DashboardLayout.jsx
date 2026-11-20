import Sidebar from "../../components/Sidebar";
import Header from "../../components/Header";
import { Outlet } from "react-router-dom";
import { useState, useEffect } from "react";

function DashboardLayout() {
  const [cart, setCart] = useState(null);
  useEffect(() => {
    const savedCart = JSON.parse(localStorage.getItem("currentCart") || "[]");
    setCart(savedCart);
  }, []);

  return (
    <div className="flex h-screen">
      <Sidebar />
      <div className="flex flex-col flex-1 overflow-hidden">
        <Header currentCart={cart} />
        <div className="flex-1 p-6 bg-gray-100 overflow-y-auto">
          <Outlet context={ cart } />
        </div>
      </div>
    </div>
  );
}
export default DashboardLayout;
