import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, Camera, X } from "lucide-react";
import { Link } from "react-router-dom";
import {
  galleryCategories,
  galleryData,
} from "../data/galleryData";
import { restaurantData } from "../data/restaurantData";
import SEO from "../components/SEO";

function Gallery() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedImageIndex, setSelectedImageIndex] = useState(null);

  const filteredImages =
    selectedCategory === "all"
      ? galleryData
      : galleryData.filter(
          (image) => image.category === selectedCategory
        );

  const selectedImage =
    selectedImageIndex !== null
      ? filteredImages[selectedImageIndex]
      : null;

  useEffect(() => {
    if (!selectedImage) {
      return undefined;
    }

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        setSelectedImageIndex(null);
      }

      if (event.key === "ArrowRight") {
        setSelectedImageIndex((currentIndex) => {
          if (currentIndex === null || filteredImages.length === 0) {
            return null;
          }

          return (currentIndex + 1) % filteredImages.length;
        });
      }

      if (event.key === "ArrowLeft") {
        setSelectedImageIndex((currentIndex) => {
          if (currentIndex === null || filteredImages.length === 0) {
            return null;
          }

          return (
            (currentIndex - 1 + filteredImages.length) %
            filteredImages.length
          );
        });
      }
    }

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedImage, filteredImages.length]);

  function showNextImage() {
    setSelectedImageIndex((currentIndex) => {
      if (currentIndex === null || filteredImages.length === 0) {
        return null;
      }

      return (currentIndex + 1) % filteredImages.length;
    });
  }

  function showPreviousImage() {
    setSelectedImageIndex((currentIndex) => {
      if (currentIndex === null || filteredImages.length === 0) {
        return null;
      }

      return (
        (currentIndex - 1 + filteredImages.length) %
        filteredImages.length
      );
    });
  }

  function changeCategory(categoryId) {
    setSelectedCategory(categoryId);
    setSelectedImageIndex(null);
  }

  function getImageSizeClass(index) {
    const pattern = [
      "sm:col-span-2",
      "",
      "",
      "sm:row-span-2",
      "",
      "sm:col-span-2",
      "",
      "sm:row-span-2",
    ];

    return pattern[index % pattern.length];
  }

  function getCategoryName(categoryId) {
    const category = galleryCategories.find(
      (item) => item.id === categoryId
    );

    return category?.name || categoryId;
  }

  return (
    <>
    <SEO
      title="Jardin De China Photos | Food & Restaurant Gallery in Corona, Queens"
      description="View photos of Jardin De China, its Chinese and Spanish dishes, restaurant dining room, and neighborhood location in Corona, Queens."
      path="/gallery"
    />
    <main className="bg-[#FFF8ED] text-[#18302C]">
      {/* Hero */}
      <section className="relative isolate min-h-[55vh] overflow-hidden bg-[#18302C]">
        <img
          src="https://images.unsplash.com/photo-1515003197210-e0cd71810b5f?auto=format&fit=crop&w=1800&q=85"
          alt="Chinese and Latin dishes prepared for sharing"
          className="absolute inset-0 h-full w-full object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-[#102E29]/95 via-[#102E29]/75 to-[#102E29]/30" />

        <div className="absolute -right-24 top-8 h-72 w-72 rounded-full border border-[#E3AE4F]/25" />
        <div className="absolute -right-8 top-20 h-72 w-72 rounded-full border border-[#E3AE4F]/15" />

        <div className="relative mx-auto flex min-h-[55vh] max-w-7xl items-center px-6 py-24 text-white">
          <div className="max-w-3xl">
            <h1 className="mt-4 text-5xl font-black leading-tight tracking-tight md:text-7xl">
              Jardin De China Food & Restaurant Gallery
            </h1>

            <p className="mt-5 text-xl font-bold text-[#E3AE4F]">
              A closer look at our food and neighborhood table.
            </p>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-white/80">
              Explore Chinese favorites, Latin comfort food, shared meals, and
              scenes inspired by the restaurant experience.
            </p>
          </div>
        </div>
      </section>

      {/* Intro and Filters */}
      <section className="mx-auto max-w-7xl px-6 pb-10 pt-20">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#174C43] text-[#E3AE4F]">
              <Camera className="h-6 w-6" />
            </div>

            <p className="mt-6 text-sm font-black uppercase tracking-[0.28em] text-[#C6533D]">
              Food, Restaurant & Community
            </p>

            <h2 className="mt-4 max-w-2xl text-4xl font-black leading-tight md:text-5xl">
              Food made for sharing deserves to be seen.
            </h2>
          </div>

          <div className="flex max-w-full gap-3 overflow-x-auto pb-2">
            {galleryCategories.map((category) => {
              const isActive = selectedCategory === category.id;

              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => changeCategory(category.id)}
                  className={`shrink-0 px-5 py-3 text-sm font-bold transition ${
                    isActive
                      ? "bg-[#C6533D] text-white"
                      : "border border-[#18302C]/15 bg-transparent text-[#18302C] hover:border-[#C6533D] hover:text-[#C6533D]"
                  }`}
                >
                  {category.name}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="mx-auto max-w-7xl px-6 pb-24">
        {filteredImages.length > 0 ? (
          <div className="grid auto-rows-[260px] gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredImages.map((image, index) => (
              <button
                key={image.id}
                type="button"
                onClick={() => setSelectedImageIndex(index)}
                className={`group relative overflow-hidden text-left shadow-[0_18px_50px_rgba(24,48,44,0.1)] ${getImageSizeClass(
                  index
                )}`}
              >
                <img
                  src={image.image}
                  alt={image.alt || image.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#102E29]/95 via-[#102E29]/10 to-transparent opacity-85 transition group-hover:opacity-100" />

                {image.featured && (
                  <div className="absolute left-5 top-5 bg-[#E3AE4F] px-3 py-2 text-xs font-black uppercase tracking-[0.18em] text-[#18302C]">
                    Featured
                  </div>
                )}

                <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                  <p className="text-xs font-black uppercase tracking-[0.2em] text-[#E3AE4F]">
                    {getCategoryName(image.category)}
                  </p>

                  <h3 className="mt-2 text-xl font-black">
                    {image.title}
                  </h3>

                  {image.description && (
                    <p className="mt-2 line-clamp-2 text-sm leading-6 text-white/70">
                      {image.description}
                    </p>
                  )}
                </div>
              </button>
            ))}
          </div>
        ) : (
          <div className="border border-[#DCCCB4] bg-[#F2E2C8] px-6 py-16 text-center">
            <p className="text-lg font-bold">
              No images are available in this category yet.
            </p>
          </div>
        )}
      </section>

      {/* CTA */}
      <section className="bg-[#F2E2C8] px-6 py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-2">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.28em] text-[#C6533D]">
              Visit {restaurantData.name}
            </p>

            <h2 className="mt-4 text-4xl font-black leading-tight md:text-5xl">
              Experience the menu in person.
            </h2>

            <p className="mt-6 max-w-xl leading-8 text-[#60736F]">
              Browse the full menu or plan a visit to our location at{" "}
              {restaurantData.address.fullAddress}.
            </p>
          </div>

          <div className="flex flex-col gap-4 sm:flex-row lg:justify-end">
            <Link
              to="/menu"
              className="bg-[#C6533D] px-8 py-4 text-center font-bold text-white transition hover:bg-[#A94331]"
            >
              View Menu
            </Link>

            <Link
              to="/contactus"
              className="border border-[#18302C]/20 px-8 py-4 text-center font-bold transition hover:border-[#174C43] hover:bg-[#174C43] hover:text-white"
            >
              Plan Your Visit
            </Link>
          </div>
        </div>
      </section>

      {/* Image Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#081815]/95 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={`Viewing ${selectedImage.title}`}
          onClick={() => setSelectedImageIndex(null)}
        >
          <button
            type="button"
            aria-label="Close image"
            onClick={() => setSelectedImageIndex(null)}
            className="absolute right-5 top-5 flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-[#C6533D]"
          >
            <X className="h-6 w-6" />
          </button>

          {filteredImages.length > 1 && (
            <>
              <button
                type="button"
                aria-label="View previous image"
                onClick={(event) => {
                  event.stopPropagation();
                  showPreviousImage();
                }}
                className="absolute left-4 flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-[#C6533D] md:left-8"
              >
                <ArrowLeft className="h-6 w-6" />
              </button>

              <button
                type="button"
                aria-label="View next image"
                onClick={(event) => {
                  event.stopPropagation();
                  showNextImage();
                }}
                className="absolute right-4 flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-[#C6533D] md:right-8"
              >
                <ArrowRight className="h-6 w-6" />
              </button>
            </>
          )}

          <div
            className="max-w-5xl"
            onClick={(event) => event.stopPropagation()}
          >
            <img
              src={selectedImage.image}
              alt={selectedImage.alt || selectedImage.title}
              className="max-h-[75vh] w-full object-contain"
            />

            <div className="mt-5 text-center text-white">
              <p className="text-xs font-black uppercase tracking-[0.2em] text-[#E3AE4F]">
                {getCategoryName(selectedImage.category)}
              </p>

              <h2 className="mt-2 text-2xl font-black">
                {selectedImage.title}
              </h2>

              {selectedImage.description && (
                <p className="mx-auto mt-3 max-w-2xl leading-7 text-white/65">
                  {selectedImage.description}
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </main>
    </>
  );
}

export default Gallery;