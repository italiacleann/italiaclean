import { useState, useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { Calendar, Clock, User, ArrowLeft, CheckCircle, Phone, Sparkles, BookOpen, ArrowRight, Shield, Leaf, Star, ChevronDown } from "lucide-react";
import { SEOHead } from "@/components/SEOHead";
import { blogPosting, breadcrumbList, organization } from "@/lib/schemas";
import { supabase } from "@/lib/supabase";

import { defaultBlogPosts } from "@/data/blogData";

interface BlogPostDetailsType {
  id: string;
  title: string;
  category: string;
  readTime: string;
  date: string;
  author: string;
  image: string;
  content: {
    introduction: string;
    sections: {
      title: string;
      content: string;
      subsections?: { title: string; items: string[] }[];
      items?: string[];
    }[];
    conclusion: string;
  };
  metaTitle?: string;
  metaDescription?: string;
  faqSchema?: { question: string; answer: string }[];
  tags?: string[];
  ctaSection?: {
    heading: string;
    subtext: string;
    primary_btn: string;
    secondary_btn: string;
  };
}

const toIsoDate = (s: string) => {
  const d = new Date(s);
  return isNaN(d.getTime()) ? new Date().toISOString() : d.toISOString();
};

const BlogPost = () => {
  const { slug } = useParams();
  
  // Database states
  const [post, setPost] = useState<BlogPostDetailsType | null>(null);
  const [relatedPosts, setRelatedPosts] = useState<BlogPostDetailsType[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  // Interactive FAQ state
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);

  // Robust parser for database records
  const parsePost = (dbPost: any): BlogPostDetailsType => {
    let contentObj = { introduction: "", sections: [] as any[], conclusion: "" };
    
    if (typeof dbPost.content === "string") {
      // If content is simple string/markdown stored in database
      contentObj = {
        introduction: dbPost.excerpt || "",
        sections: [{ title: "Article Content", content: dbPost.content }],
        conclusion: ""
      };
    } else if (dbPost.content && typeof dbPost.content === "object") {
      // If content is structured JSON matching the UI schema
      contentObj = {
        introduction: dbPost.content.introduction || dbPost.excerpt || "",
        sections: dbPost.content.sections || [],
        conclusion: dbPost.content.conclusion || ""
      };
    }

    return {
      id: dbPost.slug || dbPost.id,
      title: dbPost.title || "Untitled Article",
      category: dbPost.category || "General",
      readTime: dbPost.read_time || dbPost.readTime || "5 min read",
      date: dbPost.publish_date || dbPost.date || new Date(dbPost.created_at).toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric"
      }),
      author: dbPost.author || "Italia Clean Team",
      image: dbPost.blog_image || dbPost.image || "/House Cleaning.webp",
      content: contentObj,
      metaTitle: dbPost.meta_title || dbPost.metaTitle,
      metaDescription: dbPost.meta_description || dbPost.metaDescription,
      faqSchema: dbPost.faq_schema || dbPost.faqSchema,
      tags: dbPost.tags,
      ctaSection: dbPost.cta_section || dbPost.ctaSection
    };
  };

  // Helper for local data parsing
  const mapLocalPost = (local: any): BlogPostDetailsType => ({
    id: local.slug || local.id,
    title: local.title,
    category: local.category,
    readTime: local.read_time,
    date: local.publish_date,
    author: local.author,
    image: local.featured_image,
    content: {
      introduction: local.content.introduction,
      sections: local.content.sections,
      conclusion: local.content.conclusion
    },
    metaTitle: local.meta_title,
    metaDescription: local.meta_description,
    faqSchema: local.faq_schema,
    tags: local.tags,
    ctaSection: local.cta_section
  });

  // Load related posts dynamically from Supabase
  const fetchRelatedPosts = async (category: string, currentSlug: string) => {
    try {
      const { data } = await supabase
        .from("blog_posts")
        .select("*")
        .neq("slug", currentSlug)
        .neq("id", currentSlug)
        .limit(2);

      if (data && data.length > 0) {
        setRelatedPosts(data.map((p: any) => parsePost(p)));
      } else {
        // Fallback to related local posts
        const localRelated = defaultBlogPosts
          .filter(p => p.slug !== currentSlug && p.id !== currentSlug)
          .map(p => mapLocalPost(p))
          .slice(0, 2);
        setRelatedPosts(localRelated);
      }
    } catch (err) {
      console.warn("Could not fetch related posts:", err);
      const localRelated = defaultBlogPosts
        .filter(p => p.slug !== currentSlug && p.id !== currentSlug)
        .map(p => mapLocalPost(p))
        .slice(0, 2);
      setRelatedPosts(localRelated);
    }
  };

  // Main dynamic database fetch
  useEffect(() => {
    const fetchBlogPost = async () => {
      try {
        setIsLoading(true);
        setError(null);

        // 1. Try querying by slug
        let { data, error: fetchError } = await supabase
          .from("blog_posts")
          .select("*")
          .eq("slug", slug)
          .maybeSingle();

        // 2. Fallback to querying by id if slug query is null or fails
        if (!data) {
          const { data: idData } = await supabase
            .from("blog_posts")
            .select("*")
            .eq("id", slug)
            .maybeSingle();
          data = idData;
        }

        if (data) {
          const parsed = parsePost(data);
          setPost(parsed);
          fetchRelatedPosts(parsed.category, parsed.id);
        } else {
          // 3. Check premium local fallback database
          const localPost = defaultBlogPosts.find(p => p.slug === slug || p.id === slug);
          if (localPost) {
            const mapped = mapLocalPost(localPost);
            setPost(mapped);
            fetchRelatedPosts(mapped.category, mapped.id);
          } else {
            setError("Article not found");
          }
        }
      } catch (err) {
        console.error("Error retrieving blog post from Supabase:", err);
        // Check local fallback as safety measure
        const localPost = defaultBlogPosts.find(p => p.slug === slug || p.id === slug);
        if (localPost) {
          const mapped = mapLocalPost(localPost);
          setPost(mapped);
          fetchRelatedPosts(mapped.category, mapped.id);
        } else {
          setError("Article not found");
        }
      } finally {
        setIsLoading(false);
      }
    };

    if (slug) {
      fetchBlogPost();
    }
  }, [slug]);

  // Loading skeleton page
  if (isLoading) {
    return (
      <div className="min-h-screen bg-white overflow-hidden text-[#071B3B]">
        <div className="animate-pulse bg-gradient-to-br from-[#F9F6EF] via-[#EAF4F1] to-[#F9F6EF] pt-40 pb-24 px-4 text-center">
          <div className="max-w-4xl mx-auto space-y-6">
            <div className="h-4 bg-[#0F7B65]/20 rounded w-16 mx-auto" />
            <div className="h-10 bg-[#0F7B65]/20 rounded w-3/4 mx-auto" />
            <div className="h-4 bg-[#0F7B65]/20 rounded w-1/3 mx-auto" />
          </div>
        </div>
        <div className="max-w-4xl mx-auto px-4 pt-10 pb-20 space-y-8 animate-pulse">
          <div className="aspect-[21/9] bg-[#EAF4F1]/60 rounded-[24px]" />
          <div className="h-6 bg-[#EAF4F1]/60 rounded w-full" />
          <div className="h-4 bg-[#EAF4F1]/60 rounded w-5/6" />
          <div className="h-4 bg-[#EAF4F1]/60 rounded w-4/5" />
          <div className="h-4 bg-[#EAF4F1]/60 rounded w-full" />
        </div>
      </div>
    );
  }

  // Not Found State
  if (error || !post) {
    return (
      <div
        className="min-h-screen flex items-center justify-center text-[#071B3B]"
        style={{ background: "linear-gradient(135deg, #F7F8F4 0%, #EAF4F1 100%)" }}
      >
        <div className="text-center px-4 py-16 space-y-6">
          <div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full"
            style={{ background: "rgba(15,123,101,0.1)", border: "1px solid rgba(15,123,101,0.25)" }}
          >
            <BookOpen className="w-4 h-4 text-[#0F7B65]" />
            <span className="text-xs font-bold uppercase tracking-widest text-[#0F7B65]">404</span>
          </div>
          <h1
            className="font-extrabold text-[#071B3B] leading-tight"
            style={{ fontSize: "clamp(2rem, 4vw, 3rem)" }}
          >
            Article Not Found
          </h1>
          <p
            className="max-w-sm mx-auto text-[#5a7090]"
            style={{ fontFamily: "'Roboto', sans-serif", lineHeight: "1.7" }}
          >
            The article you're looking for doesn't exist or has been deleted from our database.
          </p>
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 font-bold text-white transition-all duration-300 px-8 py-3.5 rounded-full shadow-lg shadow-[#0F7B65]/20 bg-[#0F7B65] hover:bg-[#0c6351] hover:scale-105"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Blog
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white text-[#071B3B]">
      <SEOHead
        title={post.metaTitle || `${post.title} | Italia Clean Cleaning`}
        description={post.metaDescription || post.content.introduction.slice(0, 158)}
        canonical={`https://www.freshpluscleaning.com.au/blog/${slug}`}
        type="article"
        schema={[
          blogPosting({
            headline: post.title,
            description: post.metaDescription || post.content.introduction.slice(0, 158),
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

      {/* Styled Animations for Premium Design Aesthetics */}
      <style>{`
        @keyframes float-blob {
          0%, 100% { transform: translateY(0) scale(1); }
          50% { transform: translateY(-15px) scale(1.08); }
        }
        .animate-float-sidebar {
          animation: float-blob 6s ease-in-out infinite;
        }
      `}</style>

      {/* -- Article Hero ---------------------------------------- */}
      <section
        className="relative overflow-hidden pt-40 pb-20 px-4 sm:px-6 lg:px-8"
        style={{
          background: "linear-gradient(135deg, #F9F6EF 0%, #EAF4F1 100%)",
        }}
      >
        {/* Decorative ring */}
        <div
          className="absolute top-[15%] right-[6%] w-24 h-24 rounded-full border-4 border-[#0F7B65]/10 opacity-40 animate-pulse pointer-events-none"
          style={{ animationDuration: "5s" }}
        />
        {/* Floating blob */}
        <div
          className="absolute bottom-[15%] left-[4%] w-16 h-16 bg-[#E5A937] opacity-[0.08] rounded-[60%_40%_70%_30%] pointer-events-none"
          style={{ animation: "float-blob 7s ease-in-out infinite" }}
        />

        <div className="relative z-10 max-w-5xl mx-auto">
          {/* Back link */}
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 mb-8 font-semibold text-sm transition-colors duration-200 text-[#071B3B]/60 hover:text-[#0F7B65]"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Blog
          </Link>

          {/* Metadata row */}
          <div className="flex flex-wrap items-center gap-4 mb-5 text-[#5a7090] font-semibold text-sm">
            <span
              className="px-3.5 py-1.5 rounded-full text-xs font-extrabold uppercase tracking-wider text-white bg-[#0F7B65]"
            >
              {post.category}
            </span>
            <div className="flex items-center gap-1.5">
              <Calendar className="w-4 h-4 text-[#E5A937]" />
              <span>{post.date}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-[#0F7B65]" />
              <span>{post.readTime}</span>
            </div>
            <div className="w-12 h-0.5 bg-[#0F7B65]/20 hidden sm:block" />
          </div>

          {/* Title */}
          <h1 className="font-extrabold text-[#071B3B] leading-tight mb-6" style={{ fontSize: "clamp(2rem, 4vw, 3.2rem)" }}>
            {post.title}
          </h1>

          {/* Author */}
          <div className="flex items-center gap-2.5 text-[#071B3B]">
            <div
              className="w-9 h-9 rounded-full flex items-center justify-center bg-[#0F7B65]/10 border border-[#0F7B65]/20"
            >
              <User className="w-4 h-4 text-[#0F7B65]" />
            </div>
            <span className="text-sm font-bold">By {post.author}</span>
          </div>
        </div>

        {/* Wave bottom divider */}
        <div className="absolute bottom-[-1px] left-0 right-0 z-10 pointer-events-none">
          <svg
            viewBox="0 0 1440 80"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            preserveAspectRatio="none"
            className="w-full h-14 display-block"
          >
            <path
              d="M0,40 C180,80 360,0 540,40 C720,80 900,0 1080,40 C1260,80 1380,20 1440,40 L1440,80 L0,80 Z"
              fill="white"
            />
          </svg>
        </div>
      </section>

      {/* -- Featured Image -------------------------------------- */}
      <section className="bg-white px-4 pt-10">
        <div className="max-w-5xl mx-auto">
          <div
            className="overflow-hidden rounded-[24px] shadow-2xl border border-[#071B3B]/5"
          >
            <img
              src={post.image}
              alt={post.title}
              className="w-full object-cover animate-fade-in"
              style={{ height: "clamp(240px, 45vw, 480px)" }}
            />
          </div>
        </div>
      </section>

      {/* -- Main Two-Column Layout ------------------------------- */}
      <section className="py-16 px-4 bg-white relative">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            {/* LEFT COLUMN: Main content & FAQs */}
            <div className="lg:col-span-8 space-y-12">
              
              {/* Introduction block */}
              {post.content.introduction && (
                <div
                  className="rounded-r-2xl border-l-4 border-[#0F7B65] bg-[#EAF4F1] p-6 md:p-8"
                >
                  <p
                    style={{
                      fontFamily: "'Roboto', sans-serif",
                      fontSize: "1.1rem",
                      lineHeight: "1.8",
                      color: "#071B3B",
                    }}
                    dangerouslySetInnerHTML={{ __html: post.content.introduction }}
                  />
                </div>
              )}

              {/* Sections */}
              {post.content.sections && post.content.sections.map((section, index) => (
                <div key={index} className="space-y-4">
                  <h2
                    className="font-extrabold text-[#071B3B] leading-snug pt-4"
                    style={{
                      fontSize: "clamp(1.4rem, 2.5vw, 1.85rem)",
                    }}
                  >
                    {section.title}
                  </h2>

                  <p
                    className="leading-relaxed text-[#5a7090]"
                    style={{
                      fontFamily: "'Roboto', sans-serif",
                      fontSize: "1rem",
                      lineHeight: "1.7"
                    }}
                    dangerouslySetInnerHTML={{ __html: section.content }}
                  />

                  {/* Subsections checklist style */}
                  {section.subsections && (
                    <div className="grid sm:grid-cols-2 gap-6 mt-4 pt-2">
                      {section.subsections.map((subsection, subIndex) => (
                        <div
                          key={subIndex}
                          className="rounded-2xl p-6 bg-[#F7F8F4] border border-[#0F7B65]/10 shadow-sm"
                        >
                          <h3
                            className="mb-4 font-bold text-[#071B3B] text-base"
                          >
                            {subsection.title}
                          </h3>
                          <ul className="space-y-2.5">
                            {subsection.items.map((item, itemIndex) => (
                              <li key={itemIndex} className="flex items-start gap-3">
                                <CheckCircle
                                  className="flex-shrink-0 mt-0.5 w-4 h-4 text-[#0F7B65]"
                                />
                                <span
                                  className="text-[0.88rem] leading-relaxed text-[#5a7090]"
                                  style={{ fontFamily: "'Roboto', sans-serif" }}
                                  dangerouslySetInnerHTML={{ __html: item }}
                                />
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
                      className="rounded-2xl p-6 mt-4 bg-[#F7F8F4] border-l-4 border-[#0F7B65] border-y border-r border-[#0F7B65]/10 shadow-sm"
                    >
                      <ul className="space-y-3">
                        {section.items.map((item, itemIndex) => (
                          <li key={itemIndex} className="flex items-start gap-3">
                            <div
                              className="flex-shrink-0 mt-2 rounded-full w-2 h-2 bg-[#0F7B65]"
                            />
                            <span
                              className="text-[0.92rem] leading-relaxed text-[#5a7090]"
                              style={{ fontFamily: "'Roboto', sans-serif" }}
                              dangerouslySetInnerHTML={{ __html: item }}
                            />
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              ))}

              {/* Conclusion block */}
              {post.content.conclusion && (
                <div
                  className="rounded-2xl p-8 mt-8 bg-gradient-to-br from-[#EAF4F1] to-[#F7F8F4] border border-[#0F7B65]/20 shadow-sm"
                >
                  <h2
                    className="mb-4 font-extrabold text-[#0F7B65] text-xl"
                  >
                    Conclusion
                  </h2>
                  <p
                    className="leading-relaxed text-[#5a7090]"
                    style={{
                      fontFamily: "'Roboto', sans-serif",
                      fontSize: "1rem",
                      lineHeight: "1.7"
                    }}
                    dangerouslySetInnerHTML={{ __html: post.content.conclusion }}
                  />
                </div>
              )}

              {/* FAQ Accordion Section (Now cleanly integrated inside Left Content column!) */}
              {post.faqSchema && post.faqSchema.length > 0 && (
                <div className="mt-16 pt-12 border-t border-[#071B3B]/10 space-y-8 text-left">
                  <div className="space-y-2">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#0F7B65]/20 bg-[#0F7B65]/5 text-xs font-extrabold uppercase tracking-widest text-[#0F7B65]">
                      <Sparkles className="w-3 h-3 text-[#E5A937]" /> FAQ Section
                    </div>
                    <h2 className="font-extrabold text-[#071B3B]" style={{ fontSize: "clamp(1.5rem, 3vw, 2.1rem)" }}>
                      Frequently Asked Questions
                    </h2>
                    <p className="text-sm text-[#5a7090]" style={{ fontFamily: "'Roboto', sans-serif" }}>
                      Expert answers to the most common queries regarding our premium cleaning services in Italy.
                    </p>
                  </div>
                  <div className="grid gap-4 pt-4">
                    {post.faqSchema.map((faq, index) => {
                      const isOpen = openFaqIndex === index;
                      return (
                        <div
                          key={index}
                          className="bg-[#F7F8F4] border border-[#0F7B65]/10 rounded-2xl overflow-hidden hover:border-[#0F7B65]/20 transition-all duration-300 shadow-sm"
                        >
                          <button
                            onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                            className="w-full text-left p-6 flex items-center justify-between gap-4 font-bold text-[#071B3B] text-[1.05rem] hover:bg-[#0F7B65]/5 transition-colors duration-200"
                          >
                            <span className="flex items-start gap-2.5">
                              <span className="w-5 h-5 rounded-full bg-[#0F7B65] text-white text-xs font-bold flex items-center justify-center flex-shrink-0 mt-0.5">Q</span>
                              {faq.question}
                            </span>
                            <ChevronDown
                              className={`w-5 h-5 text-[#0F7B65] transition-transform duration-300 flex-shrink-0 ${
                                isOpen ? "rotate-180" : ""
                              }`}
                            />
                          </button>
                          
                          <div
                            className={`transition-all duration-300 ease-in-out overflow-hidden ${
                              isOpen ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"
                            }`}
                          >
                            <div className="px-6 pb-6 pt-2 border-t border-[#0F7B65]/5 pl-[3.25rem]">
                              <p
                                className="text-[0.92rem] leading-relaxed text-[#5a7090]"
                                style={{ fontFamily: "'Roboto', sans-serif" }}
                              >
                                {faq.answer}
                              </p>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* RIGHT COLUMN: Cool Sticky Sidebar CTA */}
            <div className="lg:col-span-4 lg:sticky lg:top-28">
              <div
                className="rounded-3xl p-6 md:p-8 text-white relative overflow-hidden shadow-2xl space-y-6"
                style={{
                  background: "linear-gradient(135deg, #0F7B65 0%, #071B3B 100%)",
                }}
              >
                {/* Floating graphic bubble */}
                <div className="absolute top-[-50px] right-[-50px] w-36 h-36 rounded-full bg-white/5 pointer-events-none animate-float-sidebar" />
                <div className="absolute bottom-[-30px] left-[-30px] w-24 h-24 rounded-full bg-white/5 pointer-events-none" />

                <div className="space-y-4 relative z-10">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-white/20 bg-white/5 text-[0.68rem] font-bold uppercase tracking-widest text-[#E5A937]">
                    <Star className="w-3.5 h-3.5 fill-[#E5A937] stroke-none" />
                    Premium Service
                  </div>

                  <h3 className="font-extrabold text-xl md:text-2xl leading-snug">
                    {post.ctaSection?.heading || `Need Expert ${post.category} Cleaning in Italy?`}
                  </h3>

                  <p className="text-white/80 text-[0.88rem] leading-relaxed font-light" style={{ fontFamily: "'Roboto', sans-serif" }}>
                    {post.ctaSection?.subtext || "Book premium residential, commercial, or deep villa cleaning with fully insured specialists."}
                  </p>
                </div>

                {/* Trust Badges */}
                <ul className="space-y-2.5 border-y border-white/10 py-5 relative z-10">
                  {[
                    "100% Eco-Friendly Detergents",
                    "Fully Insured Team (€2M+)",
                    "Background-Checked Cleaners",
                    "Same-Day Slots Available"
                  ].map((feat, idx) => (
                    <li key={idx} className="flex items-center gap-2.5 text-xs text-white/90">
                      <CheckCircle className="w-4 h-4 text-[#E5A937] flex-shrink-0" />
                      <span className="font-medium">{feat}</span>
                    </li>
                  ))}
                </ul>

                {/* Interactive Action Buttons with asymmetric morphs */}
                <div className="space-y-3 relative z-10 pt-2">
                  <Link
                    to="/get-quote"
                    className="flex items-center justify-center font-bold text-sm py-4 transition-all duration-300 hover:scale-[1.03] shadow-lg shadow-[#FFC857]/20 w-full"
                    style={{ background: "#FFC857", color: "#1F7A63", borderRadius: "20px 5px 20px 5px" }}
                    onMouseEnter={(e) => {
                      (e.currentTarget as HTMLAnchorElement).style.background = "#E6A820";
                      (e.currentTarget as HTMLAnchorElement).style.borderRadius = "5px 20px 5px 20px";
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLAnchorElement).style.background = "#FFC857";
                      (e.currentTarget as HTMLAnchorElement).style.borderRadius = "20px 5px 20px 5px";
                    }}
                  >
                    {post.ctaSection?.primary_btn || "Get Free Quote"}
                    <ArrowRight className="w-4 h-4 ml-1.5" />
                  </Link>

                  <a
                    href="https://wa.me/3903148932631"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center font-bold text-white border-2 border-white/40 bg-transparent py-4 transition-all duration-300 hover:scale-[1.03] text-sm gap-2 w-full"
                    style={{ borderRadius: "20px 5px 20px 5px" }}
                    onMouseEnter={(e) => {
                      (e.currentTarget as HTMLAnchorElement).style.background = "rgba(255,255,255,0.1)";
                      (e.currentTarget as HTMLAnchorElement).style.borderRadius = "5px 20px 5px 20px";
                      (e.currentTarget as HTMLAnchorElement).style.borderColor = "white";
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLAnchorElement).style.background = "transparent";
                      (e.currentTarget as HTMLAnchorElement).style.borderRadius = "20px 5px 20px 5px";
                      (e.currentTarget as HTMLAnchorElement).style.borderColor = "rgba(255,255,255,0.4)";
                    }}
                  >
                    <Phone className="w-4 h-4 text-[#E5A937]" />
                    WhatsApp Support
                  </a>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* -- Related Articles ------------------------------------ */}
      {relatedPosts.length > 0 && (
        <section className="py-20 px-4 bg-[#F7F8F4]">
          <div className="max-w-5xl mx-auto space-y-12">
            {/* Section header */}
            <div className="text-center space-y-2">
              <div
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#0F7B65]/20 bg-[#0F7B65]/5 text-xs font-extrabold uppercase tracking-widest text-[#0F7B65]"
              >
                More Reading
              </div>
              <h2
                className="font-extrabold text-[#071B3B] text-2xl md:text-3.5xl"
              >
                Related Articles
              </h2>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {relatedPosts.map((relatedPost) => (
                <Link
                  key={relatedPost.id}
                  to={`/blog/${relatedPost.id}`}
                  className="group block transition-all duration-300 bg-white rounded-3xl overflow-hidden border border-[#071B3B]/5 shadow-md hover:shadow-xl hover:-translate-y-1"
                >
                  {/* Image */}
                  <div className="overflow-hidden aspect-[16/10] bg-[#EAF4F1]">
                    <img
                      src={relatedPost.image}
                      alt={relatedPost.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>

                  {/* Content */}
                  <div className="p-6 space-y-4">
                    <span
                      className="inline-block px-3.5 py-1.5 rounded-full text-xs font-bold text-white shadow-sm"
                      style={{ background: "#0F7B65" }}
                    >
                      {relatedPost.category}
                    </span>

                    <h3
                      className="leading-snug group-hover:text-[#0F7B65] transition-colors duration-200 font-bold text-lg text-[#071B3B]"
                    >
                      {relatedPost.title}
                    </h3>

                    <div
                      className="flex items-center gap-4 text-xs text-[#5a7090] font-semibold"
                    >
                      <div className="flex items-center gap-1.5">
                        <Clock className="w-4 h-4 text-[#0F7B65]" />
                        <span>{relatedPost.readTime}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Calendar className="w-4 h-4 text-[#E5A937]" />
                        <span>{relatedPost.date}</span>
                      </div>
                    </div>

                    <div
                      className="inline-flex items-center gap-1.5 font-extrabold text-sm text-[#0F7B65] group-hover:text-[#E5A937] transition-colors"
                    >
                      Read Article
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

    </div>
  );
};

export default BlogPost;
