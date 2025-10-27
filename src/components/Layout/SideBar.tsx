import { useEffect, useRef, useState } from "react";
import type { MenuProps } from "antd";
import { Menu, Select } from "antd";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import { logo } from "@/assets/SideBar";
import { useLanguage } from "@/contexts/LanguagesContext";
import { vi, en } from "@/assets/SideBar";
import icon1 from "@/assets/SideBar/ai-content.svg";
import icon2 from "@/assets/SideBar/social-media.svg";
import icon3 from "@/assets/SideBar/traffic-grow.svg";
import icon4 from "@/assets/SideBar/ai-canva.svg";
import icon5 from "@/assets/SideBar/setting.svg";
import icon6 from "@/assets/SideBar/profile.svg";
import { PanelRightClose } from "lucide-react";

const SideBar = () => {
  const { Option } = Select;

  const { t } = useTranslation();

  const [isCollapsedSidebar, setIsCollapsedSidebar] = useState(false);
  const [isMobile, setIsMobile] = useState(true);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const sidebarRef = useRef<HTMLDivElement>(null);
  const [selectedKey, setSelectedKey] = useState<string>("");
  const { selectedLanguage, changeLanguage } = useLanguage();
  const [showOpenButton, setShowOpenButton] = useState(true);
  const [showSelectLabel, setShowSelectLabel] = useState(false);

  type MenuItem = Required<MenuProps>["items"][number];

  const items: MenuItem[] = [
    {
      key: "item1",
      icon: (
        <div className="flex gap-1.5 w-6">
          <img src={icon1} />
        </div>
      ),
      label: <Link to="/ai_content_creation">{t("ai.content")}</Link>,
    },
    {
      key: "item2",
      icon: (
        <div className="flex gap-1.5 w-6 ">
          <img src={icon2} />
        </div>
      ),
      label: t("social.media"),
      children: [
        {
          key: "item2-1",
          label: (
            <Link to="/social-media/social-media-manager">
              {t("media.management")}
            </Link>
          ),
        },
        {
          key: "item2-2",
          label: (
            <Link to="/social-media/social-post-scheduler">
              {t("post.schedule")}
            </Link>
          ),
        },
      ],
    },
    {
      key: "item3",
      icon: (
        <div className="flex gap-1.5 w-6">
          <img src={icon3} />
        </div>
      ),
      label: <Link to="/affiliate_management">{t("traffic.grow.center")}</Link>,
    },
    {
      key: "item4",
      icon: (
        <div className="flex gap-1.5 w-6">
          <img src={icon4} />
        </div>
      ),
      label: <Link to="/ai-canvas">{t("AI Canvas")}</Link>,
    },
    {
      key: "item5",
      icon: (
        <div className="flex gap-1.5 w-6">
          <img src={icon5} />
        </div>
      ),
      label: <Link to="/setting">{t("setting")}</Link>,
    },
    // {
    //   key: "item6",
    //   icon: (
    //     <div className="flex gap-1.5 w-6">
    //       <img src={icon6} />
    //     </div>
    //   ),
    //   label: <Link to="/profile">{t("profile")}</Link>,
    // },
  ];

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        isMobile &&
        isMobileOpen &&
        sidebarRef.current &&
        !sidebarRef.current.contains(e.target as Node)
      ) {
        setIsMobileOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isMobile, isMobileOpen]);

  useEffect(() => {
    if (isMobile) {
      if (!isMobileOpen) {
        // Đợi 900ms sau khi đóng sidebar để hiện lại icon mở
        const timeout = setTimeout(() => setShowOpenButton(true), 900);
        return () => clearTimeout(timeout);
      } else {
        setShowOpenButton(false);
      }
    }
  }, [isMobileOpen, isMobile]);

  useEffect(() => {
    if (isCollapsedSidebar) {
      const timeout = setTimeout(() => {
        setShowSelectLabel(false);
      }, 200);
      return () => clearTimeout(timeout);
    } else {
      const timeout = setTimeout(() => {
        setShowSelectLabel(true);
      }, 300);
      return () => clearTimeout(timeout);
    }
  }, [isCollapsedSidebar]);

  return (
    <>
      {/* Button nhỏ ở mobile khi sidebar đang đóng */}
      {isMobile && showOpenButton && (
        <button
          className="absolute top-4 left-4 z-100"
          onClick={() => setIsMobileOpen(true)}>
          <PanelRightClose className="rotate-180" />
        </button>
      )}

      {/* Sidebar */}
      <div
        ref={sidebarRef}
        className={`
          fixed top-0 -left-1 h-full bg-custom-sidebar shadow-2xl
          transition-all duration-900 ease-in-out
          ${
            isMobile
              ? isMobileOpen
                ? "translate-x-0"
                : "-translate-x-full"
              : "relative translate-x-0"
          }
          ${isCollapsedSidebar && !isMobile ? "w-[90px]" : "w-[230px]"}
          flex flex-col items-center px-2
        `}>
        {/* Nút thu gọn/mở rộng chỉ hiển thị ở desktop hoặc khi sidebar đang mở (mobile) */}
        <span className="size-6 text-white mt-3 text-end w-full flex justify-end">
          <div className="hover:bg-white/40 hover:rounded-sm w-fit">
            <PanelRightClose
              className={`text-xl hover:cursor-pointer transition-transform duration-300 ${
                isCollapsedSidebar && !isMobile ? "rotate-180" : ""
              }`}
              onClick={() => {
                if (isMobile) {
                  setIsMobileOpen(false); // Đóng sidebar ở mobile
                } else {
                  setIsCollapsedSidebar((prev) => !prev); // Toggle ở desktop
                }
              }}
            />
          </div>
        </span>

        {/* Logo */}
        {!isCollapsedSidebar && (
          <>
            <div className="w-full h-1/8 flex justify-center items-end">
              <img
                className="w-[80%] h-auto object-cover"
                src={logo}
                alt="Logo"
              />
            </div>
          </>
        )}

        {/* Menu */}
        <Menu
          className="custom-menu"
          style={{
            border: "none",
            marginTop: "40px",
          }}
          selectedKeys={[selectedKey]} // Dùng selectedKeys để xác định item nào đang chọn
          defaultOpenKeys={["item1"]}
          mode="inline"
          inlineCollapsed={isCollapsedSidebar && !isMobile}
          items={items}
          onClick={(e) => {
            setSelectedKey(e.key); // Cập nhật key khi click
            if (isMobile) setIsMobileOpen(false); // Đóng sidebar nếu đang ở chế độ mobile
          }}
        />

        <div className="w-full absolute text-center px-3 bottom-5">
          <Select
            value={selectedLanguage}
            onChange={changeLanguage}
            className={`custom-select text-center ${
              showSelectLabel ? "xl:w-35 w-45 !text-xs" : "w-15"
            }`}
            optionLabelProp="label">
            <Option
              value="en"
              label={
                <div className="flex items-center gap-2 text-xs xl:text-base">
                  <img src={en} className="size-5 " />
                  {showSelectLabel && "English"}
                </div>
              }>
              <span className="flex items-center gap-2 ">
                <img src={en} className="size-5" alt="EN" />
                {showSelectLabel && <span>English</span>}
              </span>
            </Option>
            <Option
              value="vi"
              label={
                <div className="flex items-center gap-2 text-xs xl:text-base">
                  <img src={vi} className="size-5 " />
                  {showSelectLabel && "Tiếng Việt"}
                </div>
              }>
              <span className="flex items-center gap-2">
                <img src={vi} className="size-5" alt="VI" />
                {showSelectLabel && <span>Tiếng Việt</span>}
              </span>
            </Option>
          </Select>
        </div>
      </div>
    </>
  );
};

export default SideBar;
