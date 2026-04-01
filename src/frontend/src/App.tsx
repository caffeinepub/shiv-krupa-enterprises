import {
  Award,
  Camera,
  ChevronLeft,
  ChevronRight,
  Clock,
  HardHat,
  IndianRupee,
  LayoutGrid,
  Mail,
  MapPin,
  Menu,
  Package,
  Paintbrush,
  Phone,
  ShieldCheck,
  Star,
  Timer,
  UtensilsCrossed,
  X,
  Zap,
  ZoomIn,
} from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

// ---- Types ----
interface PortfolioItem {
  src: string;
  title: string;
  ocid: string;
}

interface TeamMember {
  name: string;
  role: string;
  phones: string[];
}

// ---- Data ----
const PORTFOLIO: PortfolioItem[] = [
  {
    src: "/assets/generated/portfolio-1.dim_800x600.jpg",
    title: "Modern Living Room",
    ocid: "portfolio.item.1",
  },
  {
    src: "/assets/generated/portfolio-2.dim_800x600.jpg",
    title: "Luxury Bedroom",
    ocid: "portfolio.item.2",
  },
  {
    src: "/assets/generated/portfolio-3.dim_800x600.jpg",
    title: "Designer Kitchen",
    ocid: "portfolio.item.3",
  },
  {
    src: "/assets/generated/portfolio-4.dim_800x600.jpg",
    title: "Corporate Office",
    ocid: "portfolio.item.4",
  },
  {
    src: "/assets/generated/portfolio-5.dim_800x600.jpg",
    title: "Spa Bathroom",
    ocid: "portfolio.item.5",
  },
  {
    src: "/assets/generated/portfolio-6.dim_800x600.jpg",
    title: "Home Library",
    ocid: "portfolio.item.6",
  },
];

const TEAM: TeamMember[] = [
  {
    name: "Yasin Khan",
    role: "Director",
    phones: ["+91 9819061074"],
  },
  {
    name: "Shaveen Khan",
    role: "Project Manager",
    phones: ["+91 8652656653"],
  },
  {
    name: "Vasim Khan (Elaichi)",
    role: "Mechanical Engineer",
    phones: ["+91 8169515066", "+91 9870161365"],
  },
];

// ---- Hero Slides Data ----
const HERO_SLIDES = [
  {
    bg: "/assets/generated/hero-interior.dim_1600x900.jpg",
    tagline: "Total Interior Solutions",
    subtitle: null,
  },
  {
    bg: "/assets/generated/hero-garage.dim_1600x900.jpg",
    tagline: "Commercial Auto Garage",
    subtitle: "All Kind Of Commercial Heavy Duty Vehicles Repair & Maintenance",
  },
];

// ---- Why Choose Us Data ----
const WHY_US = [
  {
    icon: Award,
    title: "10+ Years Experience",
    desc: "Over a decade of proven expertise across interior design, civil works, and commercial vehicle services — delivering reliable results every time.",
  },
  {
    icon: Package,
    title: "End-to-End Solutions",
    desc: "From initial concept and design to final installation and handover, we manage every step so you don't have to coordinate multiple vendors.",
  },
  {
    icon: Star,
    title: "Quality Materials",
    desc: "We source only premium-grade materials, hardware, and components — ensuring lasting durability, superior finish, and long-term value.",
  },
  {
    icon: ShieldCheck,
    title: "Trusted Professionals",
    desc: "Our team of certified technicians, skilled craftsmen, and experienced engineers brings precision and professionalism to every single project.",
  },
  {
    icon: Timer,
    title: "On-Time Delivery",
    desc: "We understand the value of your time. Our structured project management process ensures milestones are met and deadlines are respected.",
  },
  {
    icon: IndianRupee,
    title: "Affordable Pricing",
    desc: "Competitive, transparent pricing with no hidden charges. We believe premium quality and value for money can — and should — go hand in hand.",
  },
];

// ---- Hooks ----

// ---- Testimonials Data ----
const TESTIMONIALS = [
  {
    name: "Rajesh Sharma",
    location: "Taloja, Navi Mumbai",
    role: "Homeowner",
    review:
      "Shree Shivkrupa transformed our entire home interior in just 3 weeks. The modular kitchen they installed is absolutely stunning — perfect finish, premium materials, and delivered right on time. Highly recommended!",
  },
  {
    name: "Mohammed Idrisi",
    location: "Panvel, Raigad",
    role: "Fleet Owner",
    review:
      "I've been getting my commercial trucks serviced here for 2 years now. Vasim and his team are incredibly skilled — they diagnosed a complex engine issue in hours that other mechanics couldn't figure out in days. Trustworthy and professional.",
  },
  {
    name: "Priya Nair",
    location: "Kharghar, Navi Mumbai",
    role: "Interior Design Client",
    review:
      "The sofa and living room furniture they crafted for us is of exceptional quality. The attention to detail, the fabric selection, and the craftsmanship exceeded our expectations. Our home looks like it's out of a magazine!",
  },
  {
    name: "Suresh Patil",
    location: "Taloja Industrial Area",
    role: "Factory Owner",
    review:
      "We hired them for a complete CCTV installation across our factory premises. The setup is seamless, well-organized, and the team explained everything clearly. The civil work for cable management was also top-notch.",
  },
  {
    name: "Anita Desai",
    location: "Ulwe, Navi Mumbai",
    role: "Apartment Owner",
    review:
      "From the sliding windows to the interior painting, every single task was done with care and precision. The team is courteous, cleans up after work, and the pricing is very transparent. A company you can truly rely on.",
  },
];

function useScrollReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("visible");
            observer.unobserve(e.target);
          }
        }
      },
      { threshold: 0.12 },
    );
    for (const el of els) observer.observe(el);
    return () => observer.disconnect();
  }, []);
}

function useNavScroll() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);
  return scrolled;
}

// ---- Navigation ----
function Nav() {
  const scrolled = useNavScroll();
  const [open, setOpen] = useState(false);
  const navLinks = [
    "About",
    "Services",
    "Materials",
    "Why Us",
    "Testimonials",
    "Team",
    "Portfolio",
    "Contact",
  ];

  const handleNav = (id: string) => {
    setOpen(false);
    const sectionId =
      id === "Why Us" ? "why-us" : id.toLowerCase().replace(/ /g, "-");
    document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "nav-scrolled" : "bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="font-poppins font-semibold text-sm tracking-wide"
          style={{ color: scrolled ? "#111" : "white" }}
          data-ocid="nav.link"
        >
          Shree Shivkrupa Enterprises
        </button>

        <nav className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <button
              type="button"
              key={link}
              onClick={() => handleNav(link)}
              className="font-opensans text-sm font-medium transition-colors hover:text-gold"
              style={{ color: scrolled ? "#222" : "rgba(255,255,255,0.9)" }}
              data-ocid="nav.link"
            >
              {link}
            </button>
          ))}
          <button
            type="button"
            onClick={() => handleNav("Contact")}
            className="font-poppins text-sm font-semibold px-5 py-2 rounded bg-gold text-white hover:bg-gold-hover transition-colors"
            data-ocid="nav.primary_button"
          >
            Get in Touch
          </button>
        </nav>

        <button
          type="button"
          className="md:hidden p-2"
          style={{ color: scrolled ? "#111" : "white" }}
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
          data-ocid="nav.toggle"
        >
          <Menu size={22} />
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-white border-t border-border">
          <div className="flex flex-col px-6 py-4 gap-4">
            {navLinks.map((link) => (
              <button
                type="button"
                key={link}
                onClick={() => handleNav(link)}
                className="text-left font-opensans text-sm font-medium text-foreground hover:text-gold transition-colors"
                data-ocid="nav.link"
              >
                {link}
              </button>
            ))}
            <button
              type="button"
              onClick={() => handleNav("Contact")}
              className="font-poppins text-sm font-semibold px-5 py-2 rounded bg-gold text-white hover:bg-gold-hover transition-colors self-start"
              data-ocid="nav.primary_button"
            >
              Get in Touch
            </button>
          </div>
        </div>
      )}
    </header>
  );
}

// ---- Hero ----
function Hero() {
  const [current, setCurrent] = useState(0);
  const [fading, setFading] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const goTo = useCallback((index: number) => {
    setFading(true);
    setTimeout(() => {
      setCurrent(index);
      setFading(false);
    }, 400);
  }, []);

  const goPrev = useCallback(() => {
    goTo((current - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  }, [current, goTo]);

  const goNext = useCallback(() => {
    goTo((current + 1) % HERO_SLIDES.length);
  }, [current, goTo]);

  // Auto-advance every 5 seconds
  useEffect(() => {
    timerRef.current = setTimeout(() => {
      goTo((current + 1) % HERO_SLIDES.length);
    }, 5000);
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [current, goTo]);

  const slide = HERO_SLIDES[current];

  return (
    <section
      className="relative min-h-screen flex items-center justify-center text-center px-6 overflow-hidden"
      style={{
        backgroundImage: `url('${slide.bg}')`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        transition: "background-image 0.4s ease",
      }}
    >
      {/* Dark overlay */}
      <div
        className="absolute inset-0"
        style={{ background: "rgba(0,0,0,0.55)" }}
      />

      {/* Slide content */}
      <div
        className="relative z-10 max-w-2xl"
        style={{
          opacity: fading ? 0 : 1,
          transform: fading ? "translateY(12px)" : "translateY(0)",
          transition: "opacity 0.4s ease, transform 0.4s ease",
        }}
      >
        <p
          className="font-playfair italic mb-4"
          style={{
            color: "oklch(var(--gold))",
            fontSize: "1rem",
            letterSpacing: "0.15em",
          }}
        >
          Welcome to
        </p>
        <h1
          className="font-poppins font-bold text-white mb-4"
          style={{
            fontSize: "clamp(2rem, 4.5vw, 3.4rem)",
            lineHeight: 1.15,
            letterSpacing: "-0.01em",
          }}
        >
          Shree Shivkrupa Enterprises
        </h1>
        <p
          className="font-playfair italic"
          style={{
            color: "oklch(var(--gold))",
            fontSize: "clamp(1.05rem, 2.5vw, 1.35rem)",
            marginBottom: slide.subtitle ? "0.75rem" : "2rem",
          }}
        >
          {slide.tagline}
        </p>
        {slide.subtitle && (
          <p
            className="font-opensans text-white mb-8"
            style={{
              fontSize: "clamp(0.85rem, 1.8vw, 1rem)",
              opacity: 0.85,
              maxWidth: "520px",
              margin: "0 auto 2rem",
            }}
          >
            {slide.subtitle}
          </p>
        )}
        <button
          type="button"
          onClick={() =>
            document
              .getElementById("contact")
              ?.scrollIntoView({ behavior: "smooth" })
          }
          className="font-poppins font-semibold px-8 py-3.5 rounded bg-gold text-white hover:bg-gold-hover transition-all duration-300"
          style={{ fontSize: "0.95rem", letterSpacing: "0.04em" }}
          data-ocid="hero.primary_button"
        >
          Get in Touch
        </button>
      </div>

      {/* Left Arrow */}
      <button
        type="button"
        onClick={goPrev}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 flex items-center justify-center rounded-full text-white transition-all duration-200"
        style={{
          background: "rgba(255,255,255,0.15)",
          backdropFilter: "blur(4px)",
        }}
        aria-label="Previous slide"
        data-ocid="hero.pagination_prev"
      >
        <ChevronLeft size={22} />
      </button>

      {/* Right Arrow */}
      <button
        type="button"
        onClick={goNext}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 flex items-center justify-center rounded-full text-white transition-all duration-200"
        style={{
          background: "rgba(255,255,255,0.15)",
          backdropFilter: "blur(4px)",
        }}
        aria-label="Next slide"
        data-ocid="hero.pagination_next"
      >
        <ChevronRight size={22} />
      </button>

      {/* Dot Indicators */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex gap-2.5">
        {HERO_SLIDES.map((heroSlide, i) => (
          <button
            key={heroSlide.tagline}
            type="button"
            onClick={() => goTo(i)}
            aria-label={`Go to slide ${i + 1}`}
            className="transition-all duration-300 rounded-full"
            style={{
              width: i === current ? "28px" : "8px",
              height: "8px",
              background:
                i === current ? "oklch(var(--gold))" : "rgba(255,255,255,0.5)",
            }}
            data-ocid="hero.toggle"
          />
        ))}
      </div>
    </section>
  );
}

// ---- About ----
function About() {
  return (
    <section id="about" className="py-24 px-6 bg-white">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        <div className="reveal overflow-hidden rounded-sm">
          <img
            src="/assets/generated/about-interior.dim_800x600.jpg"
            alt="Shree Shivkrupa Enterprises workspace"
            className="w-full h-[400px] object-cover"
            style={{ filter: "brightness(0.97)" }}
          />
        </div>
        <div className="reveal reveal-delay-2">
          <p className="font-opensans text-xs font-medium tracking-widest text-gold uppercase mb-3">
            About Us
          </p>
          <h2
            className="font-poppins font-bold text-matte-black"
            style={{ fontSize: "clamp(1.75rem, 3vw, 2.4rem)", lineHeight: 1.2 }}
          >
            Craftsmanship Meets Innovation
          </h2>
          <span className="gold-rule" />
          <p
            className="font-opensans text-foreground leading-relaxed mb-5"
            style={{ color: "#444", fontSize: "1.0rem" }}
          >
            Shree Shivkrupa Enterprises is a trusted total solutions provider
            based in Taloja, offering premium interior design services alongside
            a full-service commercial heavy duty vehicle auto garage. We handle
            everything — from transforming your living and work spaces to
            keeping your fleet running at peak performance.
          </p>
          <p
            className="font-opensans text-foreground leading-relaxed mb-8"
            style={{ color: "#444", fontSize: "1.0rem" }}
          >
            With expertise spanning modular kitchens, CCTV solutions, civil
            works, electrical services, and heavy vehicle repair &amp;
            maintenance, we bring professional quality and committed service to
            every project.
          </p>
          <button
            type="button"
            onClick={() =>
              document
                .getElementById("services")
                ?.scrollIntoView({ behavior: "smooth" })
            }
            className="font-poppins font-semibold px-7 py-3 rounded border-2 border-gold text-gold hover:bg-gold hover:text-white transition-all duration-300 text-sm tracking-wide"
            data-ocid="about.secondary_button"
          >
            Our Services
          </button>
        </div>
      </div>
    </section>
  );
}

// Custom Sofa/Layers icon
function SofaIcon({ size }: { size: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      role="img"
      aria-label="Sofa and mattress"
    >
      <title>Sofa and mattress</title>
      <path d="M20 9V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v3" />
      <path d="M2 11a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2z" />
      <path d="M6 17v2" />
      <path d="M18 17v2" />
    </svg>
  );
}

// Custom Furniture/Armchair icon
function ArmchairIcon({ size }: { size: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      role="img"
      aria-label="Furniture and interior"
    >
      <title>Furniture and interior</title>
      <path d="M19 9V6a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v3" />
      <path d="M3 11v5a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v2H7v-2a2 2 0 0 0-4 0Z" />
      <path d="M5 18v2" />
      <path d="M19 18v2" />
    </svg>
  );
}

// ---- Services ----
const SERVICES = [
  {
    icon: (s: number) => (
      <svg
        width={s}
        height={s}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        role="img"
        aria-label="Heavy vehicle repair"
      >
        <title>Heavy vehicle repair</title>
        <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
      </svg>
    ),
    title: "Commercial Heavy Duty Vehicle Repair",
    desc: "Expert repair & maintenance of all kinds of commercial heavy duty vehicles — trucks, buses, tempos, and fleet vehicles. Our experienced mechanics handle engine overhauls, brake systems, electrical faults, and routine servicing. Ideal for transport companies and fleet operators looking for reliable, efficient turnaround.",
    image: "/assets/generated/service-vehicle-repair.dim_600x400.jpg",
    ocid: "services.item.1",
  },
  {
    icon: (s: number) => <ArmchairIcon size={s} />,
    title: "Furniture & Interior",
    desc: "Custom furniture design and complete interior solutions tailored to your lifestyle, personality, and spatial requirements. From living rooms and bedrooms to corporate offices and retail spaces, we craft interiors that are both functional and aesthetically stunning. Suitable for homeowners, builders, and businesses seeking a premium finish.",
    image: "/assets/generated/service-furniture-interior.dim_600x400.jpg",
    ocid: "services.item.2",
  },
  {
    icon: (s: number) => <SofaIcon size={s} />,
    title: "All Types Of Sofa & Mattress",
    desc: "Premium sofa and mattress solutions including design consultation, custom manufacturing, repair, and reupholstery. We work with high-quality foam, fabric, and leather materials for homes, hotels, offices, and showrooms. Whether you need a new centerpiece sofa or a complete sleeping solution, we deliver lasting comfort and style.",
    image: "/assets/generated/service-sofa-mattress.dim_600x400.jpg",
    ocid: "services.item.3",
  },
  {
    icon: (s: number) => <UtensilsCrossed size={s} />,
    title: "Full Modular Kitchen",
    desc: "End-to-end modular kitchen design, supply, and installation — sleek, functional, and built to last with the finest materials. We offer a wide range of cabinet finishes, countertop options, and hardware choices to match any interior style. Perfect for new homes, renovations, and commercial kitchens that demand both beauty and practicality.",
    image: "/assets/generated/service-modular-kitchen.dim_600x400.jpg",
    ocid: "services.item.4",
  },
  {
    icon: (s: number) => <Camera size={s} />,
    title: "All Types Of CCTV Camera Solutions",
    desc: "Complete surveillance systems from site survey and planning to professional installation and monitoring setup. We supply and install IP cameras, DVR/NVR systems, and remote viewing solutions for homes, offices, warehouses, and factories. Our security solutions ensure round-the-clock protection and peace of mind.",
    image: "/assets/generated/service-cctv.dim_600x400.jpg",
    ocid: "services.item.5",
  },
  {
    icon: (s: number) => <HardHat size={s} />,
    title: "Civil Work Contract",
    desc: "Comprehensive civil construction and contracting services — from structural masonry and concrete work to plastering, tiling, and finishing. We undertake residential and commercial projects with strict quality control and timely delivery. Our skilled workforce handles everything from new constructions to major renovations and extensions.",
    image: "/assets/generated/service-civil-work.dim_600x400.jpg",
    ocid: "services.item.6",
  },
  {
    icon: (s: number) => <Paintbrush size={s} />,
    title: "Interior & Exterior Painting",
    desc: "Professional interior and exterior painting services using premium paints for a flawless, long-lasting finish. We handle surface preparation, priming, texture work, and final coats with precision. From vibrant feature walls to complete building exteriors, our team delivers spotless results for homes, offices, and commercial properties.",
    image: "/assets/generated/service-painting.dim_600x400.jpg",
    ocid: "services.item.7",
  },
  {
    icon: (s: number) => <Zap size={s} />,
    title: "Residential Electrical Services",
    desc: "Certified electrical wiring, distribution board upgrades, lighting design, fan and AC point installation, and ongoing maintenance for safe and efficient homes. We follow IS code standards and use quality-approved materials to ensure safety and compliance. Ideal for new builds, renovations, and homes requiring electrical system upgrades.",
    image: "/assets/generated/service-electrical.dim_600x400.jpg",
    ocid: "services.item.8",
  },
  {
    icon: (s: number) => <LayoutGrid size={s} />,
    title: "Sliding Windows & Glass Work",
    desc: "Custom sliding windows, fixed glass panels, glass partitions, and glazing solutions crafted for elegance and energy efficiency. We work with toughened glass, uPVC and aluminium frames in a range of finishes and colors. Suitable for residential balconies, office cabins, showrooms, and any space needing precision-fitted glass solutions.",
    image: "/assets/generated/service-glass-windows.dim_600x400.jpg",
    ocid: "services.item.9",
  },
];

function Services() {
  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="services"
      className="py-24 px-6"
      style={{ background: "oklch(var(--background))" }}
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16 reveal">
          <p className="font-opensans text-xs font-medium tracking-widest text-gold uppercase mb-3">
            What We Do
          </p>
          <h2
            className="font-poppins font-bold text-matte-black"
            style={{ fontSize: "clamp(1.75rem, 3vw, 2.4rem)" }}
          >
            Our Services
          </h2>
          <span className="gold-rule mx-auto" />
          <p
            className="font-opensans mt-4 max-w-xl mx-auto"
            style={{ color: "#555", fontSize: "1rem" }}
          >
            From luxury interiors to heavy vehicle repair, we offer end-to-end
            solutions for homes, businesses, and commercial fleets.
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
          {SERVICES.map((svc, i) => (
            <div
              key={svc.title}
              className={`reveal reveal-delay-${(i % 3) + 1} bg-white rounded-sm overflow-hidden transition-all duration-300 flex flex-col`}
              style={{
                boxShadow: "0 2px 12px rgba(0,0,0,0.07)",
                borderTop: "3px solid transparent",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLDivElement).style.borderTopColor =
                  "oklch(var(--gold))";
                (e.currentTarget as HTMLDivElement).style.boxShadow =
                  "0 8px 32px rgba(0,0,0,0.13)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLDivElement).style.borderTopColor =
                  "transparent";
                (e.currentTarget as HTMLDivElement).style.boxShadow =
                  "0 2px 12px rgba(0,0,0,0.07)";
              }}
              data-ocid={svc.ocid}
            >
              {/* Service image */}
              <div className="overflow-hidden" style={{ aspectRatio: "3/2" }}>
                <img
                  src={svc.image}
                  alt={svc.title}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                />
              </div>

              {/* Card body */}
              <div className="p-6 flex flex-col flex-1">
                <div className="flex items-center gap-3 mb-3">
                  <div
                    className="w-9 h-9 rounded flex items-center justify-center flex-shrink-0"
                    style={{ background: "oklch(var(--gold) / 0.12)" }}
                  >
                    <span style={{ color: "oklch(var(--gold))" }}>
                      {svc.icon(18)}
                    </span>
                  </div>
                  <h3 className="font-poppins font-semibold text-matte-black text-sm leading-snug">
                    {svc.title}
                  </h3>
                </div>
                <p
                  className="font-opensans text-sm leading-relaxed flex-1"
                  style={{ color: "#555" }}
                >
                  {svc.desc}
                </p>
                <button
                  type="button"
                  onClick={scrollToContact}
                  className="mt-4 font-poppins text-xs font-semibold tracking-wide self-start transition-colors hover:text-gold-hover"
                  style={{ color: "oklch(var(--gold))" }}
                  data-ocid="services.secondary_button"
                >
                  Get Quote →
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ---- Why Choose Us ----
function WhyUs() {
  return (
    <section id="why-us" className="py-24 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16 reveal">
          <p className="font-opensans text-xs font-medium tracking-widest text-gold uppercase mb-3">
            Our Promise
          </p>
          <h2
            className="font-poppins font-bold text-matte-black"
            style={{ fontSize: "clamp(1.75rem, 3vw, 2.4rem)" }}
          >
            Why Choose Us
          </h2>
          <span className="gold-rule mx-auto" />
          <p
            className="font-opensans mt-4 max-w-xl mx-auto"
            style={{ color: "#555", fontSize: "1rem" }}
          >
            Here's what sets Shree Shivkrupa Enterprises apart from the rest —
            quality, trust, and commitment on every project.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {WHY_US.map((item, i) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className={`reveal reveal-delay-${(i % 3) + 1} group flex flex-col items-start p-7 rounded-sm transition-all duration-300`}
                style={{
                  background: "#fafaf8",
                  boxShadow: "0 2px 12px rgba(0,0,0,0.06)",
                  borderLeft: "3px solid transparent",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLDivElement).style.borderLeftColor =
                    "oklch(var(--gold))";
                  (e.currentTarget as HTMLDivElement).style.boxShadow =
                    "0 8px 32px rgba(0,0,0,0.11)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLDivElement).style.borderLeftColor =
                    "transparent";
                  (e.currentTarget as HTMLDivElement).style.boxShadow =
                    "0 2px 12px rgba(0,0,0,0.06)";
                }}
                data-ocid={`why-us.item.${i + 1}`}
              >
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center mb-5 flex-shrink-0"
                  style={{
                    background: "oklch(var(--gold) / 0.12)",
                    border: "1.5px solid oklch(var(--gold) / 0.25)",
                  }}
                >
                  <Icon size={20} style={{ color: "oklch(var(--gold))" }} />
                </div>
                <h3 className="font-poppins font-semibold text-matte-black text-base mb-2">
                  {item.title}
                </h3>
                <p
                  className="font-opensans text-sm leading-relaxed"
                  style={{ color: "#555" }}
                >
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// ---- Team ----
function Team() {
  return (
    <section
      id="team"
      className="py-24 px-6"
      style={{ background: "oklch(var(--background))" }}
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16 reveal">
          <p className="font-opensans text-xs font-medium tracking-widest text-gold uppercase mb-3">
            The People Behind
          </p>
          <h2
            className="font-poppins font-bold text-matte-black"
            style={{ fontSize: "clamp(1.75rem, 3vw, 2.4rem)" }}
          >
            Our Team
          </h2>
          <span className="gold-rule mx-auto" />
        </div>
        <div className="grid sm:grid-cols-3 gap-8 max-w-3xl mx-auto">
          {TEAM.map((member, i) => (
            <div
              key={member.name}
              className={`reveal reveal-delay-${i + 1} text-center group`}
              data-ocid={`team.item.${i + 1}`}
            >
              <div
                className="w-20 h-20 rounded-full mx-auto mb-5 flex items-center justify-center"
                style={{
                  background: "oklch(var(--gold) / 0.12)",
                  border: "2px solid oklch(var(--gold) / 0.3)",
                }}
              >
                <span
                  className="font-poppins font-bold text-2xl"
                  style={{ color: "oklch(var(--gold))" }}
                >
                  {member.name.charAt(0)}
                </span>
              </div>
              <h3 className="font-poppins font-semibold text-matte-black text-lg mb-1">
                {member.name}
              </h3>
              <p
                className="font-opensans text-xs uppercase tracking-widest mb-3"
                style={{ color: "oklch(var(--gold))" }}
              >
                {member.role}
              </p>
              <div className="space-y-1.5">
                {member.phones.map((phone) => (
                  <a
                    key={phone}
                    href={`tel:${phone.replace(/\s/g, "")}`}
                    className="flex items-center justify-center gap-2 font-opensans text-sm font-medium text-foreground hover:text-gold transition-colors group"
                    data-ocid="team.link"
                  >
                    <Phone size={13} style={{ color: "oklch(var(--gold))" }} />
                    {phone}
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ---- Portfolio ----
function Portfolio() {
  const [lightbox, setLightbox] = useState<number | null>(null);

  const closeLightbox = useCallback(() => setLightbox(null), []);
  const prev = useCallback(
    () =>
      setLightbox((i) =>
        i === null ? null : (i - 1 + PORTFOLIO.length) % PORTFOLIO.length,
      ),
    [],
  );
  const next = useCallback(
    () => setLightbox((i) => (i === null ? null : (i + 1) % PORTFOLIO.length)),
    [],
  );

  useEffect(() => {
    if (lightbox === null) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
      if (e.key === "Escape") closeLightbox();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [lightbox, prev, next, closeLightbox]);

  return (
    <section id="portfolio" className="py-24 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16 reveal">
          <p className="font-opensans text-xs font-medium tracking-widest text-gold uppercase mb-3">
            Our Work
          </p>
          <h2
            className="font-poppins font-bold text-matte-black"
            style={{ fontSize: "clamp(1.75rem, 3vw, 2.4rem)" }}
          >
            Portfolio
          </h2>
          <span className="gold-rule mx-auto" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {PORTFOLIO.map((item, i) => (
            <button
              key={item.title}
              type="button"
              className={`portfolio-item reveal reveal-delay-${(i % 3) + 1} relative overflow-hidden rounded-sm cursor-pointer w-full`}
              style={{ aspectRatio: "4/3" }}
              onClick={() => setLightbox(i)}
              data-ocid={item.ocid}
              aria-label={`View ${item.title}`}
            >
              <img
                src={item.src}
                alt={item.title}
                className="w-full h-full object-cover transition-transform duration-500"
              />
              <div
                className="portfolio-overlay absolute inset-0 flex flex-col items-center justify-center opacity-0 transition-opacity duration-300"
                style={{ background: "rgba(17,17,17,0.65)" }}
              >
                <ZoomIn size={28} color="white" className="mb-3" />
                <p className="font-poppins font-semibold text-white text-sm tracking-wide">
                  {item.title}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {lightbox !== null && (
        <dialog
          aria-label="Portfolio lightbox"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 m-0 max-w-none max-h-none w-full h-full border-0"
          style={{ background: "rgba(0,0,0,0.9)" }}
          data-ocid="portfolio.modal"
          open
        >
          <button
            type="button"
            className="absolute top-5 right-5 text-white hover:text-gold transition-colors"
            onClick={closeLightbox}
            data-ocid="portfolio.close_button"
            aria-label="Close lightbox"
          >
            <X size={28} />
          </button>
          <button
            type="button"
            className="absolute left-4 text-white hover:text-gold transition-colors"
            onClick={prev}
            data-ocid="portfolio.pagination_prev"
            aria-label="Previous image"
          >
            <ChevronLeft size={36} />
          </button>
          <div className="max-w-4xl w-full text-center">
            <img
              src={PORTFOLIO[lightbox].src}
              alt={PORTFOLIO[lightbox].title}
              className="w-full max-h-[75vh] object-contain rounded-sm"
            />
            <p className="font-playfair italic text-white mt-4 text-lg">
              {PORTFOLIO[lightbox].title}
            </p>
            <p
              className="font-opensans text-sm mt-1"
              style={{ color: "rgba(255,255,255,0.5)" }}
            >
              {lightbox + 1} / {PORTFOLIO.length}
            </p>
          </div>
          <button
            type="button"
            className="absolute right-4 text-white hover:text-gold transition-colors"
            onClick={next}
            data-ocid="portfolio.pagination_next"
            aria-label="Next image"
          >
            <ChevronRight size={36} />
          </button>
        </dialog>
      )}
    </section>
  );
}

// ---- Contact ----
function Contact() {
  const [form, setForm] = useState({ name: "", phone: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1200);
  };

  return (
    <section
      id="contact"
      style={{ background: "oklch(var(--background))" }}
      className="py-24 px-6"
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16 reveal">
          <p className="font-opensans text-xs font-medium tracking-widest text-gold uppercase mb-3">
            Get In Touch
          </p>
          <h2
            className="font-poppins font-bold text-matte-black"
            style={{ fontSize: "clamp(1.75rem, 3vw, 2.4rem)" }}
          >
            Contact Us
          </h2>
          <span className="gold-rule mx-auto" />
        </div>
        <div className="grid md:grid-cols-2 gap-16">
          {/* Info */}
          <div className="reveal">
            <h3 className="font-poppins font-semibold text-matte-black text-xl mb-2">
              Let's Talk
            </h3>
            <p
              className="font-playfair italic text-gold mb-8"
              style={{ fontSize: "1.05rem" }}
            >
              Total Interior Solutions &amp; Commercial Auto Garage
            </p>
            <div className="space-y-6">
              <a
                href="tel:+919819061074"
                className="flex items-start gap-4 group"
                data-ocid="contact.link"
              >
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
                  style={{ background: "oklch(var(--gold) / 0.12)" }}
                >
                  <Phone size={16} style={{ color: "oklch(var(--gold))" }} />
                </div>
                <div>
                  <p className="font-opensans text-xs text-muted-foreground uppercase tracking-widest mb-0.5">
                    Phone (Director)
                  </p>
                  <p className="font-opensans font-medium text-foreground group-hover:text-gold transition-colors">
                    +91 9819061074
                  </p>
                </div>
              </a>
              <a
                href="mailto:info@shreeshivkrupaenterprises.com"
                className="flex items-start gap-4 group"
                data-ocid="contact.link"
              >
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
                  style={{ background: "oklch(var(--gold) / 0.12)" }}
                >
                  <Mail size={16} style={{ color: "oklch(var(--gold))" }} />
                </div>
                <div>
                  <p className="font-opensans text-xs text-muted-foreground uppercase tracking-widest mb-0.5">
                    Email
                  </p>
                  <p className="font-opensans font-medium text-foreground group-hover:text-gold transition-colors">
                    info@shreeshivkrupaenterprises.com
                  </p>
                </div>
              </a>
              <div className="flex items-start gap-4">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
                  style={{ background: "oklch(var(--gold) / 0.12)" }}
                >
                  <MapPin size={16} style={{ color: "oklch(var(--gold))" }} />
                </div>
                <div>
                  <p className="font-opensans text-xs text-muted-foreground uppercase tracking-widest mb-0.5">
                    Address
                  </p>
                  <p className="font-opensans font-medium text-foreground leading-relaxed">
                    House No. 44/B, Shop No. 02,
                    <br />
                    Khalchi Ali Road, Rohinjan Village,
                    <br />
                    Taloja 410208
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
                  style={{ background: "oklch(var(--gold) / 0.12)" }}
                >
                  <Clock size={16} style={{ color: "oklch(var(--gold))" }} />
                </div>
                <div>
                  <p className="font-opensans text-xs text-muted-foreground uppercase tracking-widest mb-0.5">
                    Hours
                  </p>
                  <p className="font-opensans font-medium text-foreground">
                    Mon – Sat, 10am – 7pm
                  </p>
                </div>
              </div>
              {/* GSTIN */}
              <div className="flex items-start gap-4">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
                  style={{ background: "oklch(var(--gold) / 0.12)" }}
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    style={{ color: "oklch(var(--gold))" }}
                    role="img"
                    aria-label="GSTIN"
                  >
                    <title>GSTIN</title>
                    <rect x="3" y="4" width="18" height="16" rx="2" />
                    <path d="M7 8h10" />
                    <path d="M7 12h10" />
                    <path d="M7 16h6" />
                  </svg>
                </div>
                <div>
                  <p className="font-opensans text-xs text-muted-foreground uppercase tracking-widest mb-0.5">
                    GSTIN
                  </p>
                  <p className="font-opensans font-medium text-foreground font-mono tracking-wider">
                    27AERFS5691A1ZM
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="reveal reveal-delay-2">
            {submitted ? (
              <div
                className="bg-white rounded-sm p-10 text-center"
                style={{ boxShadow: "0 2px 12px rgba(0,0,0,0.07)" }}
                data-ocid="contact.success_state"
              >
                <div
                  className="w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-5"
                  style={{ background: "oklch(var(--gold) / 0.15)" }}
                >
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="oklch(var(--gold))"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    role="img"
                    aria-label="Success checkmark"
                  >
                    <title>Success</title>
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </div>
                <h3 className="font-poppins font-semibold text-matte-black text-xl mb-2">
                  Thank You!
                </h3>
                <p className="font-opensans text-sm" style={{ color: "#555" }}>
                  We'll be in touch soon.
                </p>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="bg-white rounded-sm p-8 space-y-5"
                style={{ boxShadow: "0 2px 12px rgba(0,0,0,0.07)" }}
              >
                <div>
                  <label
                    htmlFor="contact-name"
                    className="font-opensans text-xs font-medium uppercase tracking-widest text-muted-foreground block mb-1.5"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, name: e.target.value }))
                    }
                    placeholder="Your full name"
                    className="w-full border border-border rounded-sm px-4 py-2.5 font-opensans text-sm text-foreground bg-background focus:outline-none focus:ring-2"
                    data-ocid="contact.input"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-phone"
                    className="font-opensans text-xs font-medium uppercase tracking-widest text-muted-foreground block mb-1.5"
                  >
                    Phone
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    value={form.phone}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, phone: e.target.value }))
                    }
                    placeholder="+91 XXXXX XXXXX"
                    className="w-full border border-border rounded-sm px-4 py-2.5 font-opensans text-sm text-foreground bg-background focus:outline-none focus:ring-2"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-message"
                    className="font-opensans text-xs font-medium uppercase tracking-widest text-muted-foreground block mb-1.5"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    rows={5}
                    value={form.message}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, message: e.target.value }))
                    }
                    placeholder="Tell us about your project..."
                    className="w-full border border-border rounded-sm px-4 py-2.5 font-opensans text-sm text-foreground bg-background focus:outline-none focus:ring-2 resize-none"
                    data-ocid="contact.textarea"
                  />
                </div>
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full font-poppins font-semibold py-3 rounded-sm bg-gold text-white hover:bg-gold-hover transition-colors disabled:opacity-70 text-sm tracking-wide"
                  data-ocid="contact.submit_button"
                >
                  {loading ? "Sending…" : "Send Message"}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

// ---- Materials for Sale ----
const MATERIALS = [
  {
    name: "PVC Ceiling Panel",
    price: "₹45 / sq.ft",
    desc: "Lightweight, moisture-resistant ceiling panels ideal for homes, offices, and commercial spaces. Easy to install and maintain.",
    img: "/assets/generated/pvc-ceiling-panel.dim_600x400.jpg",
  },
  {
    name: "PVC Wall Panel",
    price: "₹50 / sq.ft",
    desc: "Durable PVC wall panels offering a clean, modern finish. Waterproof and available in a variety of textures and colors.",
    img: "/assets/generated/pvc-wall-panel.dim_600x400.jpg",
  },
  {
    name: "PVC Fluted Panel",
    price: "₹65 / sq.ft",
    desc: "Elegant fluted PVC panels that add depth and texture to any interior wall. Width: 12 inch | Length: 10ft | Thickness: 10mm. Waterproof, easy to install, and perfect for modern feature walls.",
    img: "/assets/generated/pvc-fluted-panel-new.dim_600x400.jpg",
  },
  {
    name: "WPC Fluted Panel",
    price: "₹80 / sq.ft",
    desc: "Wood-Plastic Composite fluted panels combining the warmth of wood with the durability of plastic. Perfect for modern interiors.",
    img: "/assets/generated/wpc-fluted-panel.dim_600x400.jpg",
  },
  {
    name: "UV Marble Sheet",
    price: "₹90 / sq.ft",
    desc: "High-gloss UV marble sheets that replicate the look of natural stone at a fraction of the cost. Scratch and stain resistant.",
    img: "/assets/generated/uv-marble-sheet.dim_600x400.jpg",
  },
  {
    name: "PVC Door & WPC Door",
    price: "₹3,500 onwards",
    desc: "Waterproof, termite-proof PVC and WPC doors suitable for bathrooms, kitchens, and all interior spaces.",
    img: "/assets/generated/pvc-wpc-door.dim_600x400.jpg",
  },
  {
    name: "Charcoal Fluted Panel",
    price: "₹95 / sq.ft",
    desc: "Premium charcoal-toned fluted panels for a bold, sophisticated feature wall. Adds contrast and drama to any space.",
    img: "/assets/generated/charcoal-fluted-panel.dim_600x400.jpg",
  },
  {
    name: "Glass Tile",
    price: "₹120 / sq.ft",
    desc: "Translucent glass tiles that reflect light beautifully, ideal for kitchens, bathrooms, and decorative accent walls.",
    img: "/assets/generated/glass-tile-fiber-fancy.dim_800x600.jpg",
  },
  {
    name: "Plywood & Laminate",
    price: "₹1,200 / sheet",
    desc: "Structural-grade plywood paired with high-pressure laminates in hundreds of finishes for furniture and cabinetry.",
    img: "/assets/generated/plywood-laminate.dim_600x400.jpg",
  },
  {
    name: "Door Board",
    price: "₹2,200 / piece",
    desc: "Engineered door boards offering excellent dimensional stability and a smooth surface ready for any finish.",
    img: "/assets/generated/door-board.dim_600x400.jpg",
  },
  {
    name: "Wooden Door",
    price: "₹8,500 onwards",
    desc: "Solid and engineered wooden doors crafted for beauty and longevity, available in classic and contemporary styles.",
    img: "/assets/generated/wooden-door.dim_600x400.jpg",
  },
];

function Materials() {
  return (
    <section
      id="materials"
      className="py-24 px-6"
      style={{ background: "oklch(var(--background))" }}
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16 reveal">
          <p className="font-opensans text-xs font-medium tracking-widest text-gold uppercase mb-3">
            Building & Interior Supplies
          </p>
          <h2
            className="font-poppins font-bold text-matte-black"
            style={{ fontSize: "clamp(1.6rem, 3vw, 2.4rem)" }}
          >
            Materials for Sale
          </h2>
          <div
            className="mx-auto mt-4"
            style={{
              width: 48,
              height: 3,
              background: "oklch(var(--gold))",
              borderRadius: 2,
            }}
          />
          <p
            className="font-opensans text-sm mt-5 max-w-xl mx-auto"
            style={{ color: "#666" }}
          >
            We supply premium-quality interior and construction materials.
            Contact us for bulk pricing and availability.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {MATERIALS.map((mat) => (
            <div
              key={mat.name}
              className="reveal bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300 flex flex-col"
              style={{ border: "1px solid rgba(0,0,0,0.07)" }}
            >
              <div className="relative overflow-hidden" style={{ height: 200 }}>
                <img
                  src={mat.img}
                  alt={mat.name}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(to top, rgba(0,0,0,0.25) 0%, transparent 50%)",
                  }}
                />
              </div>
              <div className="p-5 flex flex-col flex-1">
                <div className="flex items-start justify-between gap-2 mb-2">
                  <h3
                    className="font-poppins font-semibold text-matte-black"
                    style={{ fontSize: "1rem" }}
                  >
                    {mat.name}
                  </h3>
                  <span
                    className="font-poppins font-bold whitespace-nowrap shrink-0"
                    style={{
                      color: "oklch(var(--gold))",
                      fontSize: "0.875rem",
                    }}
                  >
                    {mat.price}
                  </span>
                </div>
                <p
                  className="font-opensans text-sm flex-1 mb-4"
                  style={{ color: "#666", lineHeight: 1.6 }}
                >
                  {mat.desc}
                </p>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      document
                        .getElementById("contact")
                        ?.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="flex-1 text-center py-2 px-3 rounded-lg font-poppins font-medium text-sm transition-all duration-200 hover:opacity-90"
                    style={{
                      background: "oklch(var(--gold))",
                      color: "#fff",
                    }}
                  >
                    Enquire Now
                  </button>
                  <a
                    href={`https://wa.me/919819061074?text=${encodeURIComponent(`Hello, I am interested in ${mat.name} (${mat.price}). Please share more details and availability.`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 text-center py-2 px-3 rounded-lg font-poppins font-medium text-sm transition-all duration-200 hover:opacity-90 flex items-center justify-center gap-1"
                    style={{
                      background: "#25D366",
                      color: "#fff",
                    }}
                  >
                    📱 WhatsApp
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ---- Testimonials ----
function Testimonials() {
  return (
    <section
      id="testimonials"
      className="py-24 px-6"
      style={{ background: "oklch(var(--background))" }}
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16 reveal">
          <p className="font-opensans text-xs font-medium tracking-widest text-gold uppercase mb-3">
            Client Reviews
          </p>
          <h2
            className="font-poppins font-bold text-matte-black"
            style={{ fontSize: "clamp(1.75rem, 3vw, 2.4rem)" }}
          >
            What Our Clients Say
          </h2>
          <span className="gold-rule mx-auto" />
          <p
            className="font-opensans mt-4 max-w-xl mx-auto"
            style={{ color: "#555", fontSize: "1rem" }}
          >
            Real experiences from homeowners, fleet operators, and business
            owners who trusted us with their projects.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t, i) => (
            <div
              key={t.name}
              className={`reveal reveal-delay-${(i % 3) + 1} flex flex-col p-7 rounded-sm`}
              style={{
                background: "#fafaf8",
                boxShadow: "0 2px 16px rgba(0,0,0,0.07)",
                borderTop: "3px solid oklch(var(--gold))",
              }}
              data-ocid={`testimonials.item.${i + 1}`}
            >
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[1, 2, 3, 4, 5].map((s) => (
                  <svg
                    key={s}
                    width="16"
                    height="16"
                    viewBox="0 0 20 20"
                    fill="oklch(var(--gold))"
                    aria-hidden="true"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>

              {/* Quote */}
              <p
                className="font-opensans text-sm leading-relaxed flex-1 mb-6"
                style={{ color: "#444" }}
              >
                &ldquo;{t.review}&rdquo;
              </p>

              {/* Client info */}
              <div
                className="flex items-center gap-3 pt-4"
                style={{ borderTop: "1px solid rgba(0,0,0,0.07)" }}
              >
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center font-poppins font-bold text-white text-sm flex-shrink-0"
                  style={{ background: "oklch(var(--gold))" }}
                >
                  {t.name.charAt(0)}
                </div>
                <div>
                  <p className="font-poppins font-semibold text-matte-black text-sm">
                    {t.name}
                  </p>
                  <p
                    className="font-opensans text-xs"
                    style={{ color: "#888" }}
                  >
                    {t.role} · {t.location}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ---- Footer ----
function Footer() {
  const year = new Date().getFullYear();
  const navLinks = [
    "About",
    "Services",
    "Materials",
    "Why Us",
    "Testimonials",
    "Team",
    "Portfolio",
    "Contact",
  ];
  return (
    <footer
      className="py-14 px-6"
      style={{ background: "oklch(var(--matte-black))" }}
    >
      <div className="max-w-6xl mx-auto text-center">
        <p className="font-poppins font-semibold text-white text-lg tracking-wide mb-1">
          Shree Shivkrupa Enterprises
        </p>
        <p
          className="font-opensans text-xs mb-1"
          style={{ color: "rgba(255,255,255,0.45)" }}
        >
          GSTIN: 27AERFS5691A1ZM
        </p>
        <p
          className="font-opensans text-xs mb-2"
          style={{ color: "rgba(255,255,255,0.35)" }}
        >
          House No. 44/B, Shop No. 02, Khalchi Ali Road, Rohinjan Village,
          Taloja 410208
        </p>
        <p
          className="font-playfair italic mb-8"
          style={{ color: "oklch(var(--gold))", fontSize: "1rem" }}
        >
          Total Interior Solutions &amp; Commercial Auto Garage
        </p>
        <div className="flex flex-wrap justify-center gap-6 mb-8">
          {navLinks.map((link) => {
            const sectionId = link === "Why Us" ? "why-us" : link.toLowerCase();
            return (
              <button
                type="button"
                key={link}
                onClick={() =>
                  document
                    .getElementById(sectionId)
                    ?.scrollIntoView({ behavior: "smooth" })
                }
                className="font-opensans text-sm transition-colors hover:text-gold"
                style={{ color: "rgba(255,255,255,0.6)" }}
                data-ocid="nav.link"
              >
                {link}
              </button>
            );
          })}
        </div>
        <div
          className="w-24 h-px mx-auto mb-8"
          style={{ background: "oklch(var(--gold) / 0.3)" }}
        />
        <p
          className="font-opensans text-xs mb-2"
          style={{ color: "rgba(255,255,255,0.4)" }}
        >
          © {year} Shree Shivkrupa Enterprises — All Rights Reserved.
        </p>
        <p
          className="font-opensans text-xs"
          style={{ color: "rgba(255,255,255,0.25)" }}
        >
          Built with ❤️ using{" "}
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-gold transition-colors"
            style={{ color: "rgba(255,255,255,0.35)" }}
          >
            caffeine.ai
          </a>
        </p>
      </div>
    </footer>
  );
}

// ---- App ----
export default function App() {
  useScrollReveal();
  return (
    <div className="min-h-screen">
      <Nav />
      <main>
        <Hero />
        <About />
        <Services />
        <Materials />
        <WhyUs />
        <Testimonials />
        <Team />
        <Portfolio />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
