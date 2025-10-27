import { useTranslation } from "react-i18next";
import { useEffect, useState } from "react";
import TooltipComponent from "@/components/Common/Tooltip/Tooltip";
import { Input, Modal, Select, Upload } from "antd";
import { BsStars } from "react-icons/bs";
import pdfToText from "react-pdftotext";
import { useMutation, useQuery } from "@tanstack/react-query";
import {
  fetchFBPage,
  getFBToken,
  schedulePostFacebook,
} from "@/services/FB-Service";
import { getAccessToken } from "@/auth/handleCookies";
import LoadingPageAIGenerate from "@/components/Common/Loading/LoadingPageAIGenerate";
import { generateAIMarketingPlan, generatePost } from "@/services/BE-Service";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import {
  CalendarCheck,
  Clock,
  CloudDownload,
  Facebook,
  FileText,
  Instagram,
  Linkedin,
  Trash2,
} from "lucide-react";
import Header from "@/components/Common/Header/Header";

const { Dragger } = Upload;

const Generate = ({
  charCount,
  chatData,
}: {
  charCount: number;
  chatData: { formatted: string; raw: string[] } | null;
}) => {
  const LIMIT_COUNT = 10000;
  const locale = LIMIT_COUNT.toLocaleString();
  const { t } = useTranslation();

  const [back, setBack] = useState(false);
  const [selected, setSelected] = useState<string | null>(null);
  const [selectedPageId, setSelectedPageId] = useState<string>("");
  const [pageToken, setPageToken] = useState<string>("");
  const [uploadedPDFs, setUploadedPDFs] = useState<
    { name: string; content: string; charCount: number }[]
  >([]);
  const [pdfCharCount, setPdfCharCount] = useState(0);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isPosting, setIsPosting] = useState(false);
  const [input, setInput] = useState("");
  const [language, setLanguage] = useState("VN");
  const [showModal, setShowModal] = useState(false);
  const [successData, setSuccessData] = useState<any>(null);

  const inData = { data: [] };

  const navigate = useNavigate();

  const fixExtractedText = (text: string) => {
    return text.replace(/\s+(?=[a-zA-Z])/g, "");
  };

  const { data: fbToken } = useQuery({
    queryFn: getFBToken,
    queryKey: ["fbToken"],
    retry: 1,
    refetchOnWindowFocus: false,
  });

  const handleUploadMultipleFiles = async (files: File[]) => {
    const uploaded: {
      name: string;
      content: string;
      charCount: number;
    }[] = [];

    for (const file of files) {
      try {
        const text = await pdfToText(file);
        const fixedText = fixExtractedText(text);
        uploaded.push({
          name: file.name,
          content: fixedText,
          charCount: fixedText.length,
        });
      } catch (error) {
        console.error(`Error reading ${file.name}:`, error);
      }
    }

    setUploadedPDFs((prev) => [...prev, ...uploaded]);
    setPdfCharCount(
      (prev) => prev + uploaded.reduce((acc, f) => acc + f.charCount, 0)
    );
  };

  const handleDeleteFile = (index: number) => {
    const fileToRemove = uploadedPDFs[index];
    setUploadedPDFs((prev) => prev.filter((_, i) => i !== index));
    setPdfCharCount((prev) => prev - fileToRemove.charCount);
  };

  const MAX_FILES = 3;

  const props = {
    beforeUpload: async (file: File, fileList: File[]) => {
      const pdfFiles = fileList.filter((f) => f.type === "application/pdf");

      if (pdfFiles.length === 0) {
        toast.error(t("Only PDF files are allowed to be uploaded!"));
        return Upload.LIST_IGNORE;
      }

      if (uploadedPDFs.length + pdfFiles.length > MAX_FILES) {
        toast.error(t("Only a maximum of 3 files"));
        return Upload.LIST_IGNORE;
      }

      for (const pdfFile of pdfFiles) {
        const text = await pdfToText(pdfFile);
        if (text.length > 10000) {
          toast.error(t("No more than 10,000 characters allowed"));
          return Upload.LIST_IGNORE;
        }
      }

      if (charCount + pdfCharCount > 10000) {
        toast.error(t("No more than 10,000 characters allowed"));
        return Upload.LIST_IGNORE;
      }

      await handleUploadMultipleFiles(pdfFiles);
      return false; // Ngăn Upload auto
    },
    multiple: true,
    maxCount: Infinity,
    accept: ".pdf",
    showUploadList: false,
  };

  const isLoggedIn = !!fbToken?.accessToken;

  const { data: fbData, isLoading } = useQuery({
    queryKey: ["fb-pages", fbToken?.accessToken],
    queryFn: () => fetchFBPage(fbToken?.accessToken!),
    enabled: isLoggedIn,
    refetchOnWindowFocus: false,
  });

  useEffect(() => {
    if (fbData?.data?.length > 0) {
      const token = fbData.data[0].access_token; // hoặc chọn theo điều kiện
      setPageToken(token);
    }
  }, [fbData]);

  useEffect(() => {
    setSelectedPageId("");
  }, [selected]);

  const Socials = [
    {
      icon: <Facebook size={16} className="!text-blue-500" />,
      name: "Facebook",
      disabled: false,
    },
    {
      icon: <Instagram size={16} className="!text-red-400" />,
      name: "Instagram",
      disabled: false,
    },
    {
      icon: <Linkedin size={16} className="!text-gray-400" />,
      name: "LinkedIn",
      disabled: true,
    },
  ];

  const generateMutate = useMutation({
    mutationFn: generateAIMarketingPlan,
    onSuccess: (data) => {
      setSuccessData(data);
      setShowModal(true);
      toast.success(t("marketing.plan.generated.successfully"));
      setIsGenerating(false);
    },
    onError: (error) => {
      toast.error(t("error.generating.marketing.plan"));
      console.error("Error:", error);
      setIsGenerating(false);
    },
  });

  const extractNumberOfDays = (text: string) => {
    // Sử dụng regex để tìm số ngày trong câu (ví dụ: "Số ngày là 5")
    const match = text.match(/\d+/); // Tìm số đầu tiên trong câu
    return match ? parseInt(match[0], 10) : 0; // Trả về số ngày hoặc 0 nếu không tìm thấy
  };

  const handleGenerate = () => {
    if (!selected) {
      toast.error("Vui lòng chọn nền tảng mạng xã hội!");
      return;
    }

    if (!selectedPageId) {
      toast.error("Vui lòng chọn page để tạo marketing plan!");
      return;
    }

    // Lấy thông tin từ chatData
    const contentCombined = uploadedPDFs.map((f) => f.content).join("\n");
    const additionalContent = chatData?.formatted || ""; // Hoặc bạn có thể sử dụng chatData.raw nếu cần

    // Lấy câu hỏi cuối cùng từ chatData.raw và trích xuất n_day
    const lastQuestion = chatData?.raw?.[chatData.raw.length - 1]; // Câu hỏi cuối cùng
    const n_day = lastQuestion ? extractNumberOfDays(lastQuestion) : 0; // Trích xuất số ngày từ câu hỏi cuối

    // Tạo payload
    const payload = {
      social_platform: selected,
      knowledge_base: contentCombined + "\n" + additionalContent, // Kết hợp nội dung từ PDF và chatData
      n_days: n_day,
      business: input,
      language: language,
    };
    setIsGenerating(true);
    generateMutate.mutate(payload);
  };

  const postMutate = useMutation({
    mutationFn: generatePost,
    onSuccess: (data) => {
      localStorage.setItem("postData", JSON.stringify(data));
      handlePostOnFacebook(data);
    },
    onError: (error) => {
      toast.error(t("error.generating.marketing.plan"));
      console.error("Error:", error);
    },
  });

  const handlePost = () => {
    const contentCombined = uploadedPDFs.map((f) => f.content).join("\n");
    const additionalContent = chatData?.formatted || "";
    const payload = {
      social_platform: "Facebook",
      business: input,
      language: language,
      knowledge_base: contentCombined + "\n" + additionalContent,
      post_titles: successData?.post_titles,
      timestamps: successData?.timestamps,
    };
    setIsPosting(true);
    postMutate.mutate(payload as any);
  };

  const postOnFacebookMutate = useMutation({
    mutationFn: schedulePostFacebook,
    onSuccess: (data) => {
      toast.success(t("marketing.plan.generated.successfully"));
      navigate("/social-media/social-post-scheduler", { state: data });
    },
    onError: () => {
      toast.error("Error");
    },
  });

  const handlePostOnFacebook = (post: any) => {
    const updateData = {
      pageToken: pageToken,
      pageId: selectedPageId,
      message: post?.social_posts[0],
      imageUrl: post?.imageUrl,
      scheduledTime: post?.timestamps[0], // nếu chỉ lấy 1 timestamp
    };
    postOnFacebookMutate.mutate(updateData);
  };

  return (
    <div>
      <Header left={t("create.a.marketing.plan")} />

      <div className="flex flex-col">
        {/* <div className="flex flex-col gap-2"> */}
        <div>
          <span className="primary sub-title">{t("upload.new.content")}</span>{" "}
          <span className="xl:text-base text-xs">{t("optional")}</span>{" "}
          <TooltipComponent
            title={t("simple.content")}
            content={t("simple.content.content")}
          />
        </div>

        <div className="xl:text-base text-xs mt-2 mb-4">
          {t("the.character...")} {locale} {t("...character")}{" "}
          <span className="text-blue-500">{charCount + pdfCharCount}</span>/
          {locale}
        </div>

        {/* <div className="border-gray rounded-md">
          <Dragger {...props}>
            <>
              <p className="text-orange-400 mb-3 flex justify-center">
                <CloudDownload size={56} />
              </p>
              <p className="font-medium xl:text-base text-xs">
                {t("click.or.drag.file.upload")}
              </p>
              <p className="text-gray xl:text-base text-[10px]">
                {t("PDF.only")} {uploadedPDFs.length} )
              </p>
            </>
          </Dragger>
          <div className="p-4">
            {uploadedPDFs.length > 0 && (
              <div className="mb-3 font-semibold">{t("Upload File")}</div>
            )}
            {uploadedPDFs.map((file, idx) => (
              <div className="mt-3" key={idx}>
                <div>
                  <div className="border-gray rounded-md p-3 flex justify-between items-center">
                    <>
                      <div className="flex justify-start gap-2">
                        <div className="p-2 rounded-xl bg-gray-100 w-fit flex items-center">
                          <FileText size={24} className="text-black-100" />
                        </div>
                        <div className="text-start flex flex-col gap-1">
                          <div className=" btn-title h-auto">{file.name}</div>
                          <div className="text-xs font-medium">
                            <span>{t("character.count")}: </span>
                            <span className="small-title ">
                              {file.charCount.toLocaleString()}
                            </span>
                          </div>
                        </div>
                      </div>
                    </>
                    <div
                      onClick={() => handleDeleteFile(idx)}
                      className="xl:mr-4 p-2 bg-white rounded-md hover:bg-red-50 hover:cursor-pointer">
                      <Trash2 size={16} className="text-orange-500" />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div> */}

        <div className="flex flex-col xl:gap-3 gap-2  xl:mt-3  border-2 border-gray-200 p-6 rounded-md">
          <div className="sub-title primary">
            {t("which.social.platform.do.you.want.AI.to.create.posts.for")}
          </div>

          <div className="xl:grid xl:grid-cols-2 gap-4 mt-3">
            <div>
              <div className="btn-title mb-2">{t("Platform")}</div>
              <Select
                className="w-full !h-[40px]"
                placeholder={t("Choose Social Media")}
                options={Socials.map((social, index) => ({
                  value: social.name,
                  label: (
                    <div key={index} className="flex items-center gap-2">
                      <span>{social.icon}</span>
                      <span>{social.name}</span>
                    </div>
                  ),
                }))}
                onChange={(val) => {
                  setSelected(val);
                }}
              />
            </div>

            <div className="xl:mt-0 mt-2">
              <div className="btn-title mb-2">{t("Page")}</div>
              <Select
                className="w-full !h-[40px]"
                loading={isLoading}
                options={
                  (selected === "Facebook" ? fbData : inData)?.data?.map(
                    (page: any) => ({
                      value: page.id,
                      label: page.name,
                    })
                  ) ?? []
                }
                value={selectedPageId}
                onChange={(val) => setSelectedPageId(val)}
              />
            </div>

            <div className="xl:mt-0 mt-2">
              <div className="btn-title mb-2">{t("business.type")}</div>
              <Input
                onChange={(e) => setInput(e.target.value)}
                className="!h-[40px]"
                placeholder={t("Input Your Business Type")}
              />
            </div>

            <div className="xl:mt-0 mt-2">
              <div className="btn-title mb-2">{t("Language")}</div>
              <Select
                defaultValue="VN"
                onChange={(value) => setLanguage(value)}
                className="!w-full !h-[40px]"
                options={[
                  { value: "VN", label: "Tiếng Việt" },
                  { value: "EN", label: "English" },
                ]}
              />
            </div>
          </div>

          <button
            onClick={handleGenerate}
            className="px-4 xl:mt-6 mt-3 py-2 sub-title items-center self-end xl:w-max w-full text-white rounded-md bg-purple-600 hover:bg-purple-500 hover:cursor-pointer">
            {isGenerating ? (
              <LoadingPageAIGenerate />
            ) : (
              <div className="flex gap-2 items-center xl:justify-start justify-center btn-text">
                <BsStars />
                {t("generate.post.content.AI")}
              </div>
            )}
          </button>
        </div>
      </div>

      <Modal
        className="custom-modal custom-close"
        styles={{ body: { maxHeight: "50vh", overflowY: "auto" } }}
        title={
          <div className="bg-orange-400 rounded-t-2xl">
            <div className="p-6 flex gap-3">
              <div className="xl:p-4 p-3 rounded-full bg-orange-300 flex items-center">
                <CalendarCheck className="text-white xl:size-6 size-5" />
              </div>
              <div className="text-white">
                <div className="title"> {t("posting.schedule")}</div>
                <div className="xl:text-base text-xs">
                  {t("estimated.generation.time")} 5 {t("minutes")}
                </div>
              </div>
            </div>
          </div>
        }
        open={showModal}
        onCancel={() => setShowModal(false)}
        footer={
          <div className="flex gap-4 justify-between px-6 pb-6">
            <button
              onClick={() => setShowModal(false)}
              className=" px-4 py-2 mt-6 sub-title text-white font-medium rounded-md bg-blue-400 hover">
              {t("cancel")}
            </button>

            {isPosting ? (
              <LoadingPageAIGenerate />
            ) : (
              <button
                onClick={handlePost}
                className=" w-full mt-6 flex gap-2 sub-title justify-center font-medium items-center text-white rounded-md bg-purple-600 hover">
                <BsStars className="xl: mr-0" />
                {t("Post Now")}
              </button>
            )}
          </div>
        }>
        {successData && (
          <div className="whitespace-pre-line xl:text-lg text-sm mt-3 px-3 overflow-y-auto mb-5">
            {successData?.marketing_plan}
          </div>
        )}
      </Modal>
    </div>
  );
};

export default Generate;
