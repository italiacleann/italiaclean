import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { SectionHeading } from "@/components/ui/brand";

const homeFaqs = [
  {
    question: "What cleaning services do you offer in Italy?",
    answer:
      "We offer a full range of professional cleaning services including end of lease cleaning, residential house cleaning, commercial cleaning, deep cleaning, carpet steam cleaning, tile & grout cleaning, pressure washing, solar panel cleaning, and window cleaning. All services are available across Italy.",
  },
  {
    question: "Are your cleaners insured and background-checked?",
    answer:
      "Yes. Every cleaner on our team is fully insured, professionally trained, and has undergone a thorough background check. We are also licensed and certified, so you can have peace of mind when we're in your home or business.",
  },
  {
    question: "How do I get a quote for cleaning services?",
    answer:
      "You can get an instant fixed-price quote in under 60 seconds using our online quote calculator � no personal details required upfront. Alternatively, call us on 03148932631 and we'll provide a quote over the phone.",
  },
  {
    question: "Do you use eco-friendly cleaning products?",
    answer:
      "Yes. We use health-first, eco-friendly cleaning products that are safe for children, pets, and the environment. Our products are professional-grade and effective without harsh chemicals.",
  },
  {
    question: "Do you offer same-day or last-minute bookings?",
    answer:
      "We do our best to accommodate same-day and last-minute bookings subject to availability. We operate 7 days a week across Italy. Call us directly on 03148932631 for urgent requests.",
  },
  {
    question: "What areas of Italy do you service?",
    answer:
      "We service all of Italy including major cities such as Rome, Milan, Florence, Venice, Naples, Turin, Bologna, and Palermo. Enter your city in our booking form to confirm availability.",
  },
  {
    question: "Is there a satisfaction guarantee?",
    answer:
      "Yes. We offer a 100% satisfaction guarantee on all our cleaning services. If you're not completely happy with the result, contact us within 24 hours and we'll return to re-clean the affected areas at no extra charge.",
  },
  {
    question: "Do I need to be home during the clean?",
    answer:
      "No, you don't need to be home. Many of our clients provide access via a key, lockbox, or building manager. Our team is fully vetted and trustworthy, so you can feel confident leaving us to work independently.",
  },
];

export function HomeFAQSection() {
  return (
    <section className="py-20 bg-[#F0FAF6] relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[400px] bg-white/50 rounded-full blur-3xl -translate-y-1/2 pointer-events-none" />

      <div className="relative max-w-3xl mx-auto px-4 sm:px-6">
        <SectionHeading
          label="FAQ"
          title="Frequently Asked Questions"
          subtitle="Quick answers to what our Italian customers ask most often."
        />

        <Accordion type="single" collapsible className="space-y-3">
          {homeFaqs.map((faq, i) => (
            <AccordionItem
              key={i}
              value={`home-faq-${i}`}
              className="bg-white rounded-2xl border border-gray-200/70 px-6 shadow-[0_1px_3px_rgba(0,0,0,0.02),0_2px_12px_rgba(0,0,0,0.03)] data-[state=open]:shadow-[0_4px_24px_rgba(0,0,0,0.06)] data-[state=open]:border-[#1F7A63]/20 transition-all duration-300"
            >
              <AccordionTrigger className="text-left font-semibold text-[#1F7A63] hover:no-underline py-5 text-[15px]">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-[#5a7090] leading-[1.7] pb-5 text-[14px]">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
