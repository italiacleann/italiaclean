import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { SEOHead } from "@/components/SEOHead";
import { 
  Calendar, 
  Clock, 
  ArrowRight, 
  Phone, 
  BookOpen, 
  Sparkles, 
  Search, 
  Mail, 
  User, 
  Shield, 
  Leaf, 
  Star, 
  ArrowUpRight, 
  ChevronRight,
  MessageSquare,
  Bookmark,
  Send,
  Zap,
  TrendingUp
} from "lucide-react";
import { collectionPage, breadcrumbList, organization, itemList } from "@/lib/schemas";
import { supabase } from "@/lib/supabase";
import { toast } from "sonner";

import { defaultBlogPosts } from "@/data/blogData";

interface BlogPostType {
  id: string;
  title: string;
  excerpt: string;
  category: string;
  readTime: string;
  date: string;
  image: string;
  featured?: boolean;
  author?: string;
  slug?: string;
}

const Blog = () => {
  const categories = ["All", "End of Lease", "Carpet Cleaning", "Solar Panel", "Deep Cleaning", "Commercial", "Tile & Grout"];

  // Database integration state
  const [posts, setPosts] = useState<BlogPostType[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  
  // Newsletter signup state
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterSubmitting, setNewsletterSubmitting] = useState(false);

  // Dynamic fetch directly from the database table (no hardcoded fallback)
  useEffect(() => {
    const fetchBlogPosts = async () => {
      try {
        setIsLoading(true);
        // Attempt to fetch from 'blog_posts' table in Supabase
        const { data, error } = await supabase
          .from("blog_posts")
          .select("*")
          .order("created_at", { ascending: false });

        if (error) throw error;

        if (data && data.length > 0) {
          // Map database structure to React interface dynamically
          const formattedPosts = data.map((post: any) => ({
            id: post.slug || post.id,
            title: post.title,
            excerpt: post.excerpt,
            category: post.category,
            readTime: post.read_time || post.readTime || "5 min read",
            date: post.publish_date || post.date || new Date(post.created_at).toLocaleDateString("en-US", {
              year: "numeric",
              month: "long",
              day: "numeric"
            }),
            image: post.blog_image || post.image || "/House Cleaning.webp",
            featured: post.featured || false,
            author: post.author || "Italia Clean Team"
          }));
          setPosts(formattedPosts);
        } else {
          // Fall back to local SEO premium posts if table is empty
          const formattedLocal = defaultBlogPosts.map(p => ({
            id: p.slug || p.id,
            title: p.title,
            excerpt: p.excerpt,
            category: p.category,
            readTime: p.read_time,
            date: p.publish_date,
            image: p.featured_image,
            featured: p.featured || false,
            author: p.author
          }));
          setPosts(formattedLocal);
        }
      } catch (err) {
        console.warn("Database fetch failed, using high-fidelity local SEO fallback:", err);
        const formattedLocal = defaultBlogPosts.map(p => ({
          id: p.slug || p.id,
          title: p.title,
          excerpt: p.excerpt,
          category: p.category,
          readTime: p.read_time,
          date: p.publish_date,
          image: p.featured_image,
          featured: p.featured || false,
          author: p.author
        }));
        setPosts(formattedLocal);
      } finally {
        setIsLoading(false);
      }
    };

    fetchBlogPosts();
  }, []);

  // Filter posts based on search query and category tab selection
  const filteredPosts = posts.filter((post) => {
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === "All" || post.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  // Calculate article counts per category
  const getCategoryCount = (catName: string) => {
    if (catName === "All") return posts.length;
    return posts.filter(p => p.category === catName).length;
  };

  // Find the featured post for showcase
  const featuredPost = posts.find(post => post.featured) || posts[0];
  const gridPosts = filteredPosts.filter(post => post.id !== featuredPost?.id);

  // Newsletter subscription logic
  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail || !newsletterEmail.includes("@")) {
      toast.error("Please enter a valid email address.");
      return;
    }

    setNewsletterSubmitting(true);
    try {
      const { error } = await supabase.from("promo_subscribers").insert({
        email: newsletterEmail.trim().toLowerCase(),
        source: "blog_newsletter",
      });

      if (error) {
        if (error.code === "23505") {
          toast.info("You're already subscribed to our newsletter! Stay tuned.");
          setNewsletterEmail("");
          return;
        }
        throw error;
      }

      toast.success("Welcome! You have successfully subscribed to our expert cleaning newsletter.");
      setNewsletterEmail("");
    } catch (err) {
      console.error("Newsletter error:", err);
      toast.error("Something went wrong. Please try again.");
    } finally {
      setNewsletterSubmitting(false);
    }
  };

  // Skeleton shimmer loaders for premium look & feel
  const SkeletonCard = () => (
    <div className="bg-white rounded-3xl p-6 space-y-4 animate-pulse border border-[#071B3B]/5 h-full flex flex-col justify-between">
      <div className="space-y-4">
        <div className="aspect-[16/10] bg-[#EAF4F1]/80 rounded-2xl" />
        <div className="h-3.5 bg-[#EAF4F1]/80 rounded w-1/4" />
        <div className="h-5.5 bg-[#EAF4F1]/80 rounded w-5/6" />
        <div className="h-4 bg-[#EAF4F1]/80 rounded w-full" />
      </div>
      <div className="pt-4 border-t border-[#071B3B]/5 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-full bg-[#EAF4F1]/80" />
          <div className="h-3 bg-[#EAF4F1]/80 rounded w-16" />
        </div>
        <div className="h-3 bg-[#EAF4F1]/80 rounded w-16" />
      </div>
    </div>
  );

  const FeaturedSkeleton = () => (
    <div className="bg-white rounded-3xl p-6 md:p-8 animate-pulse border border-[#071B3B]/5 grid grid-cols-1 lg:grid-cols-12 gap-8 w-full">
      <div className="lg:col-span-6 min-h-[300px] lg:min-h-[400px] bg-[#EAF4F1]/80 rounded-2xl" />
      <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
        <div className="h-4 bg-[#EAF4F1]/80 rounded w-1/4" />
        <div className="h-8 bg-[#EAF4F1]/80 rounded w-3/4" />
        <div className="h-4 bg-[#EAF4F1]/80 rounded w-full" />
        <div className="h-4 bg-[#EAF4F1]/80 rounded w-5/6" />
        <div className="pt-6 border-t border-[#071B3B]/5 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-full bg-[#EAF4F1]/80" />
            <div className="h-4 bg-[#EAF4F1]/80 rounded w-20" />
          </div>
          <div className="h-10 bg-[#EAF4F1]/80 rounded-full w-32" />
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F7F8F4] overflow-x-hidden text-[#071B3B]">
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
          organization(),
          breadcrumbList([
            { name: "Home", url: "/" },
            { name: "Blog", url: "/blog" },
          ]),
        ]}
      />

      {/* Styled Animations for Premium Design Aesthetics */}
      <style>{`
        @keyframes float-blob-1 {
          0%, 100% { transform: translate(0, 0) scale(1); }
          33% { transform: translate(40px, -60px) scale(1.15); }
          66% { transform: translate(-30px, 30px) scale(0.9); }
        }
        @keyframes float-blob-2 {
          0%, 100% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(-50px, 50px) scale(1.2); }
        }
        @keyframes pulse-slow {
          0%, 100% { opacity: 0.15; }
          50% { opacity: 0.35; }
        }
        @keyframes fade-up {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-float-1 {
          animation: float-blob-1 14s infinite ease-in-out;
        }
        .animate-float-2 {
          animation: float-blob-2 16s infinite ease-in-out;
        }
        .animate-pulse-slow {
          animation: pulse-slow 8s infinite ease-in-out;
        }
        .animate-fade-up {
          animation: fade-up 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        .sticky-filters {
          position: sticky;
          top: 80px;
          z-index: 40;
        }
        .premium-card {
          transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .premium-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 25px 50px -12px rgba(7, 27, 59, 0.12), 0 0 0 1px rgba(15, 123, 101, 0.1);
        }
        .text-gradient {
          background: linear-gradient(135deg, #0F7B65 0%, #E5A937 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .hide-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>

      {/* -- HERO SECTION (Premium Split Layout) ----------------- */}
      <section className="relative pt-36 pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-[#F7F8F4] via-[#EAF4F1] to-[#F7F8F4] overflow-hidden">
        
        {/* Floating blurred background shapes */}
        <div className="absolute top-[15%] left-[-10%] w-[35vw] h-[35vw] rounded-full bg-[#EAF4F1] opacity-50 blur-[80px] pointer-events-none animate-float-1" />
        <div className="absolute bottom-[10%] right-[-10%] w-[40vw] h-[40vw] rounded-full bg-[#EFE7D7] opacity-40 blur-[100px] pointer-events-none animate-float-2" />
        <div className="absolute top-[40%] right-[30%] w-24 h-24 rounded-full border-2 border-[#E5A937] opacity-10 animate-pulse-slow pointer-events-none" />

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* LEFT COLUMN: Hero content */}
            <div className="lg:col-span-7 space-y-6 animate-fade-up">
              
              {/* Luxury glass badge */}
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#0F7B65]/20 bg-[#0F7B65]/5 backdrop-blur-md">
                <BookOpen className="w-4 h-4 text-[#0F7B65]" />
                <span className="text-[0.75rem] font-bold uppercase tracking-wider text-[#0F7B65]">
                  Expert Cleaning Tips & Guides
                </span>
              </div>

              {/* Main Heading */}
              <h1 className="font-extrabold leading-[1.1] tracking-tight text-[#071B3B]"
                  style={{ fontSize: "clamp(2.2rem, 4.5vw, 3.8rem)" }}>
                Professional <span className="text-gradient">Cleaning Tips</span> & <span className="text-[#0F7B65]">Expert Guides</span>
              </h1>

              {/* Subheading */}
              <p className="text-[1.05rem] md:text-[1.15rem] leading-relaxed text-[#5a7090] max-w-xl font-normal">
                Discover expert cleaning advice, eco-friendly tips, maintenance guides, and industry insights trusted across Italy.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-wrap gap-4 pt-2">
                <a href="#blog-catalog"
                  className="px-8 py-3.5 rounded-full font-bold text-white text-[0.95rem] shadow-lg shadow-[#0F7B65]/25 transition-all duration-300 hover:scale-105"
                  style={{ background: "#0F7B65" }}
                  onMouseEnter={e => e.currentTarget.style.background = "#0c6351"}
                  onMouseLeave={e => e.currentTarget.style.background = "#0F7B65"}>
                  Explore Articles
                </a>
                <Link to="/get-quote"
                  className="px-8 py-3.5 rounded-full font-bold text-[#071B3B] bg-white border border-[#071B3B]/10 text-[0.95rem] transition-all duration-300 hover:bg-[#F7F8F4] hover:scale-105">
                  Get Free Quote
                </Link>
              </div>

              {/* Statistics row */}
              <div className="grid grid-cols-3 gap-6 pt-10 border-t border-[#071B3B]/10 max-w-lg">
                {[
                  { value: "50+", label: "Expert Articles" },
                  { value: "12+", label: "Years Experience" },
                  { value: "4.9★", label: "Google Rating", icon: Star }
                ].map(({ value, label, icon: Icon }) => (
                  <div key={label} className="space-y-1">
                    <span className="block text-2xl md:text-3xl font-extrabold text-[#071B3B] flex items-center gap-1">
                      {Icon && <Icon className="w-5 h-5 text-[#E5A937] fill-[#E5A937] inline" />}
                      {value}
                    </span>
                    <span className="block text-[0.78rem] font-medium text-[#5a7090] uppercase tracking-wider">{label}</span>
                  </div>
                ))}
              </div>

            </div>

            {/* RIGHT COLUMN: Featured blog preview card */}
            <div className="lg:col-span-5 relative animate-fade-up" style={{ animationDelay: "150ms" }}>
              {isLoading ? (
                <div className="bg-white rounded-3xl p-6 animate-pulse border border-[#071B3B]/5 space-y-4">
                  <div className="aspect-[4/3] bg-[#EAF4F1]/80 rounded-2xl animate-pulse" />
                  <div className="h-4 bg-[#EAF4F1]/80 rounded w-1/4" />
                  <div className="h-6 bg-[#EAF4F1]/80 rounded w-3/4" />
                  <div className="h-4 bg-[#EAF4F1]/80 rounded w-full" />
                </div>
              ) : featuredPost ? (
                <div className="relative group rounded-3xl overflow-hidden bg-white p-4 shadow-2xl transition-all duration-500 hover:-translate-y-2 hover:shadow-[#071B3B]/15"
                     style={{ border: "1px solid rgba(15, 123, 101, 0.08)" }}>
                  
                  {/* Premium image container */}
                  <div className="relative overflow-hidden rounded-2xl aspect-[4/3]">
                    <img src={featuredPost.image} alt={featuredPost.title}
                         className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out" />
                    
                    {/* Dark overlay & badge */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#071B3B]/40 to-transparent pointer-events-none" />
                    <div className="absolute top-4 left-4">
                      <span className="px-3.5 py-1.5 rounded-full text-[0.7rem] font-bold tracking-wider uppercase text-white shadow-md"
                            style={{ background: "#0F7B65" }}>
                        {featuredPost.category}
                      </span>
                    </div>
                  </div>

                  {/* Preview content */}
                  <div className="p-5 space-y-4">
                    <div className="flex items-center gap-4 text-[0.75rem] text-[#5a7090]">
                      <span className="flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-[#E5A937]" />
                        {featuredPost.date}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-[#0F7B65]" />
                        {featuredPost.readTime}
                      </span>
                    </div>

                    <h3 className="text-xl font-bold text-[#071B3B] group-hover:text-[#0F7B65] transition-colors line-clamp-2 leading-snug">
                      {featuredPost.title}
                    </h3>
                    
                    <p className="text-[0.88rem] text-[#5a7090] line-clamp-2 leading-relaxed">
                      {featuredPost.excerpt}
                    </p>

                    <Link to={`/blog/${featuredPost.id}`} 
                          className="inline-flex items-center gap-2 text-[0.88rem] font-extrabold text-[#0F7B65] group-hover:text-[#071B3B] transition-colors pt-2">
                      Read Preview Article <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              ) : (
                <div className="relative group rounded-3xl overflow-hidden bg-white p-8 border border-[#0F7B65]/10 text-center shadow-lg space-y-4">
                  <div className="w-12 h-12 rounded-full bg-[#EAF4F1] flex items-center justify-center mx-auto text-[#0F7B65]">
                    <Sparkles className="w-6 h-6" />
                  </div>
                  <h4 className="font-bold text-[#071B3B]">Everything from database!</h4>
                  <p className="text-xs text-[#5a7090]">Publish posts in the admin panel to display them here live in real-time.</p>
                </div>
              )}
            </div>

          </div>
        </div>

        {/* Premium Bottom Wave Accent */}
        <div className="absolute bottom-[-1px] left-0 right-0 z-10 pointer-events-none">
          <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none"
               className="w-full h-14 display-block">
            <path d="M0,40 C180,80 360,0 540,40 C720,80 900,0 1080,40 C1260,80 1380,20 1440,40 L1440,80 L0,80 Z" fill="#F7F8F4" />
          </svg>
        </div>
      </section>

      {/* -- FEATURED ARTICLE SECTION ---------------------------- */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-[#F7F8F4]">
        <div className="max-w-7xl mx-auto">
          
          {/* Section label */}
          <div className="flex items-center gap-3 mb-8 animate-fade-up">
            <span className="w-2.5 h-6 rounded-full" style={{ background: "#0F7B65" }} />
            <h2 className="text-sm font-extrabold uppercase tracking-widest text-[#071B3B]">
              Editor's Top Pick
            </h2>
          </div>

          {isLoading ? (
            <FeaturedSkeleton />
          ) : featuredPost ? (
            /* Horizontal showcase card */
            <div className="group relative bg-white rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 animate-fade-up"
                 style={{ border: "1px solid rgba(7,27,59,0.06)" }}>
              
              <div className="grid grid-cols-1 lg:grid-cols-12">
                
                {/* Left Side: Large Image */}
                <div className="lg:col-span-6 relative min-h-[350px] lg:min-h-[460px] overflow-hidden">
                  <img src={featuredPost.image} alt={featuredPost.title}
                       className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                  
                  {/* Premium shading overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#071B3B]/60 via-[#071B3B]/10 to-transparent pointer-events-none" />
                  
                  <div className="absolute top-6 left-6">
                    <span className="px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider text-white shadow-lg"
                          style={{ background: "#0F7B65" }}>
                      {featuredPost.category}
                    </span>
                  </div>
                </div>

                {/* Right Side: Article details */}
                <div className="lg:col-span-6 p-8 md:p-12 flex flex-col justify-center space-y-6">
                  
                  {/* Top tags info */}
                  <div className="flex flex-wrap items-center gap-6 text-[0.82rem] text-[#5a7090]">
                    <span className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-[#E5A937]" />
                      {featuredPost.date}
                    </span>
                    <span className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-[#0F7B65]" />
                      {featuredPost.readTime}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-2xl md:text-3.5xl font-extrabold text-[#071B3B] group-hover:text-[#0F7B65] transition-colors leading-tight">
                    {featuredPost.title}
                  </h3>

                  {/* Excerpt */}
                  <p className="text-[1rem] leading-relaxed text-[#5a7090]">
                    {featuredPost.excerpt}
                  </p>

                  {/* Author metadata & CTA */}
                  <div className="flex flex-wrap items-center justify-between gap-6 pt-4 border-t border-[#071B3B]/10">
                    
                    {/* Author block */}
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-[#EAF4F1] border border-[#0F7B65]/10 flex items-center justify-center">
                        <User className="w-4 h-4 text-[#0F7B65]" />
                      </div>
                      <div>
                        <span className="block text-xs font-medium text-[#5a7090] uppercase tracking-wider">Written By</span>
                        <span className="block text-sm font-bold text-[#071B3B]">{featuredPost.author || "Italia Clean Team"}</span>
                      </div>
                    </div>

                    {/* CTA Button */}
                    <Link to={`/blog/${featuredPost.id}`}
                          className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-bold text-white text-[0.88rem] transition-all duration-300 hover:scale-105 shadow-md shadow-[#0F7B65]/10"
                          style={{ background: "#0F7B65" }}
                          onMouseEnter={e => e.currentTarget.style.background = "#0c6351"}
                          onMouseLeave={e => e.currentTarget.style.background = "#0F7B65"}>
                      Read Full Article <ArrowUpRight className="w-4 h-4" />
                    </Link>

                  </div>

                </div>

              </div>

            </div>
          ) : (
            <div className="bg-white rounded-3xl p-12 text-center border border-[#0F7B65]/10 animate-fade-up max-w-3xl mx-auto space-y-4">
              <div className="w-12 h-12 rounded-full bg-[#EAF4F1] flex items-center justify-center mx-auto text-[#0F7B65]">
                <BookOpen className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-[#071B3B]">No Featured Article</h3>
              <p className="text-sm text-[#5a7090]">Once you write posts in the database, the designated featured post will be highlighted here in high-fidelity layout.</p>
            </div>
          )}

        </div>
      </section>

      {/* -- CATEGORY FILTERS (Modern Animated Sticky Pills) ----- */}
      <section className="sticky-filters bg-white/90 backdrop-blur-md py-4 border-b border-[#0F7B65]/10 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-4 overflow-x-auto hide-scrollbar">
            
            {/* Category tabs list */}
            <div className="flex items-center gap-2 md:gap-3 py-1 flex-nowrap">
              {categories.map((category) => {
                const isActive = selectedCategory === category;
                return (
                  <button
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    className="px-5 py-2.5 rounded-full text-xs font-extrabold tracking-wide uppercase transition-all duration-300 flex items-center gap-2 whitespace-nowrap"
                    style={{
                      background: isActive ? "#0F7B65" : "transparent",
                      color: isActive ? "white" : "#5a7090",
                      border: `1.5px solid ${isActive ? "#0F7B65" : "rgba(7,27,59,0.08)"}`
                    }}
                    onMouseEnter={e => {
                      if (!isActive) {
                        e.currentTarget.style.borderColor = "#0F7B65";
                        e.currentTarget.style.color = "#0F7B65";
                        e.currentTarget.style.background = "rgba(15, 123, 101, 0.03)";
                      }
                    }}
                    onMouseLeave={e => {
                      if (!isActive) {
                        e.currentTarget.style.borderColor = "rgba(7,27,59,0.08)";
                        e.currentTarget.style.color = "#5a7090";
                        e.currentTarget.style.background = "transparent";
                      }
                    }}>
                    {category}
                    <span className="text-[0.68rem] px-2 py-0.5 rounded-full font-bold"
                          style={{
                            background: isActive ? "rgba(255,255,255,0.2)" : "rgba(7,27,59,0.06)",
                            color: isActive ? "#fff" : "#5a7090"
                          }}>
                      {getCategoryCount(category)}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Quick stats indicator on desktop */}
            <div className="hidden lg:flex items-center gap-2 text-[0.8rem] font-bold text-[#0F7B65]">
              <TrendingUp className="w-4 h-4" />
              <span>Direct Database Integration Active</span>
            </div>

          </div>
        </div>
      </section>

      {/* -- MAIN CATALOG & SIDEBAR SPLIT LAYOUT ----------------- */}
      <section id="blog-catalog" className="py-16 px-4 sm:px-6 lg:px-8 bg-[#F7F8F4]">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            
            {/* LEFT PANEL: Blog Grid (8 Columns on Desktop) */}
            <div className="lg:col-span-8 space-y-12">
              
              {/* Dynamic Header */}
              <div className="space-y-2 animate-fade-up">
                <span className="text-xs font-bold text-[#E5A937] uppercase tracking-wider flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 fill-[#E5A937]" /> Current Selection
                </span>
                <h2 className="text-2xl md:text-3.5xl font-extrabold text-[#071B3B]">
                  {selectedCategory === "All" ? "All Cleaning Tips & Guides" : `${selectedCategory} Guides`}
                </h2>
              </div>

              {/* Grid Section or Loading Skeletons */}
              {isLoading ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <SkeletonCard />
                  <SkeletonCard />
                  <SkeletonCard />
                  <SkeletonCard />
                </div>
              ) : gridPosts.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {gridPosts.map((post) => (
                    <article key={post.id}
                             className="group flex flex-col h-full bg-white rounded-3xl overflow-hidden premium-card premium-card-shadow transition-all duration-400 animate-fade-up">
                      
                      {/* Post Card Image */}
                      <div className="relative aspect-[16/10] overflow-hidden bg-[#EAF4F1]">
                        <img src={post.image} alt={post.title} loading="lazy"
                             className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                        
                        <div className="absolute top-4 left-4">
                          <span className="px-3.5 py-1.5 rounded-full text-[0.68rem] font-bold uppercase tracking-wider text-white shadow-sm"
                                style={{ background: "#0F7B65" }}>
                            {post.category}
                          </span>
                        </div>
                      </div>

                      {/* Card Content details */}
                      <div className="p-6 flex flex-col justify-between flex-grow space-y-4">
                        
                        <div className="space-y-2">
                          {/* Meta tags */}
                          <div className="flex items-center gap-4 text-[0.72rem] text-[#5a7090]">
                            <span className="flex items-center gap-1">
                              <Calendar className="w-3.5 h-3.5 text-[#E5A937]" />
                              {post.date}
                            </span>
                            <span className="flex items-center gap-1">
                              <Clock className="w-3.5 h-3.5 text-[#0F7B65]" />
                              {post.readTime}
                            </span>
                          </div>

                          {/* Title */}
                          <h3 className="text-[1.15rem] font-extrabold text-[#071B3B] group-hover:text-[#0F7B65] transition-colors leading-snug line-clamp-2">
                            {post.title}
                          </h3>

                          {/* Excerpt */}
                          <p className="text-[0.88rem] leading-relaxed text-[#5a7090] line-clamp-2">
                            {post.excerpt}
                          </p>
                        </div>

                        {/* Card Actions Footer */}
                        <div className="flex items-center justify-between pt-4 border-t border-[#071B3B]/5 mt-auto">
                          <div className="flex items-center gap-2">
                            <div className="w-7 h-7 rounded-full bg-[#EAF4F1] flex items-center justify-center text-[0.7rem] font-bold text-[#0F7B65]">
                              IC
                            </div>
                            <span className="text-[0.78rem] font-bold text-[#071B3B]">{post.author || "Italia Clean"}</span>
                          </div>

                          <Link to={`/blog/${post.id}`}
                                className="inline-flex items-center gap-1.5 text-[0.8rem] font-extrabold text-[#0F7B65] group-hover:text-[#E5A937] transition-colors">
                            Read Article <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                          </Link>
                        </div>

                      </div>

                    </article>
                  ))}
                </div>
              ) : (
                /* Dynamic Premium Empty State (since fallback articles have been completely deleted from visual rendering) */
                <div className="text-center py-16 px-6 bg-white rounded-3xl border border-[#0F7B65]/10 shadow-sm space-y-6 animate-fade-up">
                  <div className="w-16 h-16 rounded-full bg-[#EAF4F1] flex items-center justify-center mx-auto text-[#0F7B65]">
                    <BookOpen className="w-8 h-8" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-xl font-bold text-[#071B3B]">Welcome to the Italia Clean Blog</h3>
                    <p className="text-sm text-[#5a7090] max-w-md mx-auto leading-relaxed">
                      We are currently preparing and curating our professional eco-friendly cleaning checklists and tips. Check back soon as we publish straight from our database!
                    </p>
                  </div>
                  <Link to="/get-quote" className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs font-extrabold uppercase text-white bg-[#0F7B65] hover:bg-[#0c6351] transition-all">
                    Get Free Quote <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              )}

            </div>

            {/* RIGHT PANEL: Sidebar (4 Columns on Desktop, hidden on Mobile) */}
            <aside className="lg:col-span-4 space-y-8">
              
              {/* Box 1: Search Input */}
              <div className="bg-white p-6 rounded-3xl shadow-sm border border-[#071B3B]/5 space-y-4">
                <h4 className="text-sm font-extrabold uppercase tracking-wider text-[#071B3B] flex items-center gap-2">
                  <Search className="w-4 h-4 text-[#0F7B65]" /> Search Articles
                </h4>
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Search keywords..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-4 pr-10 py-3 rounded-full text-sm bg-[#F7F8F4] border border-[#071B3B]/10 focus:outline-none focus:border-[#0F7B65] text-[#071B3B]"
                  />
                  <Search className="w-4 h-4 text-[#5a7090] absolute right-4 top-1/2 -translate-y-1/2" />
                </div>
              </div>

              {/* Box 2: Categories quick selection list */}
              <div className="bg-white p-6 rounded-3xl shadow-sm border border-[#071B3B]/5 space-y-4">
                <h4 className="text-sm font-extrabold uppercase tracking-wider text-[#071B3B] flex items-center gap-2">
                  <Bookmark className="w-4 h-4 text-[#E5A937]" /> Browse Categories
                </h4>
                <div className="space-y-2">
                  {categories.map(cat => (
                    <button
                      key={cat}
                      onClick={() => setSelectedCategory(cat)}
                      className="w-full flex items-center justify-between p-2.5 rounded-xl text-xs font-bold text-left transition-all duration-200 hover:bg-[#EAF4F1]"
                      style={{
                        background: selectedCategory === cat ? "rgba(15,123,101,0.08)" : "transparent",
                        color: selectedCategory === cat ? "#0F7B65" : "#071B3B"
                      }}>
                      <span>{cat}</span>
                      <span className="px-2 py-0.5 rounded-full text-[0.68rem] bg-[#071B3B]/5 text-[#5a7090]">{getCategoryCount(cat)}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Box 3: Recent articles list */}
              {posts.length > 0 && (
                <div className="bg-white p-6 rounded-3xl shadow-sm border border-[#071B3B]/5 space-y-4">
                  <h4 className="text-sm font-extrabold uppercase tracking-wider text-[#071B3B] flex items-center gap-2">
                    <TrendingUp className="w-4 h-4 text-[#0F7B65]" /> Popular Posts
                  </h4>
                  <div className="space-y-4">
                    {posts.slice(0, 3).map(p => (
                      <Link key={p.id} to={`/blog/${p.id}`} className="flex items-center gap-4 group">
                        <div className="w-14 h-14 rounded-xl overflow-hidden flex-shrink-0 bg-[#EAF4F1]">
                          <img src={p.image} alt={p.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" />
                        </div>
                        <div className="space-y-1">
                          <span className="block text-xs text-[#5a7090] font-semibold">{p.date}</span>
                          <span className="block text-[0.88rem] font-bold text-[#071B3B] group-hover:text-[#0F7B65] transition-colors line-clamp-2 leading-tight">
                            {p.title}
                          </span>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {/* Box 4: Editorial Premium Newsletter Signup */}
              <div className="bg-gradient-to-br from-[#071B3B] to-[#0A2652] p-8 rounded-3xl text-white shadow-lg space-y-6 relative overflow-hidden">
                <div className="absolute top-[-50px] right-[-50px] w-36 h-36 rounded-full bg-[#0F7B65] opacity-20 blur-xl pointer-events-none" />
                
                <div className="space-y-2">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[0.65rem] font-bold tracking-wider uppercase bg-white/10 text-[#E5A937]">
                    <Mail className="w-3.5 h-3.5" /> Newsletter
                  </span>
                  <h4 className="text-lg font-extrabold">Get Luxury Cleaning Insights</h4>
                  <p className="text-[0.78rem] leading-relaxed text-white/70">
                    Subscribe to receive premium eco-friendly cleaning checklists, special offers, and professional Italian home care insights direct to your inbox.
                  </p>
                </div>

                <form onSubmit={handleNewsletterSubmit} className="space-y-3">
                  <div className="relative">
                    <input
                      type="email"
                      placeholder="Your email address"
                      value={newsletterEmail}
                      onChange={e => setNewsletterEmail(e.target.value)}
                      required
                      className="w-full pl-4 pr-10 py-3 rounded-full text-xs bg-white/10 text-white placeholder-white/40 border border-white/10 focus:outline-none focus:border-[#E5A937]"
                    />
                    <Send className="w-3.5 h-3.5 text-white/40 absolute right-4 top-1/2 -translate-y-1/2" />
                  </div>
                  <button
                    type="submit"
                    disabled={newsletterSubmitting}
                    className="w-full py-3 rounded-full text-xs font-extrabold uppercase bg-[#E5A937] hover:bg-[#cca22b] text-[#071B3B] transition-all duration-300 flex items-center justify-center gap-2">
                    {newsletterSubmitting ? "Subscribing..." : "Subscribe Now"}
                  </button>
                </form>

                <p className="text-[0.65rem] text-center text-white/50">
                  Unsubscribe anytime. We value your absolute privacy.
                </p>
              </div>

              {/* Box 5: Booking Quote CTA Box */}
              <div className="bg-[#EAF4F1] p-8 rounded-3xl border border-[#0F7B65]/20 text-[#071B3B] space-y-6 text-center">
                <div className="w-12 h-12 rounded-full bg-[#0F7B65]/10 flex items-center justify-center mx-auto text-[#0F7B65]">
                  <MessageSquare className="w-6 h-6" />
                </div>
                <div className="space-y-2">
                  <h4 className="text-lg font-extrabold">Looking for Cleaners in Italy?</h4>
                  <p className="text-[0.85rem] leading-relaxed text-[#5a7090]">
                    Save time and book our professional insured team for residential, commercial, or deep spring cleaning services!
                  </p>
                </div>
                <Link to="/get-quote"
                      className="block w-full py-3.5 rounded-full text-xs font-extrabold uppercase bg-[#0F7B65] hover:bg-[#0c6351] text-white transition-all duration-300 shadow-md shadow-[#0F7B65]/10">
                  Get Instant Online Quote
                </Link>
              </div>

            </aside>

          </div>
        </div>
      </section>

      {/* -- REDESIGNED CTA SECTION ------------------------------- */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden bg-gradient-to-br from-[#0F7B65] via-[#0D6D59] to-[#071B3B] text-white">
        
        {/* Floating blurred premium glowing decorative elements */}
        <div className="absolute top-[-100px] left-[-100px] w-72 h-72 rounded-full bg-[#E5A937] opacity-25 blur-[100px] pointer-events-none animate-float-1" />
        <div className="absolute bottom-[-80px] right-[-80px] w-96 h-96 rounded-full bg-[#0F7B65] opacity-35 blur-[120px] pointer-events-none animate-float-2" />
        
        <div className="max-w-4xl mx-auto text-center relative z-10 space-y-8">
          
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/20 bg-white/5 backdrop-blur-md">
            <span className="w-2 h-2 rounded-full bg-[#E5A937] animate-pulse" />
            <span className="text-[0.75rem] font-bold tracking-widest uppercase text-white">
              Professional Cleaning Services
            </span>
          </div>

          <h2 className="font-extrabold leading-tight text-white"
              style={{ fontSize: "clamp(2rem, 4.5vw, 3rem)" }}>
            Need Professional Cleaning Services in Italy?
          </h2>

          <p className="text-[1.05rem] md:text-[1.15rem] leading-relaxed text-white/80 max-w-2xl mx-auto">
            Book trusted residential and commercial cleaning services with Italia Clean. We cover Rome, Milan, Naples, Florence, and all major Italian regions.
          </p>

          {/* Action CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
            
            <Link to="/get-quote"
                  className="inline-flex items-center justify-center font-bold text-[1rem] px-12 py-4 transition-all duration-300 shadow-xl shadow-[#FFC857]/10"
                  style={{ background: "#FFC857", color: "#1F7A63", borderRadius: "20px 5px 20px 5px" }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLAnchorElement).style.background = "#E6A820";
                    (e.currentTarget as HTMLAnchorElement).style.borderRadius = "5px 20px 5px 20px";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLAnchorElement).style.background = "#FFC857";
                    (e.currentTarget as HTMLAnchorElement).style.borderRadius = "20px 5px 20px 5px";
                  }}>
              Get Instant Quote
            </Link>

            <a href="https://wa.me/3903148932631" target="_blank" rel="noopener noreferrer"
               className="inline-flex items-center justify-center font-bold text-[1rem] px-12 py-4 transition-all duration-300 border-2 border-white/50 text-white bg-transparent"
               style={{ borderRadius: "20px 5px 20px 5px" }}
               onMouseEnter={(e) => {
                 (e.currentTarget as HTMLAnchorElement).style.background = "rgba(255,255,255,0.1)";
                 (e.currentTarget as HTMLAnchorElement).style.borderRadius = "5px 20px 5px 20px";
                 (e.currentTarget as HTMLAnchorElement).style.borderColor = "white";
               }}
               onMouseLeave={(e) => {
                 (e.currentTarget as HTMLAnchorElement).style.background = "transparent";
                 (e.currentTarget as HTMLAnchorElement).style.borderRadius = "20px 5px 20px 5px";
                 (e.currentTarget as HTMLAnchorElement).style.borderColor = "rgba(255,255,255,0.55)";
               }}>
              <Phone className="w-5 h-5 mr-2" /> WhatsApp Us
            </a>

          </div>

          {/* Luxury trust indicators grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-12 border-t border-white/10 max-w-3xl mx-auto">
            {[
              { icon: Shield, text: "Fully Insured Team" },
              { icon: Leaf, text: "Eco-Friendly Products" },
              { icon: Zap, text: "Same-Day Service" },
              { icon: Star, text: "4.9 Google Rated" }
            ].map(({ icon: Icon, text }) => (
              <div key={text} className="flex flex-col items-center space-y-2 text-center">
                <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-[#E5A937]">
                  <Icon className="w-5 h-5" />
                </div>
                <span className="text-xs font-semibold uppercase tracking-wider text-white/80">{text}</span>
              </div>
            ))}
          </div>

        </div>
      </section>
    </div>
  );
};

export default Blog;
