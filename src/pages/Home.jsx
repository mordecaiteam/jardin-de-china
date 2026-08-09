import { Link } from "react-router-dom";
import { restaurantData } from "../data/restaurantData";
import { menuCategories } from "../data/menuData";
import jardin_de_china_food_2 from '../gallery/jardin_de_china_food_2.jpg';
import jardin_de_china_food_4 from '../gallery/jardin_de_china_food_4.webp';
import jardin_de_china_food_1 from '../gallery/jardin_de_china_food_1.jpg';
import SEO from "../components/SEO";

import {
  ArrowRight,
  Clock,
  MapPin,
  Phone,
  Sparkles,
  UtensilsCrossed,
} from "lucide-react";

const featuredDishes = [
  {
    title: "House Fried Rice",
    description:
      "A comforting house favorite prepared with savory seasonings and wok-fired flavor.",
    image:
      jardin_de_china_food_2,
  },
  {
    title: "Chinese-Latin Favorites",
    description:
      "Familiar Chinese dishes served alongside the Latin flavors our neighborhood loves.",
    image:
      jardin_de_china_food_4,
  },
  {
    title: "Crispy Specialties",
    description:
      "Flavorful crispy dishes prepared for lunch, dinner, and family-style meals.",
    image:
      jardin_de_china_food_1,
  },
];

const menuPreviewCategoryIds = [
  "soups-appetizers",
  "fried-rice",
  "lo-mein",
  "chinese-chicken",
  "chinese-seafood",
  "creole-meats",
];

const menuPreview = menuPreviewCategoryIds
  .map((categoryId) =>
    menuCategories.find((category) => category.id === categoryId)
  )
  .filter(Boolean);


  const restaurantDetails = [
  {
    icon: Clock,
    label: "Hours",
    value: restaurantData.hoursSummary,
  },
  {
    icon: MapPin,
    label: "Location",
    value: restaurantData.address.street,
  },
  {
    icon: Phone,
    label: "Phone",
    value: restaurantData.phone,
  },
];

function Home() {
  return (
    <>
      <SEO
        title="Jardin De China | Chinese & Spanish Restaurant in Corona, Queens"
        description="Visit Jardin De China in Corona, Queens for Chinese and Spanish cuisine, fried rice, seafood, lunch specials, noodles, takeout, and family-style meals."
        path="/"
    />
    <main className="min-h-screen bg-[#FFF8ED] text-[#18302C]"> 
      {/* Hero */}
      <section className="relative isolate min-h-[88vh] overflow-hidden bg-[#18302C]">
        <img
          src="https://images.unsplash.com/photo-1525755662778-989d0524087e?auto=format&fit=crop&w=1800&q=85"
          alt="Chinese and Spanish dishes served family style at Jardin De China"
          className="absolute inset-0 h-full w-full object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-[#102E29]/95 via-[#102E29]/75 to-[#102E29]/20" />

        {/* Decorative background shapes */}
        <div className="absolute -right-24 top-20 h-72 w-72 rounded-full border border-[#E3AE4F]/30" />
        <div className="absolute -right-10 top-36 h-72 w-72 rounded-full border border-[#E3AE4F]/20" />

        <div className="relative z-10 mx-auto flex min-h-[88vh] max-w-7xl items-center px-6 py-24">
          <div className="max-w-3xl">
            <div className="mb-6 inline-flex items-center gap-2 border-l-4 border-[#E3AE4F] bg-black/20 px-4 py-3 text-sm font-bold uppercase tracking-[0.2em] text-[#FFE2A4] backdrop-blur-sm">
              <MapPin className="h-4 w-4" />
              Corona, Queens
            </div>

            <p className="mb-3 text-sm font-bold uppercase tracking-[0.35em] text-[#E3AE4F]">
              Chinese-Latin Cuisine
            </p>

            <h1 className="max-w-3xl text-5xl font-black leading-[0.95] tracking-tight text-white sm:text-6xl md:text-8xl">
              Jardin
              <span className="block text-[#F1C46D]">De China</span>
            </h1>

            <p className="mt-7 max-w-xl text-lg leading-8 text-white/80 md:text-xl">
              {restaurantData.description}
            </p>

            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <Link
                to="/menu"
                className="inline-flex items-center justify-center gap-2 bg-[#C6533D] px-8 py-4 font-bold text-white transition hover:bg-[#A94331]"
              >
                View Our Menu
                <ArrowRight className="h-5 w-5" />
              </Link>

              <a
                href={restaurantData.phoneHref}
                className="inline-flex items-center justify-center gap-2 border border-white/35 bg-white/10 px-8 py-4 font-bold text-white backdrop-blur-sm transition hover:bg-white hover:text-[#18302C]"
              >
                <Phone className="h-5 w-5" />
                Call Now
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Restaurant Details */}
      <section className="bg-[#174C43] text-white">
        <div className="mx-auto grid max-w-7xl divide-y divide-white/10 px-6 md:grid-cols-3 md:divide-x md:divide-y-0">
          {restaurantDetails.map(({ icon: Icon, label, value }) => (
            <div
              key={label}
              className="flex items-center gap-4 px-2 py-7 md:px-8"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#E3AE4F] text-[#18302C]">
                <Icon className="h-5 w-5" />
              </div>

              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/50">
                  {label}
                </p>
                <p className="mt-1 font-bold">{value}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Introduction */}
      <section className="mx-auto grid max-w-7xl items-center gap-14 px-6 py-24 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <p className="mb-4 text-sm font-black uppercase tracking-[0.28em] text-[#C6533D]">
            Welcome to the neighborhood
          </p>

          <h2 className="max-w-xl text-4xl font-black leading-tight md:text-6xl">
            Familiar flavors made for sharing.
          </h2>
        </div>

        <div className="border-l-4 border-[#E3AE4F] pl-7">
          <p className="text-lg leading-9 text-[#49635E]">
            Jardin De China brings Chinese and Latin dishes together in a
            relaxed neighborhood setting. Stop by for a quick meal, gather with
            family, or enjoy satisfying comfort food prepared with bold flavor.
          </p>

          <Link
            to="/about"
            className="mt-7 inline-flex items-center gap-2 font-bold text-[#174C43] transition hover:text-[#C6533D]"
          >
            Discover More About Us
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* Featured Dishes */}
      <section className="bg-[#F2E2C8] py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="mb-3 text-sm font-black uppercase tracking-[0.28em] text-[#C6533D]">
                From the kitchen
              </p>

              <h2 className="max-w-2xl text-4xl font-black md:text-5xl">
                Bold flavors and comforting classics.
              </h2>
            </div>

            <Link
              to="/menu"
              className="group inline-flex items-center gap-2 font-bold text-[#174C43]"
            >
              Explore the full menu
              <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="grid gap-7 md:grid-cols-3">
            {featuredDishes.map((dish, index) => (
              <article
                key={dish.title}
                className={`group overflow-hidden bg-[#FFF8ED] shadow-[0_18px_50px_rgba(24,48,44,0.08)] ${
                  index === 1 ? "md:translate-y-10" : ""
                }`}
              >
                <div className="overflow-hidden">
                  <img
                    src={dish.image}
                    alt={dish.title}
                    className="h-72 w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>

                <div className="border-t-4 border-[#E3AE4F] p-7">
                  <p className="mb-3 text-xs font-black uppercase tracking-[0.2em] text-[#C6533D]">
                    Jardin Favorite
                  </p>

                  <h3 className="text-2xl font-black">{dish.title}</h3>

                  <p className="mt-3 leading-7 text-[#60736F]">
                    {dish.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* About Preview */}
      <section className="overflow-hidden bg-[#174C43] text-white">
        <div className="mx-auto grid max-w-7xl lg:grid-cols-2">
          <div className="relative min-h-[500px]">
            <img
              src="https://images.unsplash.com/photo-1515003197210-e0cd71810b5f?auto=format&fit=crop&w=1200&q=80"
              alt="Chinese dishes prepared for sharing"
              className="absolute inset-0 h-full w-full object-cover"
            />

            <div className="absolute inset-0 bg-[#174C43]/15" />

            <div className="absolute bottom-6 left-6 bg-[#E3AE4F] px-6 py-5 text-[#18302C] shadow-xl">
              <p className="text-3xl font-black">Corona, NY</p>
              <p className="mt-1 text-sm font-bold uppercase tracking-[0.18em]">
                A neighborhood destination
              </p>
            </div>
          </div>

          <div className="flex items-center px-6 py-20 lg:px-16">
            <div>
              <p className="mb-4 text-sm font-black uppercase tracking-[0.28em] text-[#F1C46D]">
                About Jardin De China
              </p>

              <h2 className="text-4xl font-black leading-tight md:text-5xl">
                Chinese tradition with a Latin neighborhood spirit.
              </h2>

              <p className="mt-6 max-w-xl leading-8 text-white/70">
                Our menu reflects the community around us: familiar Chinese
                restaurant favorites, satisfying Latin dishes, generous
                portions, and food meant to be enjoyed together.
              </p>

              <Link
                to="/about"
                className="mt-9 inline-flex items-center gap-2 bg-[#C6533D] px-7 py-4 font-bold text-white transition hover:bg-[#A94331]"
              >
                Learn More
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Menu Preview */}
      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="grid gap-12 lg:grid-cols-[0.75fr_1.25fr]">
          <div>
            <p className="mb-4 text-sm font-black uppercase tracking-[0.28em] text-[#C6533D]">
              Explore the menu
            </p>

            <h2 className="text-4xl font-black leading-tight md:text-5xl">
              Something satisfying for every table.
            </h2>

            <p className="mt-6 leading-8 text-[#60736F]">
              Browse appetizers, soups, fried rice, noodles, Chinese entrées,
              seafood, and Latin-inspired specialties.
            </p>

            <Link
              to="/menu"
              className="mt-8 inline-flex items-center gap-2 bg-[#174C43] px-7 py-4 font-bold text-white transition hover:bg-[#103A33]"
            >
              See Full Menu
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid gap-px overflow-hidden border border-[#DCCCB4] bg-[#DCCCB4] sm:grid-cols-2">
            {menuPreview.map((item) => (
              <Link
                key={item.id}
                to="/menu"
                className="group bg-[#FFF8ED] p-7 transition hover:bg-[#F7E7CF]"
              >
                <div className="flex items-start justify-between gap-5">
                  <div>
                    <UtensilsCrossed className="mb-5 h-6 w-6 text-[#C6533D]" />

                    <h3 className="text-xl font-black">{item.name}</h3>

                    <p className="mt-1 text-sm font-medium text-[#C6533D]">
                      {item.spanishName}
                    </p>

                    <p className="mt-2 text-sm leading-6 text-[#60736F]">
                      {item.description}
                    </p>                    
                  </div>

                  <ArrowRight className="mt-1 h-5 w-5 shrink-0 text-[#174C43] transition group-hover:translate-x-1" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Visit CTA */}
      <section className="px-6 pb-24">
        <div className="relative mx-auto max-w-7xl overflow-hidden bg-[#C6533D] text-white">
          <div className="absolute -right-20 -top-24 h-72 w-72 rounded-full border-[40px] border-white/5" />

          <div className="relative grid items-center gap-10 px-8 py-14 md:grid-cols-[1fr_auto] md:px-14">
            <div>
              <div className="mb-4 flex items-center gap-2 text-[#FFE4A6]">
                <Sparkles className="h-5 w-5" />
                <p className="text-sm font-black uppercase tracking-[0.25em]">
                  Visit Jardin De China
                </p>
              </div>

              <h2 className="max-w-2xl text-4xl font-black md:text-5xl">
                Your next neighborhood meal is waiting.
              </h2>

              <p className="mt-5 max-w-2xl leading-8 text-white/80">
                Find us at {restaurantData.address.fullAddress}
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row md:flex-col">
              <a
                href= {restaurantData.phoneHref}
                className="bg-[#18302C] px-7 py-4 text-center font-bold text-white transition hover:bg-[#10231F]"
              >
                Call {restaurantData.phone}
              </a>

              <a
                href={restaurantData.links.directions}
                target="_blank"
                rel="noopener noreferrer"
                className="border border-white/40 px-7 py-4 text-center font-bold transition hover:bg-white hover:text-[#C6533D]"
              >
                Get Directions
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  </>
  );
}

export default Home;