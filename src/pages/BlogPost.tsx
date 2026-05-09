import { Link, useParams } from "react-router-dom";
import { Calendar, Clock, User, ArrowLeft, CheckCircle, Phone, Sparkles, BookOpen, ArrowRight } from "lucide-react";
import { SEOHead } from "@/components/SEOHead";
import { blogPosting, breadcrumbList, organization } from "@/lib/schemas";

const toIsoDate = (s: string) => {
  const d = new Date(s);
  return isNaN(d.getTime()) ? new Date().toISOString() : d.toISOString();
};

const BlogPost = () => {
  const { slug } = useParams();

  const blogPosts = {
    "ultimate-guide-end-of-lease-cleaning": {
      title: "Ultimate Guide to End of Lease Cleaning: Get Your Bond Back",
      category: "End of Lease",
      readTime: "8 min read",
      date: "December 15, 2024",
      author: "Italia Clean Team",
      image: "/Deep Cleaning.webp",
      content: {
        introduction: "Moving out of a rental property can be stressful enough without worrying about your bond. With the average rental bond in Italy being $2,000-$4,000, getting it back in full should be your top priority. This comprehensive guide will show you exactly what property managers and landlords look for during their final inspection.",
        sections: [
          {
            title: "What is End of Lease Cleaning?",
            content: "End of lease cleaning, also known as bond cleaning or exit cleaning, is a thorough deep clean of your rental property before you move out. It's designed to return the property to the same condition it was in when you moved in (minus fair wear and tear). This cleaning goes far beyond your regular weekly cleaning routine."
          },
          {
            title: "Legal Requirements in Italy",
            content: "Under Victorian tenancy laws, tenants must leave the property in a 'reasonably clean condition'. This means you're legally required to clean the property to a professional standard. Failure to do so can result in deductions from your bond to cover professional cleaning costs."
          },
          {
            title: "The Complete End of Lease Cleaning Checklist",
            content: "Here's your room-by-room checklist to ensure nothing is missed:",
            subsections: [
              {
                title: "Kitchen",
                items: [
                  "Clean inside and outside of all appliances (oven, stovetop, refrigerator, dishwasher)",
                  "Degrease range hood and filters",
                  "Clean all cupboards inside and out",
                  "Scrub sink and polish taps",
                  "Clean tiles and remove any grout staining",
                  "Mop floors and clean skirting boards"
                ]
              },
              {
                title: "Bathrooms",
                items: [
                  "Remove soap scum from shower screens and tiles",
                  "Clean and disinfect toilet thoroughly",
                  "Polish mirrors and chrome fixtures",
                  "Clean exhaust fans",
                  "Scrub grout and remove mold",
                  "Clean vanity inside and out"
                ]
              },
              {
                title: "Living Areas & Bedrooms",
                items: [
                  "Professional carpet cleaning (if carpeted)",
                  "Wash walls and remove scuff marks",
                  "Clean all windows inside and out",
                  "Dust ceiling fans and light fixtures",
                  "Clean air conditioning vents",
                  "Vacuum and mop all floors"
                ]
              },
              {
                title: "Outdoor Areas",
                items: [
                  "Sweep and wash balconies/patios",
                  "Clean outdoor furniture if included",
                  "Remove cobwebs from eaves",
                  "Clean garage floors",
                  "Ensure gardens are tidy (if required)"
                ]
              }
            ]
          },
          {
            title: "Common Mistakes That Cost Bonds",
            content: "Avoid these costly mistakes that frequently result in bond deductions:",
            items: [
              "Not cleaning inside appliances thoroughly",
              "Missing ceiling fans and light fixtures",
              "Ignoring wall marks and scuffs",
              "Inadequate carpet cleaning",
              "Forgetting window tracks and sills",
              "Not removing all personal items and rubbish"
            ]
          },
          {
            title: "DIY vs Professional Cleaning",
            content: "While you can attempt end of lease cleaning yourself, consider these factors: Professional cleaners have commercial-grade equipment, know exactly what property managers look for, and often provide guarantees. The cost of professional cleaning (typically $300-$800) is usually much less than potential bond deductions."
          },
          {
            title: "What Property Managers Really Look For",
            content: "Based on our 12+ years of experience, property managers pay special attention to: Kitchen appliances (especially oven interiors), bathroom grout and mold, carpet stains and odors, wall marks and scratches, and overall property presentation."
          }
        ],
        conclusion: "Getting your bond back doesn't have to be stressful. With proper planning and attention to detail, you can ensure your property meets the required standards. Remember, investing in professional end of lease cleaning often saves money in the long run and guarantees your bond return."
      }
    },
    "carpet-cleaning-guide-Italy": {
      title: "Professional Carpet Cleaning vs DIY: What Italy Homeowners Need to Know",
      category: "Carpet Cleaning",
      readTime: "6 min read",
      date: "December 12, 2024",
      author: "Italia Clean Team",
      image: "/Carpet steam clean.webp",
      content: {
        introduction: "Your carpets are one of the largest investments in your home, yet they're also the most neglected when it comes to proper maintenance. With Italy's unique climate and lifestyle, understanding the difference between DIY and professional carpet cleaning can save you thousands in replacement costs.",
        sections: [
          {
            title: "Why Italy Carpets Need Special Care",
            content: "Italy's variable weather means carpets face unique challenges. High humidity in summer promotes mold growth, while winter mud and debris get tracked inside. The city's dust and pollution also settle deep into carpet fibers, requiring specialized cleaning techniques."
          },
          {
            title: "DIY Carpet Cleaning: Pros and Cons",
            content: "DIY cleaning can handle surface dirt and small spills, costs less upfront, and allows cleaning on your schedule. However, rental machines lack the power of professional equipment, improper technique can damage carpets, and over-wetting can cause mold issues."
          },
          {
            title: "Professional Carpet Cleaning Benefits",
            content: "Professional services use commercial-grade portable equipment with superior suction power, apply pre-treatment solutions for tough stains, and employ trained technicians who understand different carpet types. This results in deeper cleaning, faster drying times, and extended carpet life."
          },
          {
            title: "Cost Analysis: Investment vs Replacement",
            content: "Professional cleaning costs $150-$400 annually but can extend carpet life by 5-10 years. Replacing carpets costs $15-$50 per square meter. Regular professional cleaning is significantly more economical than premature replacement."
          },
          {
            title: "Health Benefits of Professional Cleaning",
            content: "Professional cleaning removes allergens, dust mites, and bacteria that regular vacuuming can't reach. This is especially important for families with allergies, asthma, or young children who spend time on carpets."
          }
        ],
        conclusion: "While DIY cleaning has its place for maintenance, professional carpet cleaning is an investment in your home's health, appearance, and value. For Italy homeowners, annual professional cleaning combined with regular vacuuming provides the best results."
      }
    },
    "solar-panel-cleaning-efficiency": {
      title: "Solar Panel Cleaning: Boost Your Energy Efficiency by 25%",
      category: "Solar Panel",
      readTime: "5 min read",
      date: "December 10, 2024",
      author: "Italia Clean Team",
      image: "/solar panel cleaning.webp",
      content: {
        introduction: "With over 3 million Australian households now using solar power, maintaining peak efficiency is crucial for maximizing your investment. Dirty solar panels can reduce energy output by up to 25%, costing the average Italy household $200-$500 annually in lost energy production.",
        sections: [
          {
            title: "How Dirt Affects Solar Panel Performance",
            content: "Solar panels work by converting sunlight into electricity. When dirt, dust, bird droppings, or pollen accumulate on the surface, they block sunlight from reaching the photovoltaic cells. Even a thin layer of dust can significantly reduce efficiency."
          },
          {
            title: "Italy's Unique Solar Panel Challenges",
            content: "Italy's environment presents specific challenges for solar panels: frequent storms deposit dust and debris, birds commonly nest under panels, autumn leaves and tree sap accumulate, and air pollution settles on surfaces."
          },
          {
            title: "Signs Your Solar Panels Need Cleaning",
            content: "Monitor your energy production dashboard for declining output, visually inspect for obvious dirt or debris, check for bird droppings or nesting materials, and notice any shading from accumulated grime."
          },
          {
            title: "DIY vs Professional Solar Panel Cleaning",
            content: "While you can clean accessible ground-mounted panels yourself, roof-mounted systems require professional cleaning for safety. Professionals have proper equipment, use appropriate cleaning solutions, and can identify potential issues during cleaning."
          },
          {
            title: "Cleaning Frequency and Maintenance",
            content: "In Italy's climate, panels should be cleaned every 3-6 months. More frequent cleaning may be needed if you live near construction, heavy traffic, or have overhanging trees. Regular cleaning maintains optimal efficiency year-round."
          }
        ],
        conclusion: "Regular solar panel cleaning is a simple investment that pays for itself through increased energy production. With professional cleaning costing $150-$300 but potentially saving hundreds annually, it's one of the best home maintenance investments you can make."
      }
    },
    "deep-cleaning-checklist-spring": {
      title: "Spring Deep Cleaning Checklist: Room by Room Guide",
      category: "Deep Cleaning",
      readTime: "10 min read",
      date: "December 8, 2024",
      author: "Italia Clean Team",
      image: "/House Cleaning.webp",
      content: {
        introduction: "Spring is the perfect time to refresh your home with a thorough deep clean. After months of closed windows and indoor living, your home needs more than just surface cleaning. This comprehensive guide will help you tackle every room systematically for a truly spotless result.",
        sections: [
          {
            title: "Why Spring Deep Cleaning Matters",
            content: "Winter leaves homes with accumulated dust, stale air, and hidden grime. Spring deep cleaning removes allergens built up over months, refreshes your living space, and prepares your home for the warmer months ahead. It's also the perfect time to declutter and organize."
          },
          {
            title: "Essential Supplies and Equipment",
            content: "Before starting, gather quality cleaning supplies: microfiber cloths, all-purpose cleaners, glass cleaner, disinfectant, vacuum with attachments, mop and bucket, scrub brushes, and trash bags. Having everything ready makes the process more efficient."
          },
          {
            title: "Kitchen Deep Clean",
            content: "Start with appliances - clean inside refrigerator, scrub oven interior, descale coffee machine. Deep clean cabinets inside and out, organize pantry, clean range hood filters, and scrub grout. Don't forget to clean behind appliances and wash curtains or blinds.",
            items: [
              "Empty and clean refrigerator and freezer",
              "Deep clean oven, stovetop, and microwave",
              "Wash all cabinet fronts and interiors",
              "Organize and clean pantry shelves",
              "Clean and degrease range hood",
              "Scrub backsplash tiles and grout",
              "Wash or replace curtains and blinds"
            ]
          },
          {
            title: "Bathroom Renovation",
            content: "Bathrooms require special attention to prevent mold and maintain hygiene. Deep clean all surfaces, replace worn items, and ensure proper ventilation.",
            items: [
              "Remove and wash shower curtains",
              "Deep clean grout and re-seal if needed",
              "Descale showerheads and faucets",
              "Clean exhaust fans thoroughly",
              "Organize medicine cabinets",
              "Replace old towels and bath mats",
              "Clean and disinfect toilet completely"
            ]
          },
          {
            title: "Living Areas and Bedrooms",
            content: "Focus on areas where you spend the most time. Deep clean carpets, wash walls, and refresh soft furnishings for a completely renewed feel.",
            items: [
              "Wash or dry clean curtains and drapes",
              "Deep clean carpets and rugs",
              "Wipe down all walls and baseboards",
              "Clean light fixtures and ceiling fans",
              "Organize closets and wardrobes",
              "Flip and vacuum mattresses",
              "Clean windows inside and out"
            ]
          }
        ],
        conclusion: "Spring deep cleaning is an investment in your home's health and your family's wellbeing. Take it room by room, and don't rush the process. The result will be a fresh, clean home that feels like new. Consider hiring professionals for carpets and windows to ensure the best results."
      }
    },
    "commercial-cleaning-productivity": {
      title: "How Clean Offices Boost Employee Productivity by 12%",
      category: "Commercial",
      readTime: "7 min read",
      date: "December 5, 2024",
      author: "Italia Clean Team",
      image: "/Commercial cleaning.webp",
      content: {
        introduction: "Studies consistently show that clean work environments significantly impact employee performance, health, and satisfaction. Research indicates that employees in clean offices are 12% more productive than those in cluttered or dirty workspaces. For Italian businesses, this translates to real bottom-line benefits.",
        sections: [
          {
            title: "The Science Behind Cleanliness and Productivity",
            content: "Clean environments reduce stress hormones, improve cognitive function, and enhance focus. When employees aren't distracted by clutter or concerned about hygiene, they can dedicate full attention to their work. Clean air also means fewer sick days and better overall health."
          },
          {
            title: "Key Areas That Impact Productivity",
            content: "Certain areas have more impact on productivity than others. Clean restrooms affect employee satisfaction dramatically, organized common areas promote collaboration, and dust-free workstations reduce allergies and distractions.",
            items: [
              "Reception areas create first impressions",
              "Restrooms affect employee satisfaction",
              "Kitchen areas promote team interaction",
              "Workstations need dust-free environments",
              "Meeting rooms require professional appearance",
              "Common areas influence company culture"
            ]
          },
          {
            title: "Professional vs In-House Cleaning",
            content: "While some businesses rely on employees for basic cleaning, professional services provide consistent results, use proper equipment and chemicals, and free up employees to focus on their core responsibilities. The ROI is typically positive within months."
          },
          {
            title: "Creating a Cleaning Schedule",
            content: "Different areas require different cleaning frequencies. High-traffic areas need daily attention, while specialized deep cleaning can be weekly or monthly. A professional cleaning service can customize schedules based on your business needs and budget."
          },
          {
            title: "Italy Office Cleaning Considerations",
            content: "Italy's weather brings unique challenges - rain means more tracked dirt, seasonal allergies require extra attention to dust removal, and the CBD's pollution means windows need frequent cleaning. Professional cleaners understand these local factors."
          }
        ],
        conclusion: "Investing in professional commercial cleaning isn't just about appearance - it's about creating an environment where employees can thrive. With productivity increases of 12% and reduced sick days, professional cleaning quickly pays for itself while creating a better workplace for everyone."
      }
    },
    "tile-grout-restoration-guide": {
      title: "Tile and Grout Restoration: From Dingy to Sparkling",
      category: "Tile & Grout",
      readTime: "6 min read",
      date: "December 3, 2024",
      author: "Italia Clean Team",
      image: "/Tile&grout.webp",
      content: {
        introduction: "Tile and grout can transform from beautiful to embarrassing surprisingly quickly. What starts as pristine white grout often becomes dark, stained, and unsightly within months. The good news? With proper techniques and professional restoration, your tiles can look brand new again.",
        sections: [
          {
            title: "Why Grout Gets Dirty So Fast",
            content: "Grout is porous and sits below the tile surface, making it a magnet for dirt, soap scum, and moisture. In Italy's humid climate, mold and mildew thrive in these conditions. Regular mopping actually pushes dirt deeper into grout lines."
          },
          {
            title: "Different Tile Types, Different Approaches",
            content: "Ceramic tiles are durable and can handle strong cleaners, porcelain requires gentler treatment to avoid damage, natural stone needs pH-neutral products only, and glass tiles show water spots easily. Each type requires specific cleaning methods."
          },
          {
            title: "Professional Restoration Process",
            content: "Professional restoration involves several steps for optimal results:",
            items: [
              "Pre-treatment with specialized solutions",
              "High-pressure steam cleaning",
              "Grout line scrubbing and extraction",
              "Stain removal treatments",
              "Sealing for future protection",
              "Final polish and inspection"
            ]
          },
          {
            title: "Maintenance Tips for Longevity",
            content: "After professional restoration, proper maintenance extends results significantly. Weekly cleaning with pH-neutral products, immediate spill cleanup, and annual re-sealing keep grout looking new."
          },
          {
            title: "When to Consider Re-grouting",
            content: "Sometimes cleaning isn't enough. If grout is cracked, missing, or permanently stained, re-grouting may be necessary. Professional assessment can determine if restoration or replacement is the better investment."
          },
          {
            title: "Cost vs Value Analysis",
            content: "Professional tile and grout restoration costs significantly less than replacement. While new tiling might cost $30-$80 per square meter, professional cleaning and restoration typically costs $15-$25 per square meter."
          }
        ],
        conclusion: "Don't let dingy grout make your beautiful tiles look dated. Professional restoration can return your surfaces to like-new condition at a fraction of replacement cost. Regular maintenance after restoration ensures your investment lasts for years."
      }
    }
  };

  const post = blogPosts[slug as keyof typeof blogPosts];

  if (!post) {
    return (
      <div
        className="min-h-screen flex items-center justify-center"
        style={{ background: "linear-gradient(135deg, #F0FAF6 0%, #F0EBD8 100%)" }}
      >
        <div className="text-center px-4 py-16">
          <div
            className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full"
            style={{ background: "rgba(142,198,63,0.12)", border: "1px solid rgba(142,198,63,0.3)" }}
          >
            <BookOpen className="w-4 h-4" style={{ color: "#1F7A63" }} />
            <span className="text-xs font-bold uppercase tracking-widest" style={{ color: "#6fa830" }}>404</span>
          </div>
          <h1
            className="mb-4"
            style={{
              fontFamily: "'Montserrat', sans-serif",
              fontSize: "clamp(2rem, 4vw, 3rem)",
              fontWeight: 600,
              color: "#1F7A63",
            }}
          >
            Article Not Found
          </h1>
          <p
            className="mb-8 max-w-sm mx-auto"
            style={{ fontFamily: "'Roboto', sans-serif", color: "#5a7090", lineHeight: "1.7" }}
          >
            The article you're looking for doesn't exist or may have been moved.
          </p>
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 font-bold text-white transition-all duration-300"
            style={{
              background: "#1F7A63",
              borderRadius: "20px 5px 20px 5px",
              padding: "12px 28px",
              fontSize: "0.95rem",
              boxShadow: "0 4px 20px rgba(142,198,63,0.35)",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLAnchorElement).style.background = "#10365c";
              (e.currentTarget as HTMLAnchorElement).style.borderRadius = "5px 20px 5px 20px";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLAnchorElement).style.background = "#1F7A63";
              (e.currentTarget as HTMLAnchorElement).style.borderRadius = "20px 5px 20px 5px";
            }}
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Blog
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <SEOHead
        title={`${post.title} | Italia Clean Cleaning`}
        description={post.content.introduction.slice(0, 158)}
        canonical={`https://www.freshpluscleaning.com.au/blog/${slug}`}
        type="article"
        schema={[
          blogPosting({
            headline: post.title,
            description: post.content.introduction.slice(0, 158),
            url: `/blog/${slug}`,
            image: post.image,
            datePublished: toIsoDate(post.date),
            authorName: post.author,
          }),
          breadcrumbList([
            { name: "Home", url: "/" },
            { name: "Blog", url: "/blog" },
            { name: post.category, url: "/blog" },
            { name: post.title, url: `/blog/${slug}` },
          ]),
          organization(),
        ]}
      />

      {/* -- Article Hero ---------------------------------------- */}
      <section
        className="relative overflow-hidden"
        style={{
          background: "linear-gradient(120deg, rgba(5,18,42,0.99) 0%, rgba(8,28,65,0.97) 60%, #1F7A63 100%)",
          paddingTop: "9rem",
          paddingBottom: "5rem",
        }}
      >
        {/* Decorative ring */}
        <div
          className="absolute top-[15%] right-[6%] w-24 h-24 rounded-full border-4 border-[#1F7A63] opacity-10 animate-pulse"
          style={{ animationDuration: "4s" }}
        />
        {/* Floating blob */}
        <div
          className="absolute bottom-[15%] left-[4%] w-16 h-16 bg-[#FFC857] opacity-8 rounded-[60%_40%_70%_30%]"
          style={{ animation: "float-blob 7s ease-in-out infinite" }}
        />

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6">
          {/* Back link */}
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 mb-8 font-semibold text-sm transition-colors duration-200"
            style={{ color: "rgba(255,255,255,0.65)" }}
            onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = "#1F7A63"; }}
            onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = "rgba(255,255,255,0.65)"; }}
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Blog
          </Link>

          {/* Metadata row */}
          <div className="flex flex-wrap items-center gap-3 mb-5">
            <span
              className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide"
              style={{ background: "#1F7A63", color: "#fff" }}
            >
              {post.category}
            </span>
            <div className="flex items-center gap-2 text-sm" style={{ color: "rgba(255,255,255,0.65)" }}>
              <Calendar className="w-3.5 h-3.5" style={{ color: "#1F7A63" }} />
              <span>{post.date}</span>
            </div>
            <div className="flex items-center gap-2 text-sm" style={{ color: "rgba(255,255,255,0.65)" }}>
              <Clock className="w-3.5 h-3.5" style={{ color: "#1F7A63" }} />
              <span>{post.readTime}</span>
            </div>
          </div>

          {/* Title */}
          <h1
            className="text-white mb-5 leading-tight"
            style={{
              fontFamily: "'Montserrat', sans-serif",
              fontSize: "clamp(1.8rem, 4vw, 3rem)",
              fontWeight: 600,
              letterSpacing: "-0.01em",
            }}
          >
            {post.title}
          </h1>

          {/* Divider */}
          <div className="flex items-center gap-3 mb-5">
            <div style={{ width: 48, height: 2, background: "rgba(255,255,255,0.2)" }} />
            <Sparkles className="w-4 h-4" style={{ color: "#1F7A63" }} />
            <div style={{ width: 48, height: 2, background: "rgba(255,255,255,0.2)" }} />
          </div>

          {/* Author */}
          <div className="flex items-center gap-2" style={{ color: "rgba(255,255,255,0.65)" }}>
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center"
              style={{ background: "rgba(142,198,63,0.2)", border: "1.5px solid rgba(142,198,63,0.4)" }}
            >
              <User className="w-4 h-4" style={{ color: "#1F7A63" }} />
            </div>
            <span className="text-sm font-semibold">By {post.author}</span>
          </div>
        </div>

        {/* Wave bottom divider */}
        <div className="absolute bottom-[-2px] left-0 right-0 z-10" style={{ lineHeight: 0 }}>
          <svg
            viewBox="0 0 1440 80"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            preserveAspectRatio="none"
            style={{ width: "100%", height: 70, display: "block" }}
          >
            <path
              d="M0,40 C180,80 360,0 540,40 C720,80 900,0 1080,40 C1260,80 1380,20 1440,40 L1440,80 L0,80 Z"
              fill="white"
            />
          </svg>
        </div>
      </section>

      {/* -- Featured Image -------------------------------------- */}
      <section className="bg-white px-4 pt-10 pb-0">
        <div className="max-w-4xl mx-auto">
          <div
            className="overflow-hidden rounded-[18px]"
            style={{ boxShadow: "0 12px 48px rgba(0,0,0,0.12)" }}
          >
            <img
              src={post.image}
              alt={post.title}
              className="w-full object-cover"
              style={{ height: "clamp(220px, 40vw, 420px)" }}
            />
          </div>
        </div>
      </section>

      {/* -- Article Content ------------------------------------- */}
      <section className="py-12 px-4 bg-white">
        <div className="max-w-4xl mx-auto">

          {/* Introduction block */}
          <div
            className="mb-10 rounded-r-xl"
            style={{
              borderLeft: "4px solid #1F7A63",
              background: "rgba(142,198,63,0.06)",
              padding: "20px 24px",
            }}
          >
            <p
              style={{
                fontFamily: "'Roboto', sans-serif",
                fontSize: "1.1rem",
                lineHeight: "1.75",
                color: "#1F7A63",
              }}
            >
              {post.content.introduction}
            </p>
          </div>

          {/* Sections */}
          {post.content.sections.map((section: { title: string; content: string; subsections?: { title: string; items: string[] }[]; items?: string[] }, index: number) => (
            <div key={index} className="mb-10">
              <h2
                className="mb-4"
                style={{
                  fontFamily: "'Montserrat', sans-serif",
                  fontSize: "clamp(1.4rem, 2.5vw, 1.8rem)",
                  fontWeight: 600,
                  color: "#1F7A63",
                  lineHeight: "1.2",
                }}
              >
                {section.title}
              </h2>

              <p
                className="mb-5"
                style={{
                  fontFamily: "'Roboto', sans-serif",
                  fontSize: "1rem",
                  lineHeight: "1.75",
                  color: "#4a6080",
                }}
              >
                {section.content}
              </p>

              {/* Subsections � checklist style */}
              {section.subsections && (
                <div className="grid sm:grid-cols-2 gap-4 mt-2">
                  {section.subsections.map((subsection: { title: string; items: string[] }, subIndex: number) => (
                    <div
                      key={subIndex}
                      className="rounded-[16px] p-6"
                      style={{
                        background: "#F0FAF6",
                        border: "1.5px solid rgba(26,92,138,0.08)",
                        boxShadow: "0 4px 16px rgba(0,0,0,0.04)",
                      }}
                    >
                      <h3
                        className="mb-4"
                        style={{
                          fontFamily: "'Montserrat', sans-serif",
                          fontSize: "1.1rem",
                          fontWeight: 600,
                          color: "#1F7A63",
                        }}
                      >
                        {subsection.title}
                      </h3>
                      <ul className="space-y-2">
                        {subsection.items.map((item: string, itemIndex: number) => (
                          <li key={itemIndex} className="flex items-start gap-3">
                            <CheckCircle
                              className="flex-shrink-0 mt-0.5"
                              style={{ width: 16, height: 16, color: "#1F7A63" }}
                            />
                            <span
                              style={{
                                fontFamily: "'Roboto', sans-serif",
                                fontSize: "0.875rem",
                                lineHeight: "1.6",
                                color: "#4a6080",
                              }}
                            >
                              {item}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              )}

              {/* Regular list items */}
              {section.items && (
                <div
                  className="rounded-[16px] p-6 mt-2"
                  style={{
                    background: "#F0FAF6",
                    border: "1.5px solid rgba(26,92,138,0.08)",
                    borderLeft: "4px solid #1F7A63",
                    boxShadow: "0 4px 16px rgba(0,0,0,0.04)",
                  }}
                >
                  <ul className="space-y-3">
                    {section.items.map((item: string, itemIndex: number) => (
                      <li key={itemIndex} className="flex items-start gap-3">
                        <div
                          className="flex-shrink-0 mt-1.5 rounded-full"
                          style={{ width: 8, height: 8, background: "#1F7A63" }}
                        />
                        <span
                          style={{
                            fontFamily: "'Roboto', sans-serif",
                            fontSize: "0.9rem",
                            lineHeight: "1.65",
                            color: "#4a6080",
                          }}
                        >
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ))}

          {/* Conclusion block */}
          <div
            className="rounded-[18px] p-8 mt-4"
            style={{
              background: "linear-gradient(135deg, rgba(142,198,63,0.08) 0%, rgba(26,92,138,0.06) 100%)",
              border: "1.5px solid rgba(142,198,63,0.2)",
            }}
          >
            <h2
              className="mb-4"
              style={{
                fontFamily: "'Montserrat', sans-serif",
                fontSize: "1.5rem",
                fontWeight: 600,
                color: "#1F7A63",
              }}
            >
              Conclusion
            </h2>
            <p
              style={{
                fontFamily: "'Roboto', sans-serif",
                fontSize: "1rem",
                lineHeight: "1.75",
                color: "#4a6080",
              }}
            >
              {post.content.conclusion}
            </p>
          </div>
        </div>
      </section>

      {/* -- CTA Section ----------------------------------------- */}
      <section
        className="py-20 px-4 relative overflow-hidden"
        style={{ background: "linear-gradient(135deg, #1F7A63 0%, #1F7A63 60%, #1F7A63 100%)" }}
      >
        {/* Decorative blobs */}
        <div
          className="absolute top-[-80px] right-[-80px] w-64 h-64 rounded-full pointer-events-none"
          style={{ background: "rgba(142,198,63,0.08)" }}
        />
        <div
          className="absolute bottom-[-60px] left-[-60px] w-48 h-48 rounded-full pointer-events-none"
          style={{ background: "rgba(142,198,63,0.06)" }}
        />

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <div
            className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full"
            style={{ background: "rgba(142,198,63,0.15)", border: "1px solid rgba(142,198,63,0.35)" }}
          >
            <span
              className="text-[0.78rem] font-semibold tracking-widest uppercase"
              style={{ color: "#1F7A63" }}
            >
              {post.category} Services
            </span>
          </div>

          <h2
            className="text-white mb-5"
            style={{
              fontFamily: "'Montserrat', sans-serif",
              fontSize: "clamp(1.8rem, 3vw, 2.4rem)",
              fontWeight: 600,
            }}
          >
            Need Professional {post.category} Services?
          </h2>

          <p
            className="mb-10 max-w-xl mx-auto"
            style={{
              fontFamily: "'Roboto', sans-serif",
              fontSize: "1rem",
              lineHeight: "1.7",
              color: "rgba(255,255,255,0.80)",
            }}
          >
            Get expert advice and professional cleaning services from Italy's trusted cleaning specialists.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/get-quote"
              className="inline-flex items-center justify-center font-bold text-white transition-all duration-300"
              style={{
                background: "#1F7A63",
                borderRadius: "20px 5px 20px 5px",
                padding: "14px 36px",
                fontSize: "1rem",
                boxShadow: "0 6px 24px rgba(142,198,63,0.4)",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.background = "#166B54";
                (e.currentTarget as HTMLAnchorElement).style.borderRadius = "5px 20px 5px 20px";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.background = "#1F7A63";
                (e.currentTarget as HTMLAnchorElement).style.borderRadius = "20px 5px 20px 5px";
              }}
            >
              See Instant Pricing
            </Link>

            <a
              href="tel:03148932631"
              className="inline-flex items-center justify-center font-bold text-white transition-all duration-300"
              style={{
                border: "2px solid rgba(255,255,255,0.55)",
                borderRadius: "20px 5px 20px 5px",
                padding: "14px 36px",
                fontSize: "1rem",
                background: "rgba(255,255,255,0.07)",
                backdropFilter: "blur(8px)",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.background = "rgba(255,255,255,0.16)";
                (e.currentTarget as HTMLAnchorElement).style.borderRadius = "5px 20px 5px 20px";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.background = "rgba(255,255,255,0.07)";
                (e.currentTarget as HTMLAnchorElement).style.borderRadius = "20px 5px 20px 5px";
              }}
            >
              <Phone className="w-5 h-5 mr-2" />
              Call 03148932631
            </a>
          </div>
        </div>
      </section>

      {/* -- Related Articles ------------------------------------ */}
      <section className="py-16 px-4" style={{ background: "#F0FAF6" }}>
        <div className="max-w-4xl mx-auto">
          {/* Section header */}
          <div className="text-center mb-10">
            <div
              className="inline-flex items-center gap-2 mb-4 px-4 py-2 rounded-full"
              style={{ background: "rgba(142,198,63,0.12)", border: "1px solid rgba(142,198,63,0.3)" }}
            >
              <span
                className="text-xs font-bold uppercase tracking-widest"
                style={{ color: "#6fa830" }}
              >
                More Reading
              </span>
            </div>
            <h2
              style={{
                fontFamily: "'Montserrat', sans-serif",
                fontSize: "clamp(1.5rem, 2.5vw, 2rem)",
                fontWeight: 600,
                color: "#1F7A63",
              }}
            >
              Related Articles
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {Object.entries(blogPosts)
              .filter(([key]) => key !== slug)
              .slice(0, 2)
              .map(([key, relatedPost]) => (
                <Link
                  key={key}
                  to={`/blog/${key}`}
                  className="group block transition-all duration-300"
                  style={{
                    background: "#fff",
                    borderRadius: 18,
                    border: "1.5px solid rgba(26,92,138,0.08)",
                    boxShadow: "0 4px 20px rgba(0,0,0,0.06)",
                    overflow: "hidden",
                    textDecoration: "none",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLAnchorElement).style.transform = "translateY(-4px)";
                    (e.currentTarget as HTMLAnchorElement).style.boxShadow = "0 12px 36px rgba(0,0,0,0.12)";
                    (e.currentTarget as HTMLAnchorElement).style.borderColor = "#1F7A63";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLAnchorElement).style.transform = "translateY(0)";
                    (e.currentTarget as HTMLAnchorElement).style.boxShadow = "0 4px 20px rgba(0,0,0,0.06)";
                    (e.currentTarget as HTMLAnchorElement).style.borderColor = "rgba(26,92,138,0.08)";
                  }}
                >
                  {/* Image */}
                  <div className="overflow-hidden" style={{ height: 160 }}>
                    <img
                      src={relatedPost.image}
                      alt={relatedPost.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <span
                      className="inline-block px-3 py-1 rounded-full text-xs font-bold mb-3"
                      style={{ background: "#1F7A63", color: "#fff" }}
                    >
                      {relatedPost.category}
                    </span>

                    <h3
                      className="mb-3 leading-snug group-hover:text-[#1F7A63] transition-colors duration-200"
                      style={{
                        fontFamily: "'Montserrat', sans-serif",
                        fontSize: "1.1rem",
                        fontWeight: 600,
                        color: "#1F7A63",
                      }}
                    >
                      {relatedPost.title}
                    </h3>

                    <div
                      className="flex items-center gap-4 text-xs"
                      style={{ color: "#5a7090" }}
                    >
                      <div className="flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5" style={{ color: "#1F7A63" }} />
                        <span>{relatedPost.readTime}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5" style={{ color: "#1F7A63" }} />
                        <span>{relatedPost.date}</span>
                      </div>
                    </div>

                    <div
                      className="inline-flex items-center gap-1.5 mt-4 font-semibold text-sm"
                      style={{ color: "#1F7A63" }}
                    >
                      Read Article
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </Link>
              ))}
          </div>
        </div>
      </section>

    </div>
  );
};

export default BlogPost;
