import { useSettings } from "../context/SettingsContext";

const PreviewCard = () => {
  const { theme, language } = useSettings();

  return (
    <div className="card">
      <p>Current Theme: {theme}</p>
      <p>Current Language: {language}</p>

      <p>
        {language === "en"
          ? "This is your preference preview."
          : "นี่คือตัวอย่างการตั้งค่า"}
      </p>
    </div>
  );
};

export default PreviewCard;
