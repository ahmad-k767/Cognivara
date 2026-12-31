
import Image from "next/image";
import ContactSection from "./components/ContactSection";

const industries = [
  {
    name: "Restaurant",
    description: "Menu questions, customer support, orders and reservations.",
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=900",
    number: "01",
  },
  {
    name: "Barbershop",
    description: "Service information, opening hours and appointment requests.",
    image: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=900",
    number: "02",
  },
  {
    name: "Beauty Salon",
    description: "Beauty services, pricing inquiries and booking assistance.",
    image: "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=900",
    number: "03",
  },
  {
    name: "Healthcare Clinics",
    description: "Clinic information and appointment support.",
    image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=900",
    number: "04",
  },
  {
    name: "E-commerce",
    description: "Product questions, order support and delivery information.",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=900",
    number: "05",
  },
];

const services = [
  {
    number: "01",
    title: "AI Solutions",
    description:
      "Intelligent assistants that help businesses manage customer inquiries and everyday operations.",
    image: "/images/services/ai-assistant.webp",
    alt: "Cognivara AI assistant technology visualization",
  },
  {
    number: "02",
    title: "Web Development",
    description:
      "Modern, responsive websites designed to build trust and create better customer experiences.",
    image: "/images/services/web-development.webp",
    alt: "Responsive website development across devices",
  },
  {
    number: "03",
    title: "Business Automation",
    description:
      "Connected workflows that reduce repetitive tasks and improve business efficiency.",
    image: "/images/services/business-automation.webp",
    alt: "Business automation workflow visualization",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#070a12] text-white">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 border-b border-white/10 bg-[#070a12]/90 backdrop-blur-xl">
        <div className="relative mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <a href="#" className="relative block h-12 w-48 shrink-0">
            <Image
              src="/brand/cognivara-logo.png"
              alt="Cognivara AI & Digital Solutions Studio"
              fill
              priority
              sizes="192px"
              className="object-contain object-left"
            />
          </a>

          <div className="hidden items-center gap-8 text-sm text-gray-300 md:flex">
            <a href="#services" className="transition hover:text-cyan-400">Services</a>
            <a href="#about" className="transition hover:text-cyan-400">About</a>
            <a href="#solutions" className="transition hover:text-cyan-400">Solutions</a>
            <a href="#contact" className="transition hover:text-cyan-400">Contact</a>
          </div>

          <div className="flex items-center gap-3">
            <a
              href="#contact"
              className="rounded-full bg-cyan-400 px-5 py-3 text-sm font-bold text-black transition hover:bg-white"
            >
              Let's Talk
            </a>

            <details className="relative md:hidden">
              <summary className="flex h-11 w-11 cursor-pointer list-none items-center justify-center rounded-lg border border-white/20 text-2xl">
                ☰
              </summary>
              <div className="absolute right-0 top-14 z-50 w-52 rounded-xl border border-white/10 bg-[#101827] p-5 shadow-2xl">
                <div className="flex flex-col gap-5 text-sm text-gray-200">
                  <a href="#services">Services</a>
                  <a href="#about">About</a>
                  <a href="#solutions">Solutions</a>
                  <a href="#contact">Contact</a>
                </div>
              </div>
            </details>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative mx-auto grid min-h-[680px] max-w-7xl items-center gap-12 px-6 py-24 md:grid-cols-2">
        <div className="pointer-events-none absolute left-1/4 top-20 h-72 w-72 rounded-full bg-cyan-500/10 blur-[120px]" />

        <div className="relative z-10">
          <p className="mb-6 text-sm font-semibold uppercase tracking-[0.3em] text-cyan-400">
            AI & Digital Solutions Studio
          </p>

          <h1 className="text-5xl font-bold leading-tight tracking-tight md:text-7xl">
            Intelligent Systems.
            <span className="mt-2 block bg-gradient-to-r from-cyan-300 via-blue-300 to-violet-400 bg-clip-text text-transparent">
              Exceptional Experiences.
            </span>
          </h1>

          <p className="mt-8 max-w-xl text-lg leading-8 text-gray-400">
            We build intelligent digital experiences, AI-powered business
            assistants and automation solutions for a smarter future.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#solutions"
              className="rounded-full bg-cyan-400 px-7 py-4 font-bold text-black transition hover:-translate-y-1 hover:bg-white"
            >
              Explore Solutions →
            </a>
            <a
              href="#contact"
              className="rounded-full border border-white/20 px-7 py-4 font-semibold transition hover:border-cyan-400 hover:text-cyan-400"
            >
              Contact Us
            </a>
          </div>

          <p className="mt-10 text-xs leading-6 tracking-[0.15em] text-gray-500">
            HUMAN-CENTERED DESIGN / INTELLIGENT TECHNOLOGY / MEANINGFUL IMPACT
          </p>
        </div>

        {/* Custom Hero Image */}
        <div className="relative mx-auto h-[360px] w-full max-w-[560px] overflow-hidden rounded-[32px] border border-white/10 bg-[#101827] shadow-[0_0_100px_rgba(34,211,238,0.12)] sm:h-[420px]">
          <Image
            src="/images/hero/cognivara-hero.webp"
            alt="Cognivara futuristic AI intelligence and neural network visual"
            fill
            priority
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-[#070a12]/70 via-transparent to-[#070a12]/10" />

          <div className="absolute right-4 top-5 rounded-xl border border-white/10 bg-[#151b2b]/90 p-4 shadow-xl backdrop-blur-xl sm:right-5 sm:top-8">
            <p className="text-xs text-gray-400">AI Intelligence</p>
            <p className="mt-1 font-semibold text-cyan-300">Smart Solutions</p>
          </div>

          <div className="absolute bottom-5 left-4 rounded-xl border border-white/10 bg-[#151b2b]/90 p-4 shadow-xl backdrop-blur-xl sm:bottom-8 sm:left-5">
            <p className="text-xs text-gray-400">Business Technology</p>
            <p className="mt-1 font-semibold text-violet-300">Connected Systems</p>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="border-t border-white/10 bg-[#0d1220] px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-400">
            What We Do
          </p>
          <h2 className="mt-5 max-w-3xl text-4xl font-bold md:text-5xl">
            Technology that moves business forward.
          </h2>

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {services.map((service) => (
              <article
                key={service.number}
                className="group overflow-hidden rounded-3xl border border-white/10 bg-[#111827] transition duration-300 hover:-translate-y-2 hover:border-cyan-400/50"
              >
                <div className="relative h-56 overflow-hidden bg-[#101827]">
                  <Image
                    src={service.image}
                    alt={service.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#111827]/60 to-transparent" />
                </div>

                <div className="p-8">
                  <p className="text-sm text-cyan-400">{service.number}</p>
                  <h3 className="mt-5 text-2xl font-bold">{service.title}</h3>
                  <p className="mt-4 leading-7 text-gray-400">
                    {service.description}
                  </p>
                  <a
                    href="#contact"
                    className="mt-7 inline-block text-sm font-semibold text-cyan-300 transition hover:text-white"
                  >
                    Discuss a project →
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="mx-auto grid max-w-7xl gap-12 px-6 py-24 md:grid-cols-2">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-400">
            About Cognivara
          </p>
          <h2 className="mt-5 text-4xl font-bold leading-tight md:text-5xl">
            Making intelligent technology useful for everyone.
          </h2>
        </div>
        <div className="flex items-center">
          <p className="text-lg leading-9 text-gray-400">
            Cognivara combines artificial intelligence, modern web technologies
            and business automation to create practical digital solutions.
            Our goal is to make technology simpler, smarter and more accessible
            for businesses around the world.
          </p>
        </div>
      </section>

      {/* AI Suite */}
      <section id="solutions" className="bg-[#0d1220] px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-400">
              Featured Solution
            </p>
            <h2 className="mt-5 text-4xl font-bold md:text-5xl">
              Cognivara AI Suite
            </h2>
            <p className="mt-6 text-lg leading-8 text-gray-400">
              One adaptable AI assistant platform, configured to support
              different industries and their customer service needs.
            </p>
            <span className="mt-5 inline-block rounded-full border border-violet-400/40 px-4 py-2 text-xs font-semibold tracking-widest text-violet-300">
              CONCEPT / IN DEVELOPMENT
            </span>
          </div>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {industries.map((industry) => (
              <article
                key={industry.number}
                className="group overflow-hidden rounded-3xl border border-white/10 bg-[#151b2b] transition duration-300 hover:-translate-y-2 hover:border-cyan-400/50"
              >
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={industry.image}
                    alt={industry.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#080b14] to-transparent" />
                  <span className="absolute bottom-4 left-5 text-sm text-cyan-300">
                    {industry.number}
                  </span>
                </div>
                <div className="p-7">
                  <h3 className="text-2xl font-bold">{industry.name}</h3>
                  <p className="mt-3 leading-7 text-gray-400">
                    {industry.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Automation */}
      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="relative overflow-hidden rounded-[32px] border border-violet-400/20 bg-gradient-to-br from-violet-500/10 to-cyan-400/10 p-10 md:p-16">
          <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-violet-500/10 blur-[90px]" />
          <div className="relative">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-violet-300">
              Workflow Innovation
            </p>
            <h2 className="mt-5 max-w-2xl text-4xl font-bold md:text-5xl">
              Business Automation
            </h2>
            <p className="mt-6 max-w-2xl leading-8 text-gray-400">
              Connect business tools, automate repetitive workflows and create
              smoother operations with intelligent automation.
            </p>
            <span className="mt-6 inline-block rounded-full border border-violet-400/40 px-4 py-2 text-xs tracking-widest text-violet-300">
              CONCEPT / IN DEVELOPMENT
            </span>
          </div>
        </div>
      </section>

      {/* Contact */}
      <div id="contact">
        <ContactSection />
      </div>

      {/* Footer */}
      <footer className="border-t border-white/10 px-6 py-10">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-5 text-sm text-gray-500 md:flex-row">
          <p>© 2026 Cognivara. All rights reserved.</p>
          <p>Intelligent Systems. Exceptional Experiences.</p>
          <a
            href="https://www.instagram.com/craftyhands247/"
            target="_blank"
            rel="noreferrer"
            className="transition hover:text-cyan-400"
          >
            Instagram
          </a>
        </div>
      </footer>
    </main>
  );
}
