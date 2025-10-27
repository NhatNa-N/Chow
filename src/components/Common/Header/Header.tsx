import AICanvas from "@/components/AICanvas";
import ChowAICanvas from "@/components/AICanvas/components/ChowAICanvas";
import SideBar from "@/components/Layout/SideBar";
import React, { useEffect, useState } from "react";

interface HeaderProps {
  left: string;
}

const Header: React.FC<HeaderProps> = ({ left }) => {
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
    <div className="w-full">
      <div>
        {isMobile ? (
          <div className="h-[56px]">
            <div className="heading fixed z-999 bg-white py-3 left-0 right-0 w-full">
              <SideBar />
              <div className="text-center">{left}</div>
            </div>
          </div>
        ) : (
          <div className="h-[60px] w-full ">
            <div className="heading fixed z-999 bg-white py-3 w-full">
              <div>{left}</div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Header;
