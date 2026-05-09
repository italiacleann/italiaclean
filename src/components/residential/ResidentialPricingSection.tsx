import { Link } from "react-router-dom";
import { CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

const pricingPlans = [
    {
        title: "One-Time Clean",
        description: "Perfect for special occasions or when you need a fresh start",
        features: ["Complete house cleaning", "All rooms and areas", "Eco-friendly products", "Satisfaction guarantee"],
        cta: "See Pricing",
        popular: false,
    },
    {
        title: "Regular Weekly",
        description: "The ultimate convenience - your home always guest-ready",
        features: ["Weekly scheduled visits", "Consistent cleaning team", "Priority booking", "15% discount"],
        cta: "See Pricing",
        popular: true,
    },
    {
        title: "Fortnightly Service",
        description: "Perfect balance of cleanliness and affordability",
        features: ["Every two weeks", "Deep clean focus", "Flexible rescheduling", "10% discount"],
        cta: "See Pricing",
        popular: false,
    },
];

const ResidentialPricingSection = () => {
    return (
        <section className="py-20 px-4" style={{ backgroundColor: "#eaf3e0" }}>
            <div className="max-w-screen-xl mx-auto">
                <div className="text-center mb-12">
                    <h2
                        className="font-extrabold mb-3"
                        style={{
                            fontSize: "clamp(1.8rem, 3.5vw, 2.4rem)",
                            color: "#1F7A63",
                            fontFamily: "'Montserrat', sans-serif",
                        }}
                    >
                        Flexible Cleaning Plans
                    </h2>
                    <p className="text-[1rem] max-w-2xl mx-auto leading-relaxed" style={{ color: "#5a7090" }}>
                        Choose the perfect cleaning schedule that fits your lifestyle and budget
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {pricingPlans.map((plan, index) => (
                        <div
                            key={index}
                            className="p-[3px] rounded-[22px] bg-gradient-to-br from-[#1F7A63] via-[#1F7A63] to-[#1F7A63] shadow-[0_4px_20px_rgba(0,0,0,0.06)] hover:shadow-[0_12px_36px_rgba(0,0,0,0.1)] transition-all duration-300 transform hover:-translate-y-2 relative"
                        >
                            {plan.popular && (
                                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-10">
                                    <span
                                        className="bg-[#1F7A63] text-white px-5 py-1.5 rounded-full text-sm font-bold shadow-lg"
                                        style={{ fontFamily: "'Montserrat', sans-serif", letterSpacing: "1px" }}
                                    >
                                        MOST POPULAR
                                    </span>
                                </div>
                            )}
                            <div className="h-full bg-white rounded-[20px] p-8 flex flex-col">
                                <h3
                                    className="text-[1.5rem] font-bold text-[#1F7A63] mb-3"
                                    style={{ fontFamily: "'Montserrat', sans-serif" }}
                                >
                                    {plan.title}
                                </h3>
                                <p className="text-[0.95rem] text-[#5a7090] mb-6 leading-relaxed flex-grow">{plan.description}</p>
                                <ul className="space-y-4 mb-8">
                                    {plan.features.map((feature, i) => (
                                        <li key={i} className="flex items-start gap-3 text-[#1F7A63] font-medium text-[0.95rem]">
                                            <CheckCircle className="w-5 h-5 flex-shrink-0 mt-0.5" style={{ color: "#1F7A63" }} />
                                            <span>{feature}</span>
                                        </li>
                                    ))}
                                </ul>
                                <Button
                                    asChild
                                    className="w-full font-bold text-[1rem] py-6 shadow-md transition-all duration-300"
                                    style={{
                                        backgroundColor: plan.popular ? "#1F7A63" : "#1F7A63",
                                        color: "white",
                                        borderRadius: "20px 5px 20px 5px",
                                    }}
                                >
                                    <Link to="/get-quote">{plan.cta}</Link>
                                </Button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ResidentialPricingSection;
