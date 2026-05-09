import { SEOHead } from "@/components/SEOHead";
import { Link } from "react-router-dom";
import { Calendar, Clock, ArrowRight, Phone, BookOpen, Sparkles } from "lucide-react";
import { collectionPage, breadcrumbList, organization, itemList } from "@/lib/schemas";

const Blog = () => {
  const blogPosts = [
    {
      id: "ultimate-guide-end-of-lease-cleaning",
      title: "Ultimate Guide to End of Lease Cleaning: Get Your Bond Back",
      excerpt: "Moving out? Ensure you get your full bond back with our comprehensive end of lease cleaning checklist. Learn what property managers really look for.",
      category: "End of Lease",
      readTime: "8 min read",
      date: "December 15, 2024",
      image: "/Deep Cleaning.webp",
      featured: true
    },
    {
      id: "carpet-cleaning-guide-Italy",
      title: "Professional Carpet Cleaning vs DIY: What You Need to Know",
      excerpt: "Discover why professional carpet cleaning is worth the investment. Compare costs, results, and health benefits.",
      category: "Carpet Cleaning",
      readTime: "6 min read",
      date: "December 12, 2024",
      image: "/Carpet steam clean.webp"
    },
    {
      id: "solar-panel-cleaning-efficiency",
      title: "Solar Panel Cleaning: Boost Your Energy Efficiency by 25%",
      excerpt: "Learn how dirty solar panels can reduce your energy output and cost you hundreds annually in Italy.",
      category: "Solar Panel",
      readTime: "5 min read",
      date: "December 10, 2024",
      image: "/solar panel cleaning.webp"
    },
    {
      id: "deep-cleaning-checklist-spring",
      title: "Spring Deep Cleaning Checklist: Room by Room Guide",
      excerpt: "Transform your home this spring with our comprehensive deep cleaning checklist for Italian homes.",
      category: "Deep Cleaning",
      readTime: "10 min read",
      date: "December 8, 2024",
      image: "/House Cleaning.webp"
    },
    {
      id: "commercial-cleaning-productivity",
      title: "How Clean Offices Boost Employee Productivity by 12%",
      excerpt: "Research shows clean workspaces significantly impact employee performance and workplace satisfaction.",
      category: "Commercial",
      readTime: "7 min read",
      date: "December 5, 2024",
      image: "/Commercial cleaning.webp"
    },
    {
      id: "tile-grout-restoration-guide",
      title: "Tile and Grout Restoration: From Dingy to Sparkling",
      excerpt: "Restore your tiles to their original beauty with professional cleaning techniques and maintenance tips.",
      category: "Tile & Grout",
      readTime: "6 min read",
      date: "December 3, 2024",
      image: "/Tile&grout.webp"
    }
  ];

  const categories = ["All", "End of Lease", "Carpet Cleaning", "Solar Panel", "Deep Cleaning", "Commercial", "Tile & Grout"];

  return (
    <div className="min-h-screen bg-white">
      <SEOHead
        title="Cleaning Tips & Guides Blog | Italia Clean Cleaning Italy"
        description="Expert cleaning advice, industry insights, and professional tips from Italy's trusted cleaning specialists. Learn from 12+ years of experience."
        canonical="https://www.freshpluscleaning.com.au/blog"
        type="website"
        schema={[
          collectionPage({
            name: "Italia Clean Cleaning Blog",
            url: "/blog",
            description: "Expert cleaning advice and guides from Italy's trusted cleaners.",
            breadcrumbs: [
              { name: "Home", url: "/" },
              { name: "Blog", url: "/blog" },
            ],
          }),
          itemList({
            name: "Blog Posts",
            url: "/blog",
            items: blogPosts.map((p) => ({
              name: p.title,
              url: `/blog/${p.id}`,
              description: p.excerpt,
            })),
          }),
          organization(),
          breadcrumbList([
            { name: "Home", url: "/" },
            { name: "Blog", url: "/blog" },
          ]),
        ]}
      />

      {/* -- Hero Section ---------------------------------------- */}
      <section
        className="relative flex items-center justify-center overflow-hidden"
        style={{
          minHeight: "52vh",
          background: "linear-gradient(120deg, rgba(5,18,42,0.99) 0%, rgba(8,28,65,0.97) 60%, #1F7A63 100%)",
        }}
      >
        {/* Decorative ring � top right */}
        <div
          className="absolute top-[20%] right-[8%] w-20 h-20 rounded-full border-4 border-[#1F7A63] opacity-10 animate-pulse"
          style={{ animationDuration: "4s" }}
        />
        {/* Floating blob � bottom left */}
        <div
          className="absolute bottom-[20%] left-[5%] w-14 h-14 bg-[#FFC857] opacity-8 rounded-[60%_40%_70%_30%]"
          style={{ animation: "float-blob 7s ease-in-out infinite" }}
        />
        {/* Small accent dot */}
        <div
          className="absolute top-[55%] left-[45%] w-5 h-5 rounded-full bg-[#1F7A63] opacity-10"
          style={{ animation: "float-blob 9s ease-in-out infinite reverse" }}
        />

        <div className="relative z-10 w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-36 pb-24 text-center">

          <div
            className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full"
            style={{ background: "rgba(142,198,63,0.15)", border: "1px solid rgba(142,198,63,0.35)" }}
          >
            <BookOpen className="w-4 h-4" style={{ color: "#1F7A63" }} />
            <span
              className="text-[0.78rem] font-semibold tracking-widest uppercase"
              style={{ color: "#1F7A63" }}
            >
              Expert Cleaning Tips & Guides
            </span>
          </div>

          <h1
            className="text-white mb-6"
            style={{
              fontFamily: "'Montserrat', sans-serif",
              fontSize: "clamp(1.75rem, 2.8vw, 2.7rem)",
              fontWeight: 800,
              lineHeight: "1.18",
              letterSpacing: "-0.01em",
            }}
          >
            Italia Clean Cleaning Blog
            <span
              className="block mt-2"
              style={{
                color: "#1F7A63",
                fontSize: "clamp(1.5rem, 3.5vw, 2.2rem)",
                fontWeight: 400,
              }}
            >
              Tips, Guides & Industry Insights
            </span>
          </h1>

          {/* Divider */}
          <div className="flex items-center justify-center gap-3 mb-7">
            <div style={{ width: 48, height: 2, background: "rgba(255,255,255,0.2)" }} />
            <Sparkles className="w-4 h-4" style={{ color: "#1F7A63" }} />
            <div style={{ width: 48, height: 2, background: "rgba(255,255,255,0.2)" }} />
          </div>

          <p
            className="mb-10 max-w-2xl mx-auto"
            style={{
              fontFamily: "'Roboto', sans-serif",
              fontSize: "1.05rem",
              lineHeight: "1.75",
              color: "rgba(255,255,255,0.82)",
            }}
          >
            Professional cleaning advice, industry insights, and expert tips from Italy's trusted cleaning specialists with 12+ years of experience
          </p>

          {/* Trust badges */}
          <div className="flex flex-wrap items-center justify-center gap-3">
            {[
              { value: "6+", label: "Expert Articles" },
              { value: "12+", label: "Years Experience" },
              { value: "4.9?", label: "Google Rated" },
            ].map(({ value, label }) => (
              <div
                key={label}
                className="flex flex-col items-center text-center rounded-xl px-5 py-3"
                style={{
                  background: "rgba(255,255,255,0.08)",
                  backdropFilter: "blur(10px)",
                  border: "1px solid rgba(255,255,255,0.14)",
                }}
              >
                <span className="text-[0.95rem] font-bold" style={{ color: "#1F7A63" }}>{value}</span>
                <span className="text-[0.72rem] mt-0.5" style={{ color: "rgba(255,255,255,0.65)" }}>{label}</span>
              </div>
            ))}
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

      {/* -- Featured Article ------------------------------------- */}
      {blogPosts.filter(post => post.featured).map(post => (
        <section key={post.id} className="py-16 px-4" style={{ background: "#F0FAF6" }}>
          <div className="max-w-screen-xl mx-auto">
            {/* Section label */}
            <div className="flex items-center gap-3 mb-8">
              <div style={{ width: 3, height: 24, background: "#1F7A63", borderRadius: 2 }} />
              <span
                className="text-sm font-bold uppercase tracking-widest"
                style={{ color: "#1F7A63" }}
              >
                Featured Article
              </span>
            </div>

            {/* Gradient-border card */}
            <div
              className="rounded-[20px] p-[3px]"
              style={{ background: "linear-gradient(135deg, #1F7A63, #1F7A63, #1F7A63)" }}
            >
              <div className="bg-white rounded-[17px] overflow-hidden grid lg:grid-cols-2">
                {/* Image */}
                <div className="relative overflow-hidden" style={{ minHeight: 320 }}>
                  <img
                    src={post.image}
                    alt={post.title}
                    className="absolute inset-0 w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4">
                    <span
                      className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide"
                      style={{ background: "#1F7A63", color: "#fff" }}
                    >
                      {post.category}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-8 lg:p-10 flex flex-col justify-center">
                  <div className="flex flex-wrap items-center gap-4 mb-4">
                    <div className="flex items-center gap-2 text-sm" style={{ color: "#5a7090" }}>
                      <Calendar className="w-4 h-4" style={{ color: "#1F7A63" }} />
                      <span>{post.date}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm" style={{ color: "#5a7090" }}>
                      <Clock className="w-4 h-4" style={{ color: "#1F7A63" }} />
                      <span>{post.readTime}</span>
                    </div>
                  </div>

                  <h2
                    className="mb-4 leading-tight"
                    style={{
                      fontFamily: "'Montserrat', sans-serif",
                      fontSize: "clamp(1.5rem, 2.5vw, 2rem)",
                      fontWeight: 600,
                      color: "#1F7A63",
                    }}
                  >
                    {post.title}
                  </h2>

                  <p
                    className="mb-8"
                    style={{
                      fontFamily: "'Roboto', sans-serif",
                      fontSize: "1rem",
                      lineHeight: "1.7",
                      color: "#5a7090",
                    }}
                  >
                    {post.excerpt}
                  </p>

                  <Link
                    to={`/blog/${post.id}`}
                    className="inline-flex items-center gap-2 font-bold text-white transition-all duration-300 self-start"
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
                      (e.currentTarget as HTMLAnchorElement).style.boxShadow = "0 4px 24px rgba(16,54,92,0.4)";
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLAnchorElement).style.background = "#1F7A63";
                      (e.currentTarget as HTMLAnchorElement).style.borderRadius = "20px 5px 20px 5px";
                      (e.currentTarget as HTMLAnchorElement).style.boxShadow = "0 4px 20px rgba(142,198,63,0.35)";
                    }}
                  >
                    Read Full Article
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      ))}

      {/* -- Categories Filter ----------------------------------- */}
      <section
        className="py-8 px-4 bg-white"
        style={{ borderBottom: "1px solid rgba(26,92,138,0.1)" }}
      >
        <div className="max-w-screen-xl mx-auto">
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((category, i) => (
              <button
                key={category}
                className="px-5 py-2 text-sm font-semibold transition-all duration-300"
                style={{
                  background: i === 0 ? "#1F7A63" : "#F0FAF6",
                  color: i === 0 ? "#fff" : "#1F7A63",
                  border: `1.5px solid ${i === 0 ? "#1F7A63" : "rgba(26,92,138,0.15)"}`,
                  borderRadius: i === 0 ? "20px 5px 20px 5px" : "8px",
                }}
                onMouseEnter={(e) => {
                  if (i !== 0) {
                    (e.currentTarget as HTMLButtonElement).style.background = "#1F7A63";
                    (e.currentTarget as HTMLButtonElement).style.color = "#fff";
                    (e.currentTarget as HTMLButtonElement).style.borderColor = "#1F7A63";
                  }
                }}
                onMouseLeave={(e) => {
                  if (i !== 0) {
                    (e.currentTarget as HTMLButtonElement).style.background = "#F0FAF6";
                    (e.currentTarget as HTMLButtonElement).style.color = "#1F7A63";
                    (e.currentTarget as HTMLButtonElement).style.borderColor = "rgba(26,92,138,0.15)";
                  }
                }}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* -- Blog Articles Grid ---------------------------------- */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-screen-xl mx-auto">
          {/* Section header */}
          <div className="text-center mb-12">
            <div
              className="inline-flex items-center gap-2 mb-4 px-4 py-2 rounded-full"
              style={{ background: "rgba(142,198,63,0.12)", border: "1px solid rgba(142,198,63,0.3)" }}
            >
              <span
                className="text-xs font-bold uppercase tracking-widest"
                style={{ color: "#6fa830" }}
              >
                Latest Articles
              </span>
            </div>

            <h2
              className="mb-3"
              style={{
                fontFamily: "'Montserrat', sans-serif",
                fontSize: "clamp(1.8rem, 3vw, 2.4rem)",
                fontWeight: 600,
                color: "#1F7A63",
              }}
            >
              Latest Cleaning Tips & Guides
            </h2>

            {/* Decorative divider */}
            <div className="flex items-center justify-center gap-2 mb-4">
              <div style={{ width: 60, height: 2, background: "linear-gradient(to right, transparent, #1F7A63)" }} />
              <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#1F7A63" }} />
              <div style={{ width: 60, height: 2, background: "linear-gradient(to left, transparent, #1F7A63)" }} />
            </div>

            <p
              style={{
                fontFamily: "'Roboto', sans-serif",
                fontSize: "0.95rem",
                color: "#5a7090",
                maxWidth: 560,
                margin: "0 auto",
                lineHeight: "1.65",
              }}
            >
              Stay updated with the latest cleaning techniques, industry trends, and expert advice
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.filter(post => !post.featured).map((post) => (
              <article
                key={post.id}
                className="group bg-white overflow-hidden transition-all duration-300"
                style={{
                  borderRadius: 18,
                  border: "1.5px solid rgba(26,92,138,0.08)",
                  boxShadow: "0 4px 20px rgba(0,0,0,0.06)",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.transform = "translateY(-6px)";
                  (e.currentTarget as HTMLElement).style.boxShadow = "0 12px 36px rgba(0,0,0,0.12)";
                  (e.currentTarget as HTMLElement).style.borderColor = "#1F7A63";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
                  (e.currentTarget as HTMLElement).style.boxShadow = "0 4px 20px rgba(0,0,0,0.06)";
                  (e.currentTarget as HTMLElement).style.borderColor = "rgba(26,92,138,0.08)";
                }}
              >
                {/* Image */}
                <div className="relative overflow-hidden" style={{ height: 200 }}>
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4">
                    <span
                      className="px-3 py-1 rounded-full text-xs font-bold"
                      style={{ background: "#1F7A63", color: "#fff" }}
                    >
                      {post.category}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <div className="flex items-center gap-4 mb-3 text-xs" style={{ color: "#5a7090" }}>
                    <div className="flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5" style={{ color: "#1F7A63" }} />
                      <span>{post.date}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5" style={{ color: "#1F7A63" }} />
                      <span>{post.readTime}</span>
                    </div>
                  </div>

                  <h3
                    className="mb-3 leading-snug transition-colors duration-200 group-hover:text-[#1F7A63]"
                    style={{
                      fontFamily: "'Montserrat', sans-serif",
                      fontSize: "1.15rem",
                      fontWeight: 600,
                      color: "#1F7A63",
                    }}
                  >
                    {post.title}
                  </h3>

                  <p
                    className="mb-5 line-clamp-3"
                    style={{
                      fontFamily: "'Roboto', sans-serif",
                      fontSize: "0.875rem",
                      lineHeight: "1.65",
                      color: "#5a7090",
                    }}
                  >
                    {post.excerpt}
                  </p>

                  <Link
                    to={`/blog/${post.id}`}
                    className="inline-flex items-center gap-2 font-semibold text-sm transition-all duration-300"
                    style={{ color: "#1F7A63" }}
                  >
                    Read More
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </article>
            ))}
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

        <div className="max-w-screen-xl mx-auto text-center relative z-10">
          <div
            className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full"
            style={{ background: "rgba(142,198,63,0.15)", border: "1px solid rgba(142,198,63,0.35)" }}
          >
            <span
              className="text-[0.78rem] font-semibold tracking-widest uppercase"
              style={{ color: "#1F7A63" }}
            >
              Professional Cleaning Services
            </span>
          </div>

          <h2
            className="text-white mb-5"
            style={{
              fontFamily: "'Montserrat', sans-serif",
              fontSize: "clamp(1.8rem, 3vw, 2.6rem)",
              fontWeight: 600,
            }}
          >
            Need Professional Cleaning Services?
          </h2>

          <p
            className="mb-10 max-w-2xl mx-auto"
            style={{
              fontFamily: "'Roboto', sans-serif",
              fontSize: "1rem",
              lineHeight: "1.7",
              color: "rgba(255,255,255,0.80)",
            }}
          >
            Ready to experience the Italia Clean difference? Get a free quote for any of our professional cleaning services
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
                (e.currentTarget as HTMLAnchorElement).style.boxShadow = "0 10px 32px rgba(142,198,63,0.5)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.background = "#1F7A63";
                (e.currentTarget as HTMLAnchorElement).style.borderRadius = "20px 5px 20px 5px";
                (e.currentTarget as HTMLAnchorElement).style.boxShadow = "0 6px 24px rgba(142,198,63,0.4)";
              }}
            >
              See Your Price Now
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
              <Phone className="mr-2 h-5 w-5" />
              Call 03148932631
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Blog;
