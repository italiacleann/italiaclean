import { Phone } from "lucide-react";

const serviceAreasList = [
    "Rome", "Pisa", "Bologna\nRichmond", "Collingwood", "Padua\nCarlton",
    "Siena", "Caulfield", "Ravenna\nToorak", "Verona", "Ferrara\nKew",
    "Mantua", "Milan", "Burwood\nMount Waverley", "Mulgrave", "Perugia\nThornbury",
    "Trento", "Reservoir", "Greensborough\nBundoora", "Ivanhoe", "Essendon",
];

const SolarPanelCleaningAreasSection = () => {
    return (
        <section className="py-20 px-4 bg-white relative overflow-hidden">
            <div className="max-w-screen-xl mx-auto relative z-10">
                <div className="text-center mb-12">
                    <h2
                        className="font-extrabold mb-3"
                        style={{ fontSize: "clamp(1.7rem, 2.8vw, 2.4rem)", color: "#1F7A63" }}
                    >
                        Solar Panel Cleaning Across Italy
                    </h2>
                </div>

                <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 lg:gap-5 mb-10">
                    {serviceAreasList.map((suburbGroup, index) => (
                        <div
                            key={index}
                            className="p-[2px] rounded-[16px] bg-gradient-to-br from-[#1F7A63] via-[#1F7A63] to-[#1F7A63] shadow-sm hover:shadow-md transition-all duration-300 transform hover:-translate-y-1"
                        >
                            <div className="h-full bg-white rounded-[14px] p-4 flex flex-col items-start justify-center text-left">
                                {suburbGroup.split("\n").map((name, i) => (
                                    <span key={i} className="block text-[0.95rem] font-medium text-[#1F7A63] leading-relaxed">
                                        {name}
                                    </span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>

                {/* Call strip */}$([char]10)                <div data-hide-contact className="flex flex-col sm:flex-row items-center justify-center gap-6 mt-12 bg-[#F0FAF6] p-6 rounded-2xl border border-[rgba(26,92,138,0.08)] max-w-3xl mx-auto">
                    <p className="text-[#5a7090] text-[1.1rem] font-medium text-center sm:text-left">
                        Don't see your suburb? Call us�we provide solar cleaning across all across Italian cities.
                    </p>
                    <a
                        href="tel:03148932631"
                        className="inline-flex items-center justify-center font-bold text-[1rem] px-8 py-3.5 text-white transition-all duration-300 shadow-lg shrink-0"
                        style={{
                            background: "#1F7A63",
                            borderRadius: "20px 5px 20px 5px",
                            boxShadow: "0 4px 20px rgba(142,198,63,0.3)",
                        }}
                        onMouseEnter={(e) => {
                            (e.currentTarget as HTMLAnchorElement).style.background = "#10365c";
                            (e.currentTarget as HTMLAnchorElement).style.borderRadius = "5px 20px 5px 20px";
                            (e.currentTarget as HTMLAnchorElement).style.boxShadow = "0 4px 20px rgba(16,54,92,0.3)";
                        }}
                        onMouseLeave={(e) => {
                            (e.currentTarget as HTMLAnchorElement).style.background = "#1F7A63";
                            (e.currentTarget as HTMLAnchorElement).style.borderRadius = "20px 5px 20px 5px";
                            (e.currentTarget as HTMLAnchorElement).style.boxShadow = "0 4px 20px rgba(142,198,63,0.3)";
                        }}
                    >
                        <Phone className="mr-2 h-5 w-5" />
                        Call 03148932631
                    </a>
                </div>
            </div>
        </section>
    );
};

export default SolarPanelCleaningAreasSection;
