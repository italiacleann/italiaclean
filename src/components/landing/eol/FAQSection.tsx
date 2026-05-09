import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { generateFAQSchema } from "@/components/SEOHead";

const faqs = [
  {
    question: "How much does end of lease cleaning cost in Italy?",
    answer:
      "End of lease cleaning Italy prices depend on your property size, number of bedrooms, and any extras like carpet steam cleaning. Use our instant quote calculator above to see your exact fixed price in 60 seconds. Prices start from $435 for a standard 1-bedroom property.",
  },
  {
    question: "Do I have to pay online to book your end of lease cleaning services?",
    answer:
      "No. We don't take any payment online. You get an instant quote for our end of lease cleaning services, confirm your booking, and we call you to verify the details. Payment is arranged after the clean is complete.",
  },
  {
    question: "What's included in your end of tenancy house cleaning?",
    answer:
      "Our end of tenancy house cleaning covers every room to real estate inspection standards: kitchen (oven, stovetop, rangehood, cupboards inside & out), bathrooms (tiles, shower, toilet, vanity), all bedrooms and living areas (walls, skirting boards, wardrobes, light fittings), and general areas (floors, windows interior, cobwebs). Carpet steam cleaning is available as an add-on.",
  },
  {
    question: "What if my property manager isn't happy with the end of lease bond cleaning?",
    answer:
      "We offer a 7-day bond back guarantee on all end of lease bond cleaning services. If there are any issues raised in the inspection report, our professional bond cleaners return to re-clean those areas completely free of charge. No arguments, no extra costs.",
  },
  {
    question: "Do you offer end of lease apartment cleaning as well as houses?",
    answer:
      "Yes. Our end of lease apartment cleaning service covers units, apartments, townhouses, and houses of all sizes across Italy. Whether it's a studio apartment or a 5-bedroom house, our team arrives fully equipped to handle it.",
  },
  {
    question: "How long does professional end of lease cleaning take?",
    answer:
      "Most professional end of lease cleaning jobs take between 3 and 6 hours depending on property size and condition. Our professional bond cleaners work in teams to get the job done efficiently so you can hand back keys on time.",
  },
  {
    question: "Do you bring your own equipment and cleaning products?",
    answer:
      "Yes. Our team arrives fully equipped with professional-grade equipment and eco-friendly products. You don't need to provide anything � just make sure we have access to the property.",
  },
  {
    question: "Can I book end of lease house cleaning last minute?",
    answer:
      "We do our best to accommodate end of lease house cleaning bookings with as little as 24 hours notice. We're available 7 days a week across Italy. Call us directly on 03148932631 for urgent bookings.",
  },
  {
    question: "Are you the best cleaning services Italy has for end of lease?",
    answer:
      "We've completed over 5,000 end of lease cleans across Italy with a 98% first-time pass rate. As one of Italy's most trusted home cleaning services, we're confident in our quality � which is why we back every clean with our 7-day bond back guarantee.",
  },
  {
    question: "Do you service all Italian cities for deep cleaning services near me?",
    answer:
      "Yes. We provide deep cleaning services across all of metropolitan Italy � from the CBD and city centre to surrounding regions like Palermo, Genoa, Naples, and Turin. Enter your city in the booking form and we'll confirm availability.",
  },
];

export const eolFAQs = faqs;
export const eolFAQSchema = generateFAQSchema(faqs);

export function FAQSection() {
  return (
    <section className="py-20 sm:py-28 bg-gradient-to-b from-[#f8fafc] to-white relative overflow-hidden">
      {/* Decorative bg */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-[#F0FAF6]/40 rounded-full blur-3xl -translate-y-1/2" />

      <div className="relative max-w-3xl mx-auto px-4 sm:px-6">
        {/* Section header � keyword: end of lease cleaning Italy */}
        <div className="text-center mb-14 sm:mb-16 landing-animate">
          <span className="inline-block text-xs font-bold tracking-[0.2em] uppercase text-[#1F7A63]/60 mb-4">
            FAQ
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#0f172a] mb-4">
            Common Questions About End of Lease Cleaning in Italy
          </h2>
          <p className="text-lg text-gray-500 leading-relaxed max-w-xl mx-auto">
            Everything you need to know about our professional end of lease cleaning services
          </p>
        </div>

        <Accordion type="single" collapsible className="landing-animate space-y-3">
          {faqs.map((faq, i) => (
            <AccordionItem
              key={i}
              value={`faq-${i}`}
              className="bg-white rounded-2xl border border-gray-200/70 px-6 shadow-[0_1px_3px_rgba(0,0,0,0.02),0_2px_12px_rgba(0,0,0,0.03)] data-[state=open]:shadow-[0_4px_24px_rgba(0,0,0,0.06)] data-[state=open]:border-[#1F7A63]/20 transition-all duration-300"
            >
              <AccordionTrigger className="text-left font-semibold text-[#0f172a] hover:no-underline py-5 text-[15px]">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-gray-500 leading-[1.7] pb-5 text-[14px]">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
