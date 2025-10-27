import NotFound from "@/components/Common/NotFound/NotFound";
import SideBar from "@/components/Layout/SideBar";
import React, { useEffect, useState } from "react";

const NotFoundPage = () => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 640); // < 640px là mobile (Tailwind 'sm')
    };
    handleResize(); // Init
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);
  return (
    <div>
      {isMobile && <SideBar />}
      <NotFound />
    </div>
  );
};

export default NotFoundPage;
