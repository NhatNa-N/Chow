import { QuestionCircleOutlined, SendOutlined } from "@ant-design/icons";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import Calendar from "./components/Calendar";
import LearnHowModal from "../Common/Modal/LearnHowModal";
import ModalBeforeLogin from "../Common/Modal/ModalBeforeLogin";
import { getFBToken } from "@/services/FB-Service";
import { useQuery } from "@tanstack/react-query";
import Header from "../Common/Header/Header";

const PostSchedule = () => {
  const { t } = useTranslation();
  const [openPostSchedule, setOpenPostSchedule] = useState(false);
  const [openSchedule, setOpenSchedule] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [selectedPageId, setSelectedPageId] = useState(() => {
    return localStorage.getItem("selectedPageId") || "";
  });

  const { data: fbToken } = useQuery({
    queryFn: getFBToken,
    queryKey: ["fbToken"],
    retry: 1,
    refetchOnWindowFocus: false,
  });

  useEffect(() => {
    if (selectedPageId) {
      localStorage.setItem("selectedPageId", selectedPageId);
    }
  }, [selectedPageId]);

  const linkedinAccessToken = localStorage.getItem("linkedin_access_token");

  // useEffect(() => {
  //   if (!accessToken && !linkedinAccessToken) {
  //     setShowModal(true);
  //   }
  // }, [accessToken]);

  useEffect(() => {
    if (!fbToken?.accessToken && !linkedinAccessToken) {
      setShowModal(true);
    }
    setShowModal(false);
  }, [fbToken]);

  return (
    <div>
      <div className="flex flex-col">
        <div className="xl:flex grid xl:justify-between xl:gap-0 gap-3">
          <div className="xl:text-start text-center">
            <Header left={t("posting.schedule")} />
          </div>

          <div className="flex gap-2 items-center justify-end xl:right-11 xl:top-4 xl:fixed xl:z-1000">
            <button
              onClick={() => setOpenPostSchedule(true)}
              className="xl:text-base text-xs border border-gray-200 py-2 px-3 rounded-md hover hover:bg-gray-100 ">
              <QuestionCircleOutlined className="!text-gray-500" />
            </button>

            <LearnHowModal
              open={openPostSchedule}
              onClose={() => setOpenPostSchedule(false)}
              onNext={() => {}}
              done={() => {}}
              type="postSchedule"
            />
            <button
              onClick={() => setOpenSchedule(true)}
              className="xl:text-base text-sm xl:py-2 xl:px-5 p-2 rounded-lg bg-primary flex gap-2 hover">
              <SendOutlined />
              {t("click.here.to.schedule.post")}
            </button>
            <LearnHowModal
              open={openSchedule}
              onClose={() => setOpenSchedule(false)}
              onNext={() => {}}
              done={() => {}}
              type="schedule"
            />
          </div>
        </div>
        <div className=" xl:border-gray rounded-md xl:p-4 pt-4 mt-5">
          <Calendar pageId={selectedPageId} />
        </div>
      </div>

      <ModalBeforeLogin open={showModal} onClose={() => setShowModal(false)} />
    </div>
  );
};

export default PostSchedule;
