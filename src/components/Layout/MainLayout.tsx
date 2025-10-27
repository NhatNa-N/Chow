// components
import { Outlet } from "react-router-dom";
import SideBar from "./SideBar";
import { useEffect, useState } from "react";

const MainLayout = () => {
  const [isMobile, setIsMobile] = useState(false);

  // Detect mobile screen
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768); // breakpoint tuỳ bạn, ở đây là dưới 768px là mobile
    };

    handleResize(); // run once on mount
    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);
  return (
    <div className="relative xl:w-screen h-screen xl:flex ">
      {!isMobile && <SideBar />}
      <div className="xl:ml-0 flex-1 xl:h-auto overflow-x-hidden overflow-y-auto h-screen text-primary-black">
        <div className="bg-white xl:px-8 px-4 pb-4 rounded-md h-full w-full overflow-y-auto">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default MainLayout;
