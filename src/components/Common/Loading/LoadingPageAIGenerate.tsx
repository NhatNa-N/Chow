import img from "@/assets/AIContent/loadingGenerate.gif";
import React from "react";
import { useTranslation } from "react-i18next";

const LoadingPageAIGenerate: React.FC = () => {
  const { t } = useTranslation();

  return (
    <div className="z-9999 fixed inset-0 flex justify-center items-center bg-white">
      {/* Overlay làm tối nền và ngăn bấm ra ngoài */}
      <div className="absolute inset-0 bg-black bg-opacity-50"></div>

      {/* Nội dung chính */}
      <div className="relative z-10 h-full w-full bg-white rounded-md flex flex-col justify-center items-center">
        <img
          src={img}
          alt="loadingResult"
          loading="lazy"
          className="h-[100px] w-auto"
        />
        <div className="flex gap-2">
          <div className="text-center bg-gradient-to-r from-[#FF770E] via-[#E65300] to-[#C94300] inline-block text-transparent bg-clip-text xl:text-3xl text-xl font-bold animate-hueRotate">
            {t("your.social.media.post")}
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoadingPageAIGenerate;
