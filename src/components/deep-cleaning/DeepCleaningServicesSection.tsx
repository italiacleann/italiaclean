import { Building2, Store, Briefcase } from "lucide-react";

const businessServices = [
    {
        name: "Office Deep Clean",
        description: "Comprehensive deep cleaning for office spaces with minimal disruption to business operations",
        icon: Building2,
    },
    {
        name: "Retail Space Deep Clean",
        description: "Intensive cleaning for retail environments to create a spotless, welcoming space for customers",
        icon: Store,
    },
    {
        name: "Workspace Sanitization",
        description: "Deep sanitization of workspaces including desks, high-touch surfaces, and equipment",
        icon: Briefcase,
    },
];

const DeepCleaningServicesSection = () => {
    return (
        <section className="py-16 px-4 bg-gray-50">
            <div className="max-w-screen-xl mx-auto">
                <h2
                    className="text-center mb-12"
                    style={{
                        fontFamily: "'Montserrat', sans-serif",
                        fontSize: "clamp(1.8rem, 3.5vw, 2.4rem)",
                        fontWeight: 600,
                        color: "#1F7A63",
                    }}
                >
                    Business Cleaning Services
                </h2>
                <div className="grid md:grid-cols-3 gap-8">
                    {businessServices.map((service, index) => {
                        const IconComponent = service.icon;
                        return (
                            <div
                                key={index}
                                className="p-[3px] rounded-[20px] bg-gradient-to-br from-[#1F7A63] via-[#1F7A63] to-[#1F7A63] shadow-xl transition-transform duration-300 hover:-translate-y-2 group"
                            >
                                <div className="w-full h-full rounded-[17px] bg-white p-8 flex flex-col">
                                    <div className="w-14 h-14 rounded-full mb-5 flex items-center justify-center bg-[#F0FAF6] border border-[rgba(26,92,138,0.08)] transition-transform duration-300 group-hover:scale-110">
                                        <IconComponent size={26} className="text-[#1F7A63]" />
                                    </div>
                                    <h3
                                        className="mb-3"
                                        style={{
                                            fontFamily: "'Montserrat', sans-serif",
                                            fontSize: "1.15rem",
                                            fontWeight: 600,
                                            color: "#1F7A63",
                                        }}
                                    >
                                        {service.name}
                                    </h3>
                                    <p
                                        style={{
                                            fontFamily: "'Roboto', sans-serif",
                                            fontSize: "0.92rem",
                                            lineHeight: "1.7",
                                            color: "#5a7090",
                                        }}
                                    >
                                        {service.description}
                                    </p>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default DeepCleaningServicesSection;
