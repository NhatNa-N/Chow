import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import BtnLeft from "./Btn-Left";
import Header from "../Common/Header/Header";

const AIContent = () => {
  const { t } = useTranslation();
  const [selectedComponent, setSelectedComponent] =
    useState<React.ReactNode>(null);

  return (
    <>
      {!selectedComponent ? (
        <>
          <Header left="" />
          <div className="flex flex-col gap-2 h-[89vh] justify-center items-center text-center">
            <div className="text-center">
              <div className="text-gray xl:mb-3 mb-2 xl:text-base text-xs">
                👋 {t("Hello!")}
              </div>
              <div className="heading">{t("I'm a Marketing Assistant")}</div>
              <div className="heading xl:mb-4 mb-2">
                {t("Create engaging content with AI support")}
              </div>
            </div>

            <button
              onClick={() => setSelectedComponent(<BtnLeft />)}
              className="sub-title btn-text bg-primary hover py-3 px-5 rounded-md"
            >
              🚀 {t("Start training your AI assistant")}
            </button>
          </div>
        </>
      ) : (
        <div>{selectedComponent}</div>
      )}
    </>
  );
};

export default AIContent;
