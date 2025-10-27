import AICanvas from "@/components/AICanvas";
import Header from "@/components/Common/Header/Header";
import { useEffect, useState } from "react";

const AICanvasPage = () => {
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
    <div className="relative w-full overflow-hidden">
      {isMobile ? (
        <Header left="AI Canvas" />
      ) : (
        <div className="heading p-3 w-fit fixed">AI Canvas</div>
      )}
      <AICanvas />
    </div>
  );
};

export default AICanvasPage;
