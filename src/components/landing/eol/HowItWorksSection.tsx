import { DollarSign, CalendarCheck, SmilePlus } from "lucide-react";

const steps = [
  {
    num: 1,
    icon: DollarSign,
    title: "Get Your Instant Price",
    description:
      "Tell us your property type and details below — your price appears in real time. No waiting, no callbacks.",
  },
  {
    num: 2,
    icon: CalendarCheck,
    title: "We Confirm & Schedule",
    description:
      "We'll give you a quick confirmation call to lock in your preferred date and time.",
  },
  {
    num: 3,
    icon: SmilePlus,
    title: "Move Out Stress-Free",
    description:
      "Our expert team handles everything on the real estate checklist — your full bond back, guaranteed.",
  },
];

export function HowItWorksSection() {
  return (
    <section className="py-20 sm:py-28 bg-gradient-to-b from-white via-white to-gray-50/50 overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Section header */}
        <div className="text-center mb-16 sm:mb-20 landing-animate">
          <span className="inline-block text-xs font-bold tracking-[0.2em] uppercase text-[#1F7A63]/60 mb-4">
            Simple Process
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#0f172a] mb-4">
            How It Works
          </h2>
          <p className="text-lg text-gray-500 leading-relaxed max-w-xl mx-auto">
            Three simple steps to a spotless handover
          </p>
        </div>

        <div className="relative grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
          {/* Connecting line (desktop) */}
          <div className="hidden md:block absolute top-[52px] left-[20%] right-[20%] h-[2px]">
            <div className="h-full bg-gradient-to-r from-[#1F7A63]/0 via-[#1F7A63]/25 to-[#1F7A63]/0 rounded-full" />
          </div>

          {steps.map((step) => (
            <div
              key={step.num}
              className={`landing-animate landing-stagger-${step.num} relative flex flex-col items-center text-center`}
            >
              {/* Outer ring */}
              <div className="relative z-10 mb-7">
                <div className="absolute inset-0 -m-2 rounded-full bg-[#1F7A63]/8" />
                <div className="relative flex items-center justify-center w-[72px] h-[72px] rounded-full bg-gradient-to-br from-[#1F7A63] to-[#1F7A63] text-white shadow-xl shadow-[#1F7A63]/20">
                  <step.icon className="h-7 w-7" />
                </div>
                {/* Step number badge */}
                <div className="absolute -top-1 -right-1 w-6 h-6 rounded-full bg-[#FFC857] text-[11px] font-bold text-black flex items-center justify-center shadow-lg">
                  {step.num}
                </div>
              </div>

              <h3 className="text-xl font-bold text-[#0f172a] mb-2.5">
                {step.title}
              </h3>
              <p className="text-gray-500 leading-relaxed max-w-[280px] text-[15px]">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
