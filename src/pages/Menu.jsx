import { useMemo, useState } from "react";
import {
  AlertCircle,
  CalendarDays,
  Phone,
  Search,
  Flame,
  Sparkles,
  UtensilsCrossed,
  X,
} from "lucide-react";
import {
  formatMenuPrice,
  menuCategories,
  menuNotice,
} from "../data/menuData";
import { restaurantData } from "../data/restaurantData";
import { galleryData } from "../data/galleryData";
import SEO from "../components/SEO";

function Menu() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");

  const filteredCategories = useMemo(() => {
    const normalizedSearch = searchTerm.trim().toLowerCase();

    return menuCategories
      .filter(
        (category) =>
          selectedCategory === "all" ||
          category.id === selectedCategory
      )
      .map((category) => {
        const filteredItems = category.items.filter((item) => {
          if (!normalizedSearch) {
            return true;
          }

          const searchableText = [
            item.name,
            item.spanishName,
            item.note,
            item.day,
            item.options
            ?.map((option) => `${option.name} ${option.price}`)
            .join(" "),
            category.name,
            category.spanishName,
            category.description,
          ]
            .filter(Boolean)
            .join(" ")
            .toLowerCase();

          return searchableText.includes(normalizedSearch);
        });

        return {
          ...category,
          items: filteredItems,
        };
      })
      .filter((category) => category.items.length > 0);
  }, [selectedCategory, searchTerm]);

  const visibleItemCount = filteredCategories.reduce(
    (total, category) => total + category.items.length,
    0
  );

  const selectedCategoryName =
    selectedCategory === "all"
      ? "Full Menu"
      : menuCategories.find(
          (category) => category.id === selectedCategory
        )?.name;

  function resetFilters() {
    setSelectedCategory("all");
    setSearchTerm("");
  }

  function handleCategoryChange(categoryId) {
    setSelectedCategory(categoryId);
    setSearchTerm("");

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }

  return (
    <>
    <SEO
      title="Jardin De China Menu | Chinese & Spanish Food in Corona, NY"
      description="Browse the Jardin De China menu with Chinese and Spanish dishes, lunch specials, fried rice, lo mein, seafood, chicken, beef, pork, appetizers, and more."
      path="/menu"
    />
    <main className="bg-[#FFF8ED] text-[#18302C]">
      {/* Hero */}
      <section className="relative isolate min-h-[54vh] overflow-hidden bg-[#18302C]">
        <img
          src={galleryData.find((image) => image.id === 1)?.image}
          alt="Chinese and Spanish food from the Jardin De China menu"
          className="absolute inset-0 h-full w-full object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-[#102E29]/95 via-[#102E29]/78 to-[#102E29]/30" />

        <div className="absolute -right-24 top-8 h-72 w-72 rounded-full border border-[#E3AE4F]/25" />
        <div className="absolute -right-8 top-20 h-72 w-72 rounded-full border border-[#E3AE4F]/15" />

        <div className="relative mx-auto flex min-h-[54vh] max-w-7xl items-center px-6 py-24 text-white">
          <div className="max-w-3xl">

            <h1 className="mt-4 text-5xl font-black leading-tight tracking-tight md:text-7xl">
              Jardin De China Menu
            </h1>

            <p className="mt-5 text-xl font-bold text-[#E3AE4F]">
              Find your next favorite dish.
            </p>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-white/80">
              Browse daily specials, Chinese entrées, Creole dishes, seafood,
              fried rice, noodles, appetizers, desserts, and more.
            </p>
          </div>
        </div>
      </section>

      {/* Menu Notice */}
      <section className="border-b border-[#DCCCB4] bg-[#F2E2C8]">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 px-6 py-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex max-w-3xl items-start gap-3">
            <AlertCircle className="mt-1 h-5 w-5 shrink-0 text-[#C6533D]" />

            <div>
              <p className="font-black">Please confirm current prices</p>

              <p className="mt-1 text-sm leading-6 text-[#60736F]">
                {menuNotice}
              </p>
            </div>
          </div>

          <a
            href={restaurantData.phoneHref}
            className="inline-flex shrink-0 items-center justify-center gap-2 bg-[#C6533D] px-6 py-3 font-bold text-white transition hover:bg-[#A94331]"
          >
            <Phone className="h-4 w-4" />
            Call to Order
          </a>
        </div>
      </section>

      {/* Allergy Notice */}
      <section className="mx-auto max-w-7xl px-6 pt-7">
        <div className="border-l-4 border-[#E3AE4F] bg-white p-5 text-sm leading-7 text-[#60736F] shadow-sm">
          {restaurantData.notices.allergies} Menu descriptions may not list
          every ingredient.
        </div>
      </section>

      {/* Search and Category Filters */}
      <section className="sticky top-[77px] z-30 border-b border-[#DCCCB4] bg-[#FFF8ED]/95 backdrop-blur-md">
        <div className="mx-auto max-w-7xl px-6 py-5">
          <div className="flex flex-col gap-5">
            <div className="relative max-w-xl">
              <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[#60736F]" />

              <input
                type="search"
                placeholder="Search dishes in English or Spanish..."
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
                className="w-full border border-[#DCCCB4] bg-white py-4 pl-12 pr-12 outline-none transition focus:border-[#C6533D] focus:ring-4 focus:ring-[#C6533D]/10"
              />

              {searchTerm && (
                <button
                  type="button"
                  aria-label="Clear menu search"
                  onClick={() => setSearchTerm("")}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-[#60736F] transition hover:text-[#C6533D]"
                >
                  <X className="h-5 w-5" />
                </button>
              )}
            </div>

            <div className="flex gap-3 overflow-x-auto pb-2">
              <button
                type="button"
                onClick={() => handleCategoryChange("all")}
                className={`shrink-0 px-5 py-3 text-sm font-bold transition ${
                  selectedCategory === "all"
                    ? "bg-[#C6533D] text-white"
                    : "border border-[#18302C]/15 bg-white text-[#18302C] hover:border-[#C6533D] hover:text-[#C6533D]"
                }`}
              >
                All
              </button>

              {menuCategories.map((category) => {
                const isActive = selectedCategory === category.id;

                return (
                  <button
                    key={category.id}
                    type="button"
                    onClick={() =>
                      handleCategoryChange(category.id)
                    }
                    className={`shrink-0 px-5 py-3 text-sm font-bold transition ${
                      isActive
                        ? "bg-[#C6533D] text-white"
                        : "border border-[#18302C]/15 bg-white text-[#18302C] hover:border-[#C6533D] hover:text-[#C6533D]"
                    }`}
                  >
                    {category.name}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Menu Content */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="mb-12 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.26em] text-[#C6533D]">
              {selectedCategoryName}
            </p>

            <h2 className="mt-3 text-4xl font-black">
              {visibleItemCount}{" "}
              {visibleItemCount === 1 ? "item" : "items"}
            </h2>
          </div>

          <p className="max-w-lg text-sm leading-6 text-[#60736F]">
            Item names are shown in English and Spanish when available. Listed
            prices should be confirmed directly with the restaurant.
          </p>
        </div>

        {filteredCategories.length > 0 ? (
          <div className="space-y-20">
            {filteredCategories.map((category) => (
              <MenuCategory
                key={category.id}
                category={category}
              />
            ))}
          </div>
        ) : (
          <div className="border border-[#DCCCB4] bg-white px-6 py-16 text-center shadow-sm">
            <Search className="mx-auto h-10 w-10 text-[#DCCCB4]" />

            <h3 className="mt-5 text-2xl font-black">
              No menu items found
            </h3>

            <p className="mt-3 text-[#60736F]">
              Try another category or search term.
            </p>

            <button
              type="button"
              onClick={resetFilters}
              className="mt-7 bg-[#C6533D] px-6 py-3 font-bold text-white transition hover:bg-[#A94331]"
            >
              Reset Filters
            </button>
          </div>
        )}
      </section>

      {/* CTA */}
      <section className="px-6 pb-24">
        <div className="relative mx-auto max-w-7xl overflow-hidden bg-[#174C43] px-8 py-16 text-center text-white md:px-14">
          <div className="absolute -right-20 -top-24 h-72 w-72 rounded-full border-[40px] border-white/5" />

          <div className="relative">
            <p className="text-sm font-black uppercase tracking-[0.28em] text-[#E3AE4F]">
              Ready to Order?
            </p>

            <h2 className="mx-auto mt-4 max-w-3xl text-4xl font-black leading-tight md:text-5xl">
              Call {restaurantData.name} to confirm your order.
            </h2>

            <p className="mx-auto mt-5 max-w-2xl leading-8 text-white/70">
              Ask about current prices, availability, takeout, large orders,
              and estimated preparation times.
            </p>

            <a
              href={restaurantData.phoneHref}
              className="mt-8 inline-flex items-center justify-center gap-2 bg-[#C6533D] px-8 py-4 font-bold transition hover:bg-[#A94331]"
            >
              <Phone className="h-4 w-4" />
              {restaurantData.phone}
            </a>
          </div>
        </div>
      </section>
    </main>
  </>
  );
}

function MenuCategory({ category }) {
  return (
    <section id={category.id} className="scroll-mt-52">
      <div className="mb-8 border-l-4 border-[#E3AE4F] pl-6">
        <p className="text-sm font-black uppercase tracking-[0.24em] text-[#C6533D]">
          Menu Category
        </p>

        <h2 className="mt-3 text-3xl font-black md:text-4xl">
          {category.name}
        </h2>

        {category.spanishName && (
          <p className="mt-2 text-lg font-bold text-[#174C43]">
            {category.spanishName}
          </p>
        )}

        {category.description && (
          <p className="mt-4 max-w-3xl leading-7 text-[#60736F]">
            {category.description}
          </p>
        )}
      </div>

      <div className="grid gap-px overflow-hidden border border-[#DCCCB4] bg-[#DCCCB4] lg:grid-cols-2">
        {category.items.map((item) => (
          <MenuItemCard key={item.id} item={item} />
        ))}
      </div>
    </section>
  );
}

function MenuItemCard({ item }) {
  return (
    <article className="group flex h-full flex-col bg-white p-6 transition hover:bg-[#F9EAD3] sm:p-7">
      <div className="flex items-start justify-between gap-5">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-xl font-black sm:text-2xl">
              {item.name}
            </h3>

            {item.featured && (
              <span className="inline-flex items-center gap-1 bg-[#E3AE4F]/25 px-2.5 py-1 text-xs font-black uppercase tracking-wide text-[#8A6117]">
                <Sparkles className="h-3 w-3" />
                Featured
              </span>
            )}

            {item.spicy && (
              <span className="inline-flex items-center gap-1 bg-[#C6533D]/10 px-2.5 py-1 text-xs font-black uppercase tracking-wide text-[#C6533D]">
                <Flame className="h-3 w-3" />
                Hot & Spicy
              </span>
            )}
          </div>

          {item.spanishName && (
            <p className="mt-2 font-bold text-[#C6533D]">
              {item.spanishName}
            </p>
          )}

          {item.options?.length > 0 && (
            <div className="mt-5 overflow-hidden border border-[#DCCCB4]">
              {item.options.map((option) => (
                <div
                  key={option.name}
                  className="flex items-center justify-between gap-4 border-b border-[#DCCCB4] px-4 py-3 last:border-b-0"
                >
                  <span className="font-bold text-[#60736F]">
                    {option.name}
                  </span>

                  <span className="font-black text-[#174C43]">
                    ${option.price}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {!item.options?.length && (
          <p className="shrink-0 text-lg font-black text-[#174C43] sm:text-xl">
            {formatMenuPrice(item)}
          </p>
        )}
      </div>

      <div className="mt-auto pt-5">
        {item.day && (
          <div className="flex items-center gap-2 text-sm font-bold text-[#174C43]">
            <CalendarDays className="h-4 w-4 text-[#C6533D]" />
            Available {item.day}
          </div>
        )}

        {item.note && (
          <p className="mt-3 border-l-2 border-[#E3AE4F] pl-3 text-sm leading-6 text-[#60736F]">
            {item.note}
          </p>
        )}
      </div>
    </article>
  );
}

export default Menu;