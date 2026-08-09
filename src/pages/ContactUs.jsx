import {
  ArrowUpRight,
  Clock,
  MapPin,
  Phone,
  ShoppingBag,
  UtensilsCrossed,
} from "lucide-react";
import { restaurantData } from "../data/restaurantData";
import SEO from "../components/SEO";

const hours = restaurantData.hours;
const directionsUrl = restaurantData.links.directions;

const faqs = [
  {
    question: "Do you offer takeout?",
    answer:
      `Please call ${restaurantData.name} to ask about current takeout options and place your order.`,
  },
  {
    question: "What forms of payment are accepted?",
    answer:
      restaurantData.notices.payment,
  },
  {
    question: "Can I place a large or family order?",
    answer:
      "Call ahead to discuss large orders, current menu availability, preparation time, and any special requests.",
  },
];

function ContactUs() {
  return (
    <>
    <SEO
      title="Jardin De China Hours, Phone & Location | Corona, Queens"
      description="Find Jardin De China hours, phone number, address, directions, takeout information, and restaurant details for our Corona, Queens location."
      path="/contactus"
    />

    <main className="bg-[#FFF8ED] text-[#18302C]">
      {/* Hero */}
      <section className="relative isolate min-h-[54vh] overflow-hidden bg-[#18302C]">
        <img
          src="https://images.unsplash.com/photo-1525755662778-989d0524087e?auto=format&fit=crop&w=1800&q=85"
          alt="Chinese dishes arranged on a restaurant table"
          className="absolute inset-0 h-full w-full object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-[#102E29]/95 via-[#102E29]/78 to-[#102E29]/30" />

        {/* Decorative rings */}
        <div className="absolute -right-24 top-10 h-72 w-72 rounded-full border border-[#E3AE4F]/25" />
        <div className="absolute -right-6 top-24 h-72 w-72 rounded-full border border-[#E3AE4F]/15" />

        <div className="relative mx-auto flex min-h-[54vh] max-w-7xl items-center px-6 py-24 text-white">
          <div className="max-w-3xl">

            <h1 className="mt-4 text-5xl font-black leading-tight tracking-tight md:text-7xl">
              Jardin De China Hours & Location
            </h1>

            <p className="mt-5 text-xl font-bold text-[#E3AE4F]">
              We would love to serve you.
            </p>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-white/80">
              Find our location, phone number, restaurant information, and
              directions below.
            </p>
          </div>
        </div>
      </section>

      {/* Information Cards */}
      <section className="relative z-10 mx-auto -mt-12 max-w-7xl px-6">
        <div className="grid gap-px overflow-hidden border border-[#DCCCB4] bg-[#DCCCB4] shadow-[0_22px_60px_rgba(24,48,44,0.13)] md:grid-cols-3">
          <InfoCard
            icon={MapPin}
            eyebrow="Location"
            title={restaurantData.address.street}
            description={`${restaurantData.address.city}, ${restaurantData.address.state} ${restaurantData.address.zipCode}`}
            href={directionsUrl}
            linkText="Get directions"
          />

          <InfoCard
            icon={Phone}
            eyebrow="Call Us"
            title={restaurantData.phone}
            description="Call for takeout, restaurant questions, or large orders."
            href={restaurantData.phoneHref}
            linkText="Call restaurant"
          />

          <InfoCard
            icon={Clock}
            eyebrow="Opening Hours"
            title={restaurantData.hoursSummary}
            description="View our current daily restaurant hours."
            href="#hours"
            linkText="View details"
          />
        </div>
      </section>

      {/* Visit Details */}
      <section className="mx-auto grid max-w-7xl gap-14 px-6 py-24 lg:grid-cols-[0.85fr_1.15fr]">
        <div id="hours">
          <p className="text-sm font-black uppercase tracking-[0.28em] text-[#C6533D]">
            Plan Your Visit
          </p>

          <h2 className="mt-4 text-4xl font-black leading-tight md:text-5xl">
            Hours and restaurant details.
          </h2>

          <p className="mt-5 leading-8 text-[#60736F]">
            Restaurant hours can change. Please call ahead before visiting,
            especially on holidays.
          </p>

          <div className="mt-9 overflow-hidden border border-[#DCCCB4] bg-white">
          {hours.map((item, index) => (
          <div
            key={item.day}
            className={`flex items-center justify-between gap-5 px-6 py-4 ${
              index !== hours.length - 1
                ? "border-b border-[#DCCCB4]"
                : ""
            }`}
          >
            <span className="font-bold">{item.day}</span>

            <span
              className={`text-right font-medium ${
                item.isClosed ? "text-[#C6533D]" : "text-[#60736F]"
              }`}
            >
              {item.time}
            </span>
          </div>
        ))}
          </div>

          
        </div>

        {/* Map */}
        <div className="bg-[#174C43] p-3 shadow-[0_22px_60px_rgba(24,48,44,0.16)]">
          <iframe
            title={`Map showing ${restaurantData.name} in ${restaurantData.address.city}, New York`}
            src={restaurantData.map.embedUrl}
            className="min-h-[600px] w-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </section>

      {/* Ordering CTA */}
      <section className="bg-[#F2E2C8] px-6 py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
          <div>
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#174C43] text-[#E3AE4F]">
              <ShoppingBag className="h-6 w-6" />
            </div>

            <p className="mt-6 text-sm font-black uppercase tracking-[0.28em] text-[#C6533D]">
              Takeout & Large Orders
            </p>

            <h2 className="mt-4 text-4xl font-black leading-tight md:text-5xl">
              Call ahead and let the restaurant help plan your order.
            </h2>

            <p className="mt-6 max-w-xl leading-8 text-[#60736F]">
              Contact {restaurantData.name} for takeout, large family orders, current
              menu availability, food allergy questions, or estimated
              preparation times.
            </p>
          </div>

          <div className="relative overflow-hidden bg-[#174C43] p-8 text-white md:p-12">
            <div className="absolute -right-16 -top-20 h-56 w-56 rounded-full border-[28px] border-white/5" />

            <div className="relative">
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#E3AE4F]">
                Restaurant Phone
              </p>

              <a
                href={restaurantData.phoneHref}
                className="mt-3 block text-3xl font-black transition hover:text-[#E3AE4F] sm:text-4xl"
              >
                {restaurantData.phone}
              </a>

              <p className="mt-5 max-w-md leading-7 text-white/65">
                Call the restaurant directly for the fastest assistance with
                orders and questions.
              </p>

              <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                <a
                  href={restaurantData.phoneHref}
                  className="inline-flex items-center justify-center gap-2 bg-[#C6533D] px-7 py-4 font-bold transition hover:bg-[#A94331]"
                >
                  <Phone className="h-4 w-4" />
                  Call Now
                </a>

                <a
                  href={restaurantData.links.directions}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 border border-white/30 px-7 py-4 font-bold transition hover:bg-white hover:text-[#174C43]"
                >
                  Open Directions
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-5xl px-6 py-24">
        <div className="text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#174C43] text-[#E3AE4F]">
            <UtensilsCrossed className="h-6 w-6" />
          </div>

          <p className="mt-6 text-sm font-black uppercase tracking-[0.28em] text-[#C6533D]">
            Helpful Information
          </p>

          <h2 className="mt-4 text-4xl font-black md:text-5xl">
            Before you visit.
          </h2>
        </div>

        <div className="mt-12 divide-y divide-[#DCCCB4] border-y border-[#DCCCB4]">
          {faqs.map((item) => (
            <details key={item.question} className="group py-2">
              <summary className="cursor-pointer list-none px-2 py-5 font-black">
                <div className="flex items-center justify-between gap-5">
                  <span>{item.question}</span>

                  <span className="text-2xl font-light text-[#C6533D] transition group-open:rotate-45">
                    +
                  </span>
                </div>
              </summary>

              <p className="max-w-3xl px-2 pb-6 leading-7 text-[#60736F]">
                {item.answer}
              </p>
            </details>
          ))}
        </div>
      </section>
    </main>
  </>
  );
}

function InfoCard({
  icon: Icon,
  eyebrow,
  title,
  description,
  href,
  linkText,
}) {
  return (
    <article className="flex flex-col bg-[#FFF8ED] p-8 transition hover:bg-[#F9EAD3]">
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#174C43] text-[#E3AE4F]">
        <Icon className="h-5 w-5" />
      </div>

      <p className="mt-6 text-xs font-black uppercase tracking-[0.22em] text-[#C6533D]">
        {eyebrow}
      </p>

      <h2 className="mt-2 text-xl font-black">{title}</h2>

      <p className="mt-3 flex-1 leading-7 text-[#60736F]">{description}</p>

      <a
        href={href}
        className="group mt-6 inline-flex items-center gap-2 font-bold text-[#174C43] transition hover:text-[#C6533D]"
      >
        {linkText}

        <ArrowUpRight className="h-4 w-4 transition group-hover:-translate-y-1 group-hover:translate-x-1" />
      </a>
    </article>
  );
}

export default ContactUs;