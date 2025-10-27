import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { conversationVI, conversationEN } from "@/data/AI-data";
import { motion } from "framer-motion";
import avatar from "@/assets/AIContent/loadingGenerate.gif";
import { SendHorizontal } from "lucide-react";
import Header from "@/components/Common/Header/Header";

const ChatBox = ({
  onNext,
  onCharCountChange,
  onFinish,
}: {
  onNext: () => void;
  onCharCountChange: (count: number) => void;
  onFinish: (data: { formatted: string; raw: string[] }) => void;
}) => {
  const { t, i18n } = useTranslation();
  const conversation = i18n.language === "vi" ? conversationVI : conversationEN;

  const [currentStep, setCurrentStep] = useState(0);
  const [messages, setMessages] = useState<
    {
      sender: "bot" | "user";
      text: string;
    }[]
  >([{ sender: "bot", text: conversation[0].question }]);
  const [userAnswers, setUserAnswers] = useState<string[]>([]);

  const [customAnswer, setCustomAnswer] = useState("");

  const chatEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
    onCharCountChange(userAnswers.join("").length);
  }, [messages]);

  const handleOptionClick = (option: string) => {
    const nextStep = currentStep + 1;
    const newMessages = [
      ...messages,
      { sender: "user" as "bot" | "user", text: option },
    ];
    setUserAnswers([...userAnswers, option]);

    if (nextStep < conversation.length) {
      newMessages.push({
        sender: "bot",
        text: conversation[nextStep].question,
      });
    }

    setMessages(newMessages);
    setCurrentStep(nextStep);
  };

  const handleSendCustomAnswer = () => {
    if (customAnswer.trim()) {
      handleOptionClick(customAnswer.trim());
      setCustomAnswer("");
    }
  };

  const handleFinish = () => {
    const formatted = conversation.map((step, index) => ({
      question: `Q: ${step.question}`,
      answer: `A: ${userAnswers[index] || ""}`,
    }));

    const formattedText = formatted
      .map((item) => `${item.question}\n${item.answer}`)
      .join("\n\n");

    onFinish({
      formatted: formattedText,
      raw: userAnswers,
    });

    onNext();
  };

  return (
    <div>
      <div>
        <Header left={t("create.a.marketing.plan")} />
        <div className="xl:w-[80%] w-[91%] pr-6 h-1.5 border-gray rounded-full overflow-hidden fixed z-100 bg-white">
          <div
            className="h-full bg-primary rounded-full transition-all duration-500"
            style={{
              width: `${(userAnswers.length / conversation.length) * 110}%`,
            }}></div>
        </div>
      </div>

      <div className="mx-auto flex flex-col xl:gap-3 mt-7">
        <div className="flex flex-col gap-3">
          {messages.map((msg, index) => (
            <div
              key={index}
              className={`flex ${
                msg.sender === "bot" ? " justify-start" : "justify-end "
              }`}>
              {msg.sender === "bot" && (
                <img
                  src={avatar} // hoặc thay bằng biến `assets.botAvatar`
                  alt="Bot avatar"
                  className="xl:size-10 size-7 mt-1 ml-2 border border-orange-100 rounded-full"
                />
              )}
              <div
                className={`xl:px-4 xl:py-2 px-3 py-1.5 rounded-xl max-w-xs  ${
                  msg.sender === "bot"
                    ? "bg-gray-200 text-black ml-2 xl:mt-2 xl:text-base text-sm"
                    : "bg-[#FE881C] !text-white mr-0.5 xl:text-base text-sm"
                }`}>
                {t(msg.text)}
              </div>
            </div>
          ))}
          <div ref={chatEndRef} />
        </div>

        {currentStep < conversation.length ? (
          <>
            <div className="flex gap-3 flex-wrap justify-end xl:mt-2">
              {conversation[currentStep].options.map((option, i) => {
                const isOther =
                  option.toLowerCase() === "others" ||
                  option.toLowerCase() === "khác" ||
                  option.toLowerCase() === "other";

                return isOther ? (
                  <div className="flex gap-1 w-full" key={i}>
                    <motion.div
                      key={`${currentStep}-${i}`}
                      initial={{ width: 0, opacity: 0 }}
                      animate={{ width: "100%", opacity: 1 }}
                      transition={{ duration: 0.7 }}
                      className="flex gap-1 w-full">
                      <input
                        type="text"
                        value={customAnswer}
                        onChange={(e) => setCustomAnswer(e.target.value)}
                        className="border border-orange-600 rounded-md px-4 xl:py-2 w-full"
                      />
                      <button
                        onClick={handleSendCustomAnswer}
                        className="bg-primary px-4 py-2 rounded-md hover transition ">
                        <SendHorizontal size={16} />
                      </button>
                    </motion.div>
                    <div ref={chatEndRef} />
                  </div>
                ) : (
                  <button
                    key={i}
                    onClick={() => handleOptionClick(option)}
                    className="xl:px-4 xl:py-2 px-3 py-1.5 rounded-lg border border-orange-300 hover:bg-orange-200 hover:cursor-pointer transition xl:text-base text-sm">
                    {t(option)}
                  </button>
                );
              })}
            </div>
          </>
        ) : (
          <button
            onClick={handleFinish}
            className="bg-primary flex gap-1.5 py-2 px-5 rounded-lg self-center items-center hover transition xl:text-base text-sm">
            {t("Next")}
          </button>
        )}
      </div>
    </div>
  );
};

export default ChatBox;
