import { Result } from "antd";
import { useTranslation } from "react-i18next";

const NotFound = () => {
  const { t } = useTranslation();

  return <Result status="404" title="404" subTitle={t("404.mess")} />;
};

export default NotFound;
