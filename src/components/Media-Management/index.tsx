import { useTranslation } from "react-i18next";
import Header from "../Common/Header/Header";
import ModalBeforeLogin from "../Common/Modal/ModalBeforeLogin";
import { useEffect, useState } from "react";
import { getAccessToken } from "@/auth/handleCookies";
import { Button, Input, Modal, Table, TableProps } from "antd";
import { useQuery } from "@tanstack/react-query";
import { fetchFBPage, fetchPagePosts, getFBToken } from "@/services/FB-Service";
import FB from "@/assets/PostSchedule/iconFacebook.svg";
import IN from "@/assets/PostSchedule/iconInstagram.svg";
import {
  Eye,
  FacebookIcon,
  FileText,
  InstagramIcon,
  Link,
  SquareArrowOutUpRight,
} from "lucide-react";
import content from "@/assets/ManageSchedule/content.svg";

interface DataType {
  no: string;
  content: string;
  tag: any;
  url: string;
}

const MediaManagement = () => {
  const { t } = useTranslation();
  const [showModalLogin, setShowModalLogin] = useState(false);
  const [isLogin, setIsLogin] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [selectedPlatform, setSelectedPlatform] = useState<
    "facebook" | "instagram" | null
  >(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedPageDetail, setSelectedPageDetail] = useState<any>(null);
  const [viewContentModal, setViewContentModal] = useState(false);
  const [modalContent, setModalContent] = useState<string | null>(null);
  const [isMobile, setIsMobile] = useState(false);
  const [accessToken, setAccessTokenState] = useState<string>(
    () => getAccessToken() || ""
  );

  const { data: fbToken } = useQuery({
    queryFn: getFBToken,
    queryKey: ["fbToken"],
  });

  // Fetch danh sách page
  const { data: fbPages } = useQuery({
    queryKey: ["fb-pages", accessToken],
    queryFn: () => fetchFBPage(accessToken || fbToken?.accessToken),
    enabled: Boolean(accessToken || fbToken?.accessToken),
    refetchOnWindowFocus: false,
  });

  const igPages: any[] = []; // đúng

  const {
    data: posts,
    isLoading: postsLoading,
    isError: postsError,
  } = useQuery({
    queryKey: ["page-posts", selectedPageDetail?.id],
    queryFn: async () => {
      if (!selectedPageDetail?.accessToken || !selectedPageDetail?.id) {
        return [];
      }
      const result = await fetchPagePosts(
        selectedPageDetail?.accessToken,
        selectedPageDetail?.id
      );
      return result;
    },
    enabled: !!selectedPageDetail?.id && !!selectedPageDetail?.accessToken, // Chỉ gọi khi cả pageId và accessToken có giá trị
    refetchOnWindowFocus: false,
  });

  console.log(posts?.length);

  // Check login

  useEffect(() => {
    if (!fbToken?.accessToken) {
      setShowModalLogin(true);
      setIsLogin(false);
    } else {
      setIsLogin(true);
      setShowModalLogin(false);
    }
  }, [fbToken]);

  useEffect(() => {
    const checkScreen = () => {
      setIsMobile(window.innerWidth < 768); // md breakpoint
    };

    checkScreen(); // initial check
    window.addEventListener("resize", checkScreen);
    return () => window.removeEventListener("resize", checkScreen);
  }, []);

  const columns: TableProps<DataType>["columns"] = [
    {
      title: (
        <span className="xl:text-base text-xs flex justify-center">
          {t("no.")}
        </span>
      ),
      dataIndex: "no",
      key: "no",
      render: (text) => <span className="flex justify-center">{text}</span>,
      width: "10%",
    },
    {
      title: (
        <span className="xl:text-base text-xs flex justify-center text-center">
          {t("content")}
        </span>
      ),
      dataIndex: "content",
      key: "content",
      render: (text) => (
        <span className="line-clamp-1 text-center">{text}</span>
      ),
      width: "20%",
    },
    {
      title: (
        <span className="xl:text-base text-xs flex justify-center">
          {t("Tag")}
        </span>
      ),
      dataIndex: "tag",
      key: "tag",
      render: (text) => (
        <span className="flex justify-center">
          {text === "Facebook" ? (
            <img className="xl:size-6 size-5" src={FB} />
          ) : (
            <img className="xl:size-10 size-5" src={IN} />
          )}
        </span>
      ),
      width: "30%",
    },
    {
      title: (
        <span className="xl:text-base text-xs text-center flex justify-center">
          URL
        </span>
      ),
      dataIndex: "url",
      key: "url",
      render: (text) => (
        <a
          href={text}
          target="_blank"
          rel="noopener noreferrer"
          className="!text-blue-500 !underline cursor-pointer xl:text-md text-xs flex justify-center">
          {isMobile ? "URL" : text}
        </a>
      ),
    },
    {
      title: (
        <span className="xl:text-base text-xs flex justify-center text-center">
          {t("action")}
        </span>
      ),
      dataIndex: "content",
      key: "action",
      render: (text) => (
        <span
          className="text-blue-500 cursor-pointer xl:text-base text-xs flex justify-center"
          onClick={() => {
            setModalContent(text);
            setViewContentModal(true);
          }}>
          <div className="border border-amber-200 rounded-md flex gap-2 p-2 primary items-center">
            <Eye size={16} />
            <span>{t("view")}</span>
          </div>
        </span>
      ),
      width: "20%",
    },
  ];

  const tableColumns = isMobile
    ? [columns[0], columns[2], columns[3], columns[4]]
    : columns;

  const items = [
    {
      title: t("fb.page"),
      content: t("select.page.fb"),
      key: "fb-page",
      cssBtn: "!bg-blue-500 !hover",
      disable: false,
      isBlog: false,
      platform: "facebook",
    },
    {
      title: t("in.page"),
      content: t("select.page.in"),
      key: "in-page",
      cssBtn: "!bg-red-500 !hover",
      disable: true,
      isBlog: false,
      platform: "instagram",
    },
    {
      // icon: <Linkedin size={18} />,
      title: "Blog URL",
      content: t("input.url.blog"),
      key: "blog",
      isBlog: true,
    },
  ];

  const handleViewPageDetail = (page: any) => {
    setSelectedPageDetail({
      id: page.id,
      accessToken: page.access_token, // Giả sử page.access_token chứa Page Access Token
    });
    setShowModal(false); // Ẩn modal chọn page
  };

  return (
    <div>
      <Header left={t("get.list.post.social.media")} />

      <div className=" xl:border-2 border-gray-200 rounded-md xl:p-6">
        <div className="xl:text-xl text-md font-bold flex items-center gap-2.5">
          {" "}
          <Link className="xl:size-6 size-5" /> {t("Connect Account")}
        </div>

        <div className="flex flex-wrap xl:flex-nowrap xl:justify-start justify-between gap-4 w-full items-start mt-4">
          {items.map((item, index) => (
            <div
              key={index}
              className={`
        ${
          isMobile
            ? index === 2
              ? "w-full "
              : ""
            : index === 2
            ? "flex-1"
            : "w-auto"
        }
      `}>
              <div className="flex gap-1.5">
                <div className="xl:text-lg text-sm font-semibold mb-1.5">
                  {item.title}
                </div>
              </div>
              {item.isBlog === true ? (
                <div className="flex gap-1">
                  <Input
                    disabled
                    placeholder={item.content}
                    className="!h-10 !px-2 xl:text-base text-xs !border-green-200 !rounded-md"
                  />
                  <Button
                    type="primary"
                    color="green"
                    variant="solid"
                    className="!h-10 !cursor-not-allowed !rounded-md">
                    <Link size={16} />
                  </Button>
                </div>
              ) : (
                <Button
                  onClick={() => {
                    setShowModal(true);
                    setSelectedPlatform(
                      item?.platform as "facebook" | "instagram" | null
                    );
                  }}
                  className={`!text-white xl:text-base text-xs !h-10 !px-4 !font-semibold !rounded-md xl:w-fit w-full ${item.cssBtn}`}>
                  {item.content}
                </Button>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Modal login nếu chưa login */}
      <ModalBeforeLogin
        open={showModalLogin}
        onClose={() => setShowModalLogin(false)}
      />

      {/* Modal chọn page */}
      {showModal && (
        <Modal
          open={showModal}
          className="custom-modal custom-close"
          onCancel={() => {
            setShowModal(false);
            setSelectedPageDetail(null);
            setSelectedPlatform(null); // reset luôn platform khi đóng
          }}
          footer={null}>
          {selectedPlatform === "facebook" && (
            <>
              <div className="bg-blue-600 p-6 rounded-t-2xl text-white flex gap-3">
                <div className=" px-4 rounded-full bg-blue-400 flex items-center">
                  <FacebookIcon />
                </div>
                <div>
                  <div className="title">{t("select.page")}</div>
                  <div>{t("Facebook Pages")}</div>
                </div>
              </div>

              <div className="p-5 bg-gray-100 py-5 flex flex-col gap-4 rounded-b-2xl">
                {fbPages?.data?.length > 0 ? (
                  fbPages?.data.map((page: any, index: number) => (
                    <div
                      key={index}
                      className="p-5 rounded-2xl bg-white transition-transform duration-300 ease-in-out hover:scale-[1.02] hover:shadow-lg hover:cursor-pointer hover:bg-blue-50">
                      <div className="flex justify-between items-center">
                        <div>
                          <div className="xl:text-lg text-xs font-bold max-w-[300px] line-clamp-1 ">
                            {page?.name}
                          </div>
                          <div className="small-title">ID: {page?.id}</div>
                        </div>
                        <button
                          onClick={() => handleViewPageDetail(page)}
                          className="xl:px-4 xl:py-2 py-1 px-2 bg-transparent flex items-center gap-3 border-2 border-gray text-blue-600 rounded-md hover:bg-blue-600 font-semibold hover:cursor-pointer hover:text-white transition-all duration-300 ease-in-out">
                          <SquareArrowOutUpRight size={18} />
                          {t("view")}
                        </button>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-gray-400 italic mb-2">
                    {t("No Facebook pages found")}
                  </div>
                )}
              </div>
            </>
          )}

          {selectedPlatform === "instagram" && (
            <>
              <div className="bg-red-600 p-6 rounded-t-2xl text-white flex gap-3">
                <div className=" px-4 rounded-full bg-red-400 flex items-center">
                  <InstagramIcon />
                </div>
                <div>
                  <div className="title">{t("select.page")}</div>
                  <div>{t("Instagram Pages")}</div>
                </div>
              </div>

              <div className="p-5 bg-gray-100 py-5 flex flex-col gap-4 rounded-b-2xl">
                {igPages?.length > 0 ? (
                  igPages.map((page: any, index: number) => (
                    <div
                      key={index}
                      className="p-5 rounded-2xl bg-white transition-transform duration-300 ease-in-out hover:scale-[1.02] hover:shadow-lg hover:cursor-pointer hover:bg-red-50">
                      <div className="flex justify-between items-center">
                        <div>
                          <div className="xl:text-lg text-xs font-bold max-w-[300px] line-clamp-1 ">
                            {page?.name}
                          </div>
                          <div className="small-title">ID: {page?.id}</div>
                        </div>
                        <button
                          onClick={() => handleViewPageDetail(page)}
                          className="xl:px-4 xl:py-2 py-1 px-2 bg-transparent flex items-center gap-3 border-2 border-gray text-red-600 rounded-md hover:bg-red-600 font-semibold hover:cursor-pointer hover:text-white transition-all duration-300 ease-in-out">
                          <SquareArrowOutUpRight size={18} />
                          {t("view")}
                        </button>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-gray-400 italic mb-2">
                    {t("No Instagram pages found")}
                  </div>
                )}
              </div>
            </>
          )}
        </Modal>
      )}

      {/* Hiển thị post nếu đã chọn page */}
      <div className="mt-10 border-gray xl:p-6 p-3">
        <div className="font-bold xl:text-lg text-sm mb-4 flex gap-2.5">
          <FileText className="xl:size-7 size-5" /> {t("posts.detail")}
        </div>
        <div className="border-2 border-gray-200 rounded-md">
          {isMobile ? (
            <Table<DataType>
              loading={postsLoading}
              columns={tableColumns}
              dataSource={
                posts?.map((item: any, index: number) => ({
                  no: `${index + 1}`,
                  content: item.content,
                  tag: item.tag,
                  url: item.url,
                })) ?? []
              }
              rowKey="url"
              pagination={{ pageSize: 10 }}
            />
          ) : (
            <Table<DataType>
              loading={postsLoading}
              columns={tableColumns}
              dataSource={
                posts?.map((item: any, index: number) => ({
                  no: `${index + 1}`,
                  content: item.content,
                  tag: item.tag,
                  url: item.url,
                })) ?? []
              }
              rowKey="url"
              pagination={{
                current: currentPage,
                pageSize: 10,
                total: posts?.length ?? 0,
                onChange: (page) => setCurrentPage(page),
                showSizeChanger: false, // Ẩn dropdown chọn pageSize nếu muốn
              }}
            />
          )}
        </div>
      </div>

      <Modal
        open={viewContentModal}
        className="custom-modal rounded-2xl overflow-hidden custom-close"
        title={
          <div className="bg-orange-400 rounded-t-2xl">
            <div className="p-6 flex gap-3">
              <div className="xl:px-4 p-3 rounded-full bg-orange-300 flex items-center">
                <img className="xl:size-6 size-5" src={content} />
              </div>
              <div className="text-white">
                <div className="title">{t("content")}</div>
                <div className="xl:text-base text-xs">
                  {t("Post Description")}
                </div>
              </div>
            </div>
          </div>
        }
        onCancel={() => {
          setViewContentModal(false);
          setModalContent(null);
        }}
        footer={null}>
        <div
          style={{
            maxHeight: 400,
            overflowY: "auto",
            whiteSpace: "pre-line",
            padding: " 16px",
          }}>
          {modalContent}
        </div>
      </Modal>
    </div>
  );
};

export default MediaManagement;
