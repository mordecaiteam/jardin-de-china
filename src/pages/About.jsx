import { Link } from "react-router-dom";
import { restaurantData } from "../data/restaurantData";
import { galleryData } from "../data/galleryData";
import SEO from "../components/SEO";
import {
  ArrowRight,
  ChefHat,
  Heart,
  Sparkles,
  Users,
  Utensils,
} from "lucide-react";

const values = [
  {
    icon: ChefHat,
    title: "Prepared to Order",
    description:
      "Comforting Chinese and Latin dishes prepared for lunch, dinner, takeout, and family meals.",
  },
  {
    icon: Heart,
    title: "Neighborhood Hospitality",
    description:
      "A relaxed local restaurant welcoming families, friends, and the Corona community.",
  },
  {
    icon: Users,
    title: "Made for Sharing",
    description:
      "Generous dishes and familiar favorites that are easy to enjoy around the table.",
  },
  {
    icon: Utensils,
    title: "Something for Everyone",
    description:
      "Choose from appetizers, soups, fried rice, noodles, seafood, meat entrées, and Latin specialties.",
  },
];

const specialties = [
  {
    title: "Fried Rice & Noodles",
    description:
      "Savory wok-fired rice and satisfying noodle dishes prepared with bold flavor.",
    image:
      galleryData.find((image) => image.id === 10)?.image,
  },
  {
    title: "Latin Specialties",
    description:
      "Comforting neighborhood favorites inspired by the Latin community of Corona.",
    image:
      galleryData.find((image) => image.id === 13)?.image,
  },
  {
    title: "Chinese Favorites",
    description:
      "Familiar chicken, beef, pork, and seafood entrées made for lunch or dinner.",
    image:
      galleryData.find((image) => image.id === 11)?.image,
  },
];

function About() {
  return (
    <>
    <SEO
      title="About Jardin De China | Chinese & Spanish Restaurant in Corona, Queens"
      description="Learn about Jardin De China, a neighborhood restaurant in Corona, Queens serving Chinese classics, Spanish dishes, seafood, fried rice, noodles, and family meals."
      path="/about"
    />
    <main className="bg-[#FFF8ED] text-[#18302C]">
      {/* Hero */}
      <section className="relative isolate min-h-[64vh] overflow-hidden bg-[#18302C]">
        <img
          src={galleryData.find((image) => image.id === 7)?.image}
          alt="Chinese dishes served together"
          className="absolute inset-0 h-full w-full object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-[#102E29]/95 via-[#102E29]/75 to-[#102E29]/30" />

        <div className="absolute -right-20 top-10 h-72 w-72 rounded-full border border-[#E3AE4F]/25" />
        <div className="absolute -right-5 top-24 h-72 w-72 rounded-full border border-[#E3AE4F]/15" />

        <div className="relative mx-auto flex min-h-[64vh] max-w-7xl items-center px-6 py-24 text-white">
          <div className="max-w-3xl">
            <h1 className="text-5xl font-black leading-tight tracking-tight md:text-7xl">
              About Jardin De China
            </h1>

            <p className="mt-5 text-2xl font-bold leading-tight text-[#E3AE4F] md:text-3xl">
             Chinese tradition with a Latin neighborhood spirit.
            </p>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-white/80">
              A relaxed destination for comforting Chinese and Latin dishes in
              the heart of {restaurantData.neighborhood}.
            </p>
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="mx-auto grid max-w-7xl items-center gap-16 px-6 py-24 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="relative">
          <img
            src={galleryData.find((image) => image.id === 12)?.image}
            alt="Chinese food prepared for sharing"
            className="h-[540px] w-full object-cover shadow-[0_24px_70px_rgba(24,48,44,0.16)]"
          />

          <div className="absolute -bottom-7 -right-3 hidden max-w-xs bg-[#C6533D] p-7 text-white shadow-xl sm:block lg:-right-8">
            <Sparkles className="h-7 w-7 text-[#FFE0A0]" />

            <p className="mt-4 text-xl font-black">
              Familiar food, generous portions, and a welcoming atmosphere.
            </p>
          </div>
        </div>

        <div>
          <p className="text-sm font-black uppercase tracking-[0.28em] text-[#C6533D]">
            Our Restaurant
          </p>

          <h2 className="mt-4 text-4xl font-black leading-tight md:text-5xl">
            Comforting food made for the Corona community.
          </h2>

          <div className="mt-7 border-l-4 border-[#E3AE4F] pl-6">
            <p className="leading-8 text-[#60736F]">
              {restaurantData.name} brings Chinese restaurant classics and Latin
              comfort food together in one welcoming neighborhood destination.
              The menu offers a wide selection of dishes for quick lunches,
              family dinners, takeout, and shared meals.
            </p>
          </div>

          <p className="mt-6 leading-8 text-[#60736F]">
            Guests can explore appetizers, soups, fried rice, noodles, chicken,
            beef, pork, seafood, and Latin-inspired specialties. Whether you are
            stopping in for a casual meal or ordering for the whole family, the
            experience is designed to feel relaxed, satisfying, and familiar.
          </p>

          <div className="mt-9 flex flex-col gap-4 sm:flex-row">
            <Link
              to="/menu"
              className="inline-flex items-center justify-center gap-2 bg-[#C6533D] px-7 py-4 font-bold text-white transition hover:bg-[#A94331]"
            >
              View the Menu
              <ArrowRight className="h-4 w-4" />
            </Link>

            <a
              href={restaurantData.phoneHref}
              className="inline-flex items-center justify-center border border-[#18302C]/20 px-7 py-4 font-bold transition hover:border-[#174C43] hover:bg-[#174C43] hover:text-white"
            >
              Call {restaurantData.phone}
            </a>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-[#F2E2C8] px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-black uppercase tracking-[0.28em] text-[#C6533D]">
              Why Visit Us
            </p>

            <h2 className="mt-4 text-4xl font-black leading-tight md:text-5xl">
              A comfortable place for everyday meals and shared moments.
            </h2>
          </div>

          <div className="mt-14 grid gap-px overflow-hidden border border-[#DCCCB4] bg-[#DCCCB4] sm:grid-cols-2 lg:grid-cols-4">
            {values.map(({ icon: Icon, title, description }) => (
              <article
                key={title}
                className="group bg-[#FFF8ED] p-8 transition hover:bg-[#F9EAD3]"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#174C43] text-[#E3AE4F] transition group-hover:bg-[#C6533D] group-hover:text-white">
                  <Icon className="h-6 w-6" />
                </div>

                <h3 className="mt-6 text-xl font-black">{title}</h3>

                <p className="mt-3 leading-7 text-[#60736F]">
                  {description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Specialties */}
      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.28em] text-[#C6533D]">
              From the Menu
            </p>

            <h2 className="mt-4 max-w-2xl text-4xl font-black leading-tight md:text-5xl">
              Familiar favorites for every appetite.
            </h2>
          </div>

          <Link
            to="/menu"
            className="group inline-flex items-center gap-2 font-bold text-[#174C43] transition hover:text-[#C6533D]"
          >
            Explore the full menu
            <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="mt-12 grid gap-7 md:grid-cols-3">
          {specialties.map((item, index) => (
            <article
              key={item.title}
              className={`group overflow-hidden bg-white shadow-[0_18px_50px_rgba(24,48,44,0.08)] ${
                index === 1 ? "md:translate-y-8" : ""
              }`}
            >
              <div className="overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-72 w-full object-cover transition duration-500 group-hover:scale-105"
                />
              </div>

              <div className="border-t-4 border-[#E3AE4F] p-7">
                <h3 className="text-2xl font-black">{item.title}</h3>

                <p className="mt-3 leading-7 text-[#60736F]">
                  {item.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Community Section */}
      <section className="bg-[#174C43] text-white">
        <div className="mx-auto grid max-w-7xl items-center lg:grid-cols-2">
          <div className="px-6 py-20 lg:px-16">
            <p className="text-sm font-black uppercase tracking-[0.28em] text-[#E3AE4F]">
              In the Heart of Corona
            </p>

            <h2 className="mt-4 text-4xl font-black leading-tight md:text-5xl">
              A neighborhood restaurant built around food and community.
            </h2>

            <p className="mt-6 max-w-xl leading-8 text-white/70">
              Located on {restaurantData.address.street}, {restaurantData.name} offers a casual
              place for friends, families, and neighbors to gather around
              comforting food.
            </p>

            <Link
              to="/contactus"
              className="mt-9 inline-flex items-center gap-2 bg-[#C6533D] px-7 py-4 font-bold transition hover:bg-[#A94331]"
            >
              Plan Your Visit
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <img
            src={galleryData.find((image) => image.id === 8)?.image}
            alt="Dining area at Jardin De China in Corona, Queens"
            className="h-[500px] w-full object-cover"
          />
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 py-24">
        <div className="relative mx-auto max-w-7xl overflow-hidden bg-[#C6533D] px-8 py-16 text-center text-white md:px-16">
          <div className="absolute -right-20 -top-24 h-72 w-72 rounded-full border-[40px] border-white/5" />
          <div className="absolute -bottom-32 -left-20 h-72 w-72 rounded-full border-[40px] border-white/5" />

          <div className="relative">
            <p className="text-sm font-black uppercase tracking-[0.28em] text-[#FFE0A0]">
              Visit {restaurantData.name}
            </p>

            <h2 className="mx-auto mt-4 max-w-3xl text-4xl font-black leading-tight md:text-5xl">
              Ready for your next neighborhood meal?
            </h2>

            <p className="mx-auto mt-5 max-w-2xl leading-8 text-white/80">
              Browse the menu, call ahead, or visit us at {" "}
              {restaurantData.address.fullAddress}.
            </p>

            <div className="mt-9 flex flex-col justify-center gap-4 sm:flex-row">
              <Link
                to="/menu"
                className="bg-[#18302C] px-8 py-4 font-bold transition hover:bg-[#10231F]"
              >
                Browse Menu
              </Link>

              <Link
                to="/contactus"
                className="border border-white/40 px-8 py-4 font-bold transition hover:bg-white hover:text-[#C6533D]"
              >
                Plan Your Visit
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
    </>
  );
}

export default About;