// components/SlidePanel.tsx
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Tabs } from "antd";
import { CloseOutlined } from "@ant-design/icons";

type SlidePanelProps = {
  collapsed: boolean;
  setCollapsed: (val: boolean) => void;
  items: any[];
  onTabChange: (key: string) => void;
  activeKey: string;
};

const SlidePanel = ({
  collapsed,
  setCollapsed,
  items,
  activeKey,
}: SlidePanelProps) => {
  if (typeof window === "undefined") return null; // SSR guard

  return createPortal(
    <AnimatePresence>
      {!collapsed && (
        <motion.div
          key="expanded"
          initial={{ x: "100%", opacity: 0 }}
          animate={{ x: "0%", opacity: 1 }}
          exit={{ x: "100%", opacity: 0 }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
          className="fixed top-0 right-0 z-[1000] border border-gray-300 px-2 bg-white overflow-hidden xl:h-full h-screen w-[95%] xl:w-[28%] shadow-lg">
          <button
            className="absolute top-2 left-2 z-10 bg-white shadow-md rounded-full p-2 text-xs hover"
            onClick={() => setCollapsed(true)}>
            <CloseOutlined />
          </button>

          <Tabs
            items={items}
            activeKey={activeKey}
            size="small"
            className="tab-style"
            style={{ marginTop: "40px" }}
          />
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
};

export default SlidePanel;
