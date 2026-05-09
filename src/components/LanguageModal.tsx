import { useState, useEffect } from "react";
import { useLanguage } from "@/contexts/LanguageContext";

const LanguageModal = () => {
  const { setLang } = useLanguage();
  const [visible, setVisible] = useState(false);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    if (!localStorage.getItem("fp_lang")) {
      setVisible(true);
    }
  }, []);

  const select = (lang: "en" | "it") => {
    setLeaving(true);
    setTimeout(() => {
      setLang(lang);
      setVisible(false);
    }, 300);
  };

  if (!visible) return null;

  return (
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center px-4"
      style={{
        background: "rgba(10, 18, 10, 0.85)",
        backdropFilter: "blur(12px)",
        opacity: leaving ? 0 : 1,
        transition: "opacity 0.3s ease",
      }}
    >
      <div
        className="w-full max-w-md rounded-[28px] overflow-hidden"
        style={{
          background: "linear-gradient(160deg, #ffffff 0%, #F0FAF6 100%)",
          boxShadow: "0 32px 80px rgba(0,0,0,0.35)",
          transform: leaving ? "scale(0.95)" : "scale(1)",
          transition: "transform 0.3s ease",
        }}
      >
        {/* Header strip */}
        <div
          className="px-8 pt-8 pb-6 text-center"
          style={{ background: "linear-gradient(135deg, #1F7A63 0%, #1F7A63 100%)" }}
        >
          <img
            src="/logo.png"
            alt="Italia Clean"
            className="h-14 object-contain mx-auto mb-4"
          />
          <h2
            className="font-extrabold text-[1.5rem] leading-tight"
            style={{ color: "#FFC857" }}
          >
            Welcome to Italia Clean
          </h2>
          <p className="text-[0.85rem] mt-1" style={{ color: "rgba(255,255,255,0.65)" }}>
            Benvenuto su Italia Clean
          </p>
        </div>

        {/* Body */}
        <div className="px-8 py-7 text-center">
          <p className="font-semibold text-[1rem] mb-1" style={{ color: "#1F7A63" }}>
            Choose your language
          </p>
          <p className="text-[0.82rem] mb-7" style={{ color: "#5a7090" }}>
            Scegli la tua lingua
          </p>

          <div className="grid grid-cols-2 gap-4">
            {/* English */}
            <button
              onClick={() => select("en")}
              className="group relative flex flex-col items-center gap-3 p-5 rounded-[18px] transition-all duration-200 hover:-translate-y-1"
              style={{
                background: "rgba(31,61,43,0.06)",
                border: "2px solid rgba(31,61,43,0.12)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "#1F7A63";
                e.currentTarget.style.borderColor = "#1F7A63";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "rgba(31,61,43,0.06)";
                e.currentTarget.style.borderColor = "rgba(31,61,43,0.12)";
              }}
            >
              <span className="text-[2.5rem] leading-none">🇬🇧</span>
              <div>
                <div
                  className="font-bold text-[0.95rem] group-hover:text-white transition-colors"
                  style={{ color: "#1F7A63" }}
                >
                  English
                </div>
                <div
                  className="text-[0.72rem] group-hover:text-white/70 transition-colors"
                  style={{ color: "#5a7090" }}
                >
                  Continue in English
                </div>
              </div>
            </button>

            {/* Italian */}
            <button
              onClick={() => select("it")}
              className="group relative flex flex-col items-center gap-3 p-5 rounded-[18px] transition-all duration-200 hover:-translate-y-1"
              style={{
                background: "rgba(200,169,106,0.08)",
                border: "2px solid rgba(200,169,106,0.2)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "#FFC857";
                e.currentTarget.style.borderColor = "#FFC857";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "rgba(200,169,106,0.08)";
                e.currentTarget.style.borderColor = "rgba(200,169,106,0.2)";
              }}
            >
              <span className="text-[2.5rem] leading-none">🇮🇹</span>
              <div>
                <div
                  className="font-bold text-[0.95rem] group-hover:text-white transition-colors"
                  style={{ color: "#1F7A63" }}
                >
                  Italiano
                </div>
                <div
                  className="text-[0.72rem] group-hover:text-white/70 transition-colors"
                  style={{ color: "#5a7090" }}
                >
                  Continua in Italiano
                </div>
              </div>
            </button>
          </div>

          <p className="text-[0.72rem] mt-6" style={{ color: "rgba(90,112,144,0.6)" }}>
            You can change this anytime · Puoi cambiarlo in qualsiasi momento
          </p>
        </div>
      </div>
    </div>
  );
};

export default LanguageModal;
