import React, { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { Button, TabsProps } from "antd";
import { SendOutlined } from "@ant-design/icons";
import ChowAICanvas from "./components/ChowAICanvas";
import GeneratedPost from "./components/GeneratedPost";
import { useMutation } from "@tanstack/react-query";
import { generateBlogPost, saveBlog } from "@/services/BE-Service";
import moment from "moment";
import TextArea from "antd/es/input/TextArea";
import Cookies from "universal-cookie";
import { GenerateBlogPayload, SaveBlog } from "@/types/Blog";
import toast from "react-hot-toast";
import ToggleCollapsedButton from "./components/ToggleCollapsedButton";
import avatar from "@/assets/AIContent/loadingGenerate.gif";
import SlidePanel from "./components/SidePanel";

const cookies = new Cookies();
interface Message {
  sender: "user" | "ai";
  text: string;
  timestamp: number;
}

const AICanvas = () => {
  const { t } = useTranslation();
  const [collapsed, setCollapsed] = useState(false);

  const [userPrompt, setUserPrompt] = useState<string>("");
  const [blogCount, setBlogCount] = useState<number>(0);
  const [rssFeeds, setRssFeeds] = useState<string[]>([]);
  const [knowledgeBase, setKnowledgeBase] = useState(""); // Khởi tạo với mảng rỗng
  const [currentAiMessage, setCurrentAiMessage] = useState<string>("");
  const [isMobile, setIsMobile] = useState(false);
  const [inputValue, setInputValue] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const chatEndRef = useRef<HTMLDivElement>(null);
  const [isAiTyping, setIsAiTyping] = useState(false);
  const timeoutId = useRef<NodeJS.Timeout | null>(null);
  const hasSentUserPrompt = useRef(false);
  const [showToggleButton, setShowToggleButton] = useState(false);
  const [activeKey, setActiveKey] = useState("1");

  moment.locale("vi");

  const suggestions = [
    {
      title1: t("Create Facebook Post"),
      title2: t("For product launch"),
      content: t("Create a Facebook post about our new product launch"),
    },
    {
      title1: t("Instagram Content"),
      title2: t("With Trending Hashtag"),
      content: t("Generate an Instagram post with trending hashtags"),
    },
    {
      title1: t("Marketing Strategy"),
      title2: t("For upcoming quarter"),
      content: t("Help me create a marketing strategy for Q2"),
    },
    {
      title1: t("Seasonal promotion"),
      title2: t("Limited time offer"),
      content: t("Create content for our seasonal promotion"),
    },
  ];

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 640); // < 640px là mobile (Tailwind 'sm')
    };
    handleResize(); // Init
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const BaseKnowledgeBase =
    "We develop innovative solutions that combine creativity, technology, and functionality. Our mission is to provide products that inspire, enhance, and simplify everyday experiences. With a focus on user-centric design, we craft software that not only meets your needs but also anticipates the future of your business. Whether you're looking to optimize processes or create new opportunities, we’re here to help you thrive in the digital age";
  const handleSuggestionClick = (text: string) => {
    setInputValue(text);
    handleSend(text);
  };

  useEffect(() => {
    if (collapsed) {
      const timer = setTimeout(() => setShowToggleButton(true), 500); // match duration-500
      return () => clearTimeout(timer);
    } else {
      setShowToggleButton(false); // ẩn ngay khi mở lại
    }
  }, [collapsed]);

  const handleSend = (customInput?: string) => {
    const currentMessage = (customInput ?? inputValue).trim();
    if (!currentMessage) return;

    const timestamp = Date.now();
    const userMessage: Message = {
      sender: "user",
      text: currentMessage,
      timestamp,
    };
    setMessages((prevMessages) => [...prevMessages, userMessage]);
    setIsAiTyping(true);

    // const messageToSend = `${userPrompt}\nNumber of blogs to generate: ${blogCount}`;
    const payload: GenerateBlogPayload = {
      user_prompt: currentMessage,
      rss_feeds: rssFeeds,
      knowledge_base: knowledgeBase || BaseKnowledgeBase,
      blog_count: blogCount || 1,
      items_per_feed: 1,
      word_count: 700,
      loop_until_word_count: true,
    };

    console.log(knowledgeBase);

    if (token) {
      generateBlogMutate.mutate({ data: payload, token });
    } else {
      console.error("Không tìm thấy token");
    }

    setInputValue("");
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      handleSend();
    }
  };

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  useEffect(() => {
    return () => {
      if (timeoutId.current) {
        clearTimeout(timeoutId.current);
      }
    };
  }, []);

  useEffect(() => {
    const checkMobile = () => {
      const mobile = window.innerWidth < 640;
      setIsMobile(mobile);
      setCollapsed(mobile); // nếu là mobile thì collapsed = true, còn desktop thì false
    };
    checkMobile(); // check ngay lần đầu
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  // ✅ Tự động gửi userPrompt nếu có và chưa gửi
  useEffect(() => {
    if (
      userPrompt &&
      blogCount !== undefined &&
      blogCount !== null &&
      !hasSentUserPrompt.current
    ) {
      const messageToSend = `${userPrompt}\nNumber of blogs to generate: ${blogCount}`;
      handleSend(messageToSend);
      hasSentUserPrompt.current = true;
    }
  }, [userPrompt, blogCount]);

  const formatTime = (timestamp: number) => {
    return moment(timestamp).format("HH:mm:ss");
  };

  const token = cookies.get("user_token");

  const generateBlogMutate = useMutation({
    mutationFn: ({
      data,
      token,
    }: {
      data: GenerateBlogPayload;
      token: string;
    }) => generateBlogPost(data, token),

    onSuccess: (data) => {
      if (!Array.isArray(data.blog_posts)) {
        setIsAiTyping(false);
        return;
      }

      const currentMsg = data.blog_posts.join("\n");

      setCurrentAiMessage(currentMsg);

      setMessages((prev) => [
        ...prev.filter((m) => m.sender === "user"),
        {
          sender: "ai",
          text: currentMsg,
          timestamp: Date.now(),
        },
      ]);
      setIsAiTyping(false);
    },

    onError: () => {
      setIsAiTyping(false);
    },
  });

  const items: TabsProps["items"] = [
    {
      key: "1",
      label: "Chow AI Canvas",
      children: (
        <ChowAICanvas
          rss={rssFeeds}
          knowledgeBase={knowledgeBase}
          onChangeRss={setRssFeeds}
          onChangeKnowledgeBase={(contents: string) =>
            setKnowledgeBase(contents)
          }
        />
      ),
    },
  ];

  const handleChange = (key: string) => {
    setActiveKey(key);
    if (key === "2") {
    }
  };

  const saveMutate = useMutation({
    mutationFn: ({ data, token }: { data: SaveBlog; token: string }) =>
      saveBlog(data, token),

    onSuccess: () => {
      toast.success(t("save.successfully"));
    },
    onError: (e) => {
      console.log(e);

      toast.error(t("save.failed"));
    },
  });

  const handleSaveBlog = ({ data, token }: { data: any; token: string }) => {
    saveMutate.mutate({ data, token });
  };

  return (
    <div className="flex">
      <div className=" w-full xl:h-[98vh] h-[89vh]">
        <div className="w-full h-full flex flex-col justify-between">
          <div className="flex-grow overflow-y-auto py-4 xl:pr-2 pr-0">
            {messages.length === 0 ? (
              <div className="w-full flex justify-center h-full items-center">
                <div className="flex flex-col gap-5 max-w-[500px]">
                  <div className="heading text-center">
                    {t("welcome.to.chow.AI.canvas")}
                  </div>
                  <div className="text-center text-gray xl:text-base text-sm  ">
                    {t("start.a...")}
                  </div>
                  <div className="grid grid-cols-2 gap-2 mb-4">
                    {suggestions.map((suggestion, index) => (
                      <button
                        key={index}
                        onClick={() =>
                          handleSuggestionClick(suggestion.content)
                        }
                        className="py-2 border border-gray-200 rounded xl:text-base text-xs hover ">
                        <div className=" font-semibold text-gray-500">
                          {suggestion.title1}
                        </div>
                        <div className="xl:text-xs text-[10px] text-gray-400">
                          {suggestion.title2}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className="space-y-3 ">
                {messages.length === 0 ? (
                  <div className="w-full flex justify-center h-full items-center">
                    {/* Đoạn mã khi không có tin nhắn */}
                  </div>
                ) : (
                  <div className="space-y-3 xl:mt-20">
                    {messages.map((msg, index) => (
                      <div
                        key={index}
                        className={`flex flex-col ${
                          msg.sender === "user" ? "items-end" : "items-start"
                        }`}>
                        <div
                          className={`max-w-[75%] xl:px-4 xl:py-2 px-3 py-1.5 rounded-xl  ${
                            msg.sender === "user"
                              ? "bg-primary text-white xl:text-base text-sm"
                              : "bg-gray-200 text-gray-800 mt-4 xl:text-base text-sm"
                          }`}>
                          {msg.text.split("\n").map((line, i) => (
                            <div key={i}>
                              <span className="block">{line}</span>
                            </div>
                          ))}
                          <div className="mt-3 flex justify-between">
                            <div
                              className={`text-xs ${
                                msg.sender === "user"
                                  ? "text-end text-white"
                                  : "text-start text-gray-500"
                              }`}>
                              {formatTime(msg.timestamp)}
                            </div>
                            {msg.sender === "ai" && (
                              <Button
                                variant="solid"
                                onClick={() =>
                                  handleSaveBlog({
                                    data: [
                                      {
                                        title: "abc",
                                        content: msg.text,
                                      },
                                    ],
                                    token, // Token được lấy từ đâu đó trong phạm vi của bạn
                                  })
                                }
                                color="cyan">
                                {t("save")}
                              </Button>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                    <div ref={chatEndRef} />
                  </div>
                )}

                {isAiTyping && (
                  <div className="flex justify-start">
                    <img
                      src={avatar}
                      className="xl:size-10 size-7 mt-1 ml-2 border border-orange-100 rounded-full"
                    />
                    <div className="xl:px-4 xl:py-2 px-3 py-1.5 ml-2 rounded-xl bg-gray-200 text-gray-800">
                      <div className="flex space-x-1 items-center h-5">
                        <span
                          className="animate-bounce xl:w-2 xl:h-2 w-1.5 h-1.5 bg-gray-500 rounded-full"
                          style={{ animationDelay: "0ms" }}></span>
                        <span
                          className="animate-bounce xl:w-2 xl:h-2 w-1.5 h-1.5 bg-gray-500 rounded-full"
                          style={{ animationDelay: "100ms" }}></span>
                        <span
                          className="animate-bounce xl:w-2 xl:h-2 w-1.5 h-1.5 bg-gray-500 rounded-full"
                          style={{ animationDelay: "200ms" }}></span>
                      </div>
                    </div>
                  </div>
                )}
                <div ref={chatEndRef} />
              </div>
            )}
          </div>

          <div className="border-gray rounded-2xl w-full p-2">
            <div>
              <TextArea
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder={t("enter.message")}
                onKeyDown={handleKeyDown}
                style={{ boxShadow: "none", borderColor: "inherit" }}
                autoSize={{ minRows: 2, maxRows: 5 }}
                className="mr-2 xl:text-base text-xs !border-none"
              />
              <div className="w-full flex justify-end">
                <button
                  className="ml-2 text-white bg-primary hover py-2 px-3.5 xl:px-3 rounded-full "
                  onClick={() => handleSend()}
                  disabled={!inputValue.trim()}
                  style={{ opacity: !inputValue.trim() ? 0.5 : 1 }}>
                  <SendOutlined className="size-3 xl:size-auto" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div
        className={`transition-all duration-500 ease-in-out ${
          !collapsed ? "xl:w-[47%] w-[0%]" : "w-[0%]"
        }`}>
        {showToggleButton && (
          <ToggleCollapsedButton onClick={() => setCollapsed(false)} />
        )}

        <SlidePanel
          collapsed={collapsed}
          setCollapsed={setCollapsed}
          items={items}
          activeKey={activeKey}
          onTabChange={handleChange}
        />
      </div>
    </div>
  );
};

export default AICanvas;
