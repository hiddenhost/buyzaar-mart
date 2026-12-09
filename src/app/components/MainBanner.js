"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Anton, Work_Sans } from "next/font/google";

const anton = Anton({
  subsets: ["latin"],
  weight: ["400"],
});

const worksans = Work_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

  const SLIDES = [
    { id: 1, image: "/store-images/tbm photo-02.png", alt: "The Buyzaar Mart Store Interior 1" },
    { id: 2, image: "/store-images/tbm photo-03.png", alt: "The Buyzaar Mart Store Front" },
    { id: 3, image: "/store-images/tbm photo-01.png", alt: "The Buyzaar Mart Store Interior 2" },
    { id: 4, image: "/store-images/tbm photo-08.png", alt: "The Buyzaar Mart Store Aisle" },
    { id: 5, image: "/store-images/tbm photo-05.png", alt: "The Buyzaar Mart Store Shelves" },
    { id: 6, image: "/store-images/tbm photo-06.png", alt: "The Buyzaar Mart Store Products" },
    { id: 7, image: "/store-images/tbm photo-07.png", alt: "The Buyzaar Mart Store Display" },
  ];

  const MainBanner = ({ openModal }) => {
    const [slideState, setSlideState] = useState({
      currentSlide: 0,
      prevSlide: null,
    });
    const [showDownloadModal, setShowDownloadModal] = useState(false);
    const [formData, setFormData] = useState({ name: "", phone: "" });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [canDownload, setCanDownload] = useState(false);

    const { currentSlide, prevSlide } = slideState;

    useEffect(() => {
      const slideTimer = setInterval(() => {
        setSlideState((prev) => ({
          prevSlide: prev.currentSlide,
          currentSlide: (prev.currentSlide + 1) % SLIDES.length,
        }));
      }, 5000);

      return () => clearInterval(slideTimer);
    }, [currentSlide]);

    const goToSlide = (targetIndex) => {
      setSlideState((prev) => {
        if (prev.currentSlide === targetIndex) return prev;
        return {
          prevSlide: prev.currentSlide,
          currentSlide: targetIndex,
        };
      });
    };

    const handleDownloadClick = () => {
      setShowDownloadModal(true);
      setCanDownload(false);
      setFormData({ name: "", phone: "" });
    };

    const handleInputChange = (e) => {
      const { name, value } = e.target;
      setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleFormSubmit = async (e) => {
      e.preventDefault();

      if (!formData.name.trim() || !formData.phone.trim()) {
        alert("Please fill in both name and phone number");
        return;
      }

      setIsSubmitting(true);

      try {
        const response = await fetch("https://formsubmit.co/info@thebuyzaarmart.com", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            name: formData.name,
            phone: formData.phone,
            _subject: "Someone Downloaded Your Brochure!",
            _template: "table",
            _captcha: "false",
          }),
        });

        if (response.ok) {
          setCanDownload(true);
          setIsSubmitting(false);
        } else {
          throw new Error("Submission failed");
        }
      } catch (error) {
        console.error("Error submitting form:", error);
        alert("There was an error. Please try again.");
        setIsSubmitting(false);
      }
    };

    const handleDownloadBrochure = () => {
      const link = document.createElement("a");
      link.href = "/brochures/franchise-brochure.pdf";
      link.download = "Franchise-Brochure.pdf";
      link.click();

      setTimeout(() => {
        setShowDownloadModal(false);
        setFormData({ name: "", phone: "" });
        setCanDownload(false);
      }, 500);
    };

    return (
      <>
        <section
          id="home"
          className={`${worksans.className} relative bg-gradient-to-br from-[#781414] via-[#6b1111] to-[#570b0b] text-white overflow-hidden pt-[108px] sm:pt-[118px] lg:pt-[134px] pb-16 sm:pb-20 lg:pb-24`}
        >
          <div className="relative z-10 max-w-7xl 2xl:max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              {/* Left Content */}
              <div className="lg:col-span-6 text-left space-y-4 sm:space-y-5">
                {/* Top Pill */}
                <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-white/75 bg-black/15 text-white text-xs sm:text-sm font-medium tracking-wide">
                  <span className="w-2 h-2 rounded-full bg-white shrink-0" />
                  <span>India&apos;s Fastest-Growing Supermarket Franchise</span>
                </div>

                {/* Brand Heading */}
                <h1
                  className={`${anton.className} text-4xl sm:text-5xl md:text-[56px] xl:text-[64px] uppercase tracking-[0.02em] leading-[1.03] text-white`}
                >
                  THE BUYZAAR MART
                </h1>

                {/* Yellow Tagline Pill */}
                <div>
                  <span className="inline-block bg-[#fde02f] text-[#1a1a1a] font-bold text-base sm:text-xl md:text-[22px] px-4 sm:px-5 py-1.5 sm:py-2 rounded-xl shadow-md">
                    Your Friendly Neighborhood Store
                  </span>
                </div>

                {/* Description */}
                <div className="space-y-3 pt-1 max-w-xl">
                  <p className="text-sm sm:text-base md:text-[17px] text-white/95 leading-relaxed">
                    Join{" "}
                    <span className="text-[#fde02f] font-semibold">
                      The Buyzaar Mart
                    </span>{" "}
                    and become a part of India&apos;s growing retail revolution.
                  </p>
                  <p className="text-sm sm:text-base md:text-[17px] text-white/90 leading-relaxed">
                    Explore an exciting neighbourhood retail business opportunity
                    and take the next step towards building a successful business
                    with us.
                  </p>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-wrap items-center gap-3 sm:gap-4 pt-2">
                  <button
                    type="button"
                    onClick={openModal}
                    className="bg-[#fde02f] hover:bg-[#ffe853] text-[#1a1a1a] font-bold text-sm sm:text-base md:text-[17px] px-7 sm:px-8 py-3 sm:py-3.5 rounded-2xl border-2 border-white/90 shadow-lg hover:scale-[1.03] transition-all duration-200 cursor-pointer"
                  >
                    Apply Now
                  </button>

                  <button
                    type="button"
                    onClick={handleDownloadClick}
                    className="bg-black/15 hover:bg-white/10 text-white font-semibold text-sm sm:text-base md:text-[17px] px-7 sm:px-8 py-3 sm:py-3.5 rounded-2xl border-2 border-white shadow-lg hover:scale-[1.03] transition-all duration-200 cursor-pointer"
                  >
                    Download Brochure
                  </button>
                </div>
              </div>

              {/* Right Store Showcase */}
              <div className="lg:col-span-6">
                <div className="relative rounded-[24px] sm:rounded-[30px] border-2 border-white/90 overflow-hidden shadow-2xl bg-black/20">
                    <div className="relative w-full h-[240px] sm:h-[320px] md:h-[360px] lg:h-[370px] xl:h-[400px] overflow-hidden">
                      {/* Preload all slides off-screen in stack so circle reveal has zero flash */}
                      {SLIDES.map((slide, index) => (
                        <div
                          key={slide.id}
                          className="absolute inset-0 opacity-0 pointer-events-none z-0"
                          aria-hidden="true"
                        >
                          <Image
                            src={slide.image}
                            alt={slide.alt}
                            fill
                            priority={index === 0}
                            sizes="(max-width: 1024px) 100vw, 50vw"
                            className="object-cover"
                          />
                        </div>
                      ))}

                      {/* Outgoing base slide */}
                      <div className="absolute inset-0 z-10">
                        <Image
                          src={SLIDES[prevSlide ?? currentSlide].image}
                          alt={SLIDES[prevSlide ?? currentSlide].alt}
                          fill
                          priority
                          sizes="(max-width: 1024px) 100vw, 50vw"
                          className="object-cover"
                        />
                      </div>

                      {/* Active slide with left-open circle reveal animation */}
                      {prevSlide === null ? (
                        <div className="absolute inset-0 z-20">
                          <Image
                            src={SLIDES[currentSlide].image}
                            alt={SLIDES[currentSlide].alt}
                            fill
                            priority
                            sizes="(max-width: 1024px) 100vw, 50vw"
                            className="object-cover"
                          />
                        </div>
                      ) : (
                        <motion.div
                          key={currentSlide}
                          initial={{ clipPath: "circle(0% at 0% 50%)" }}
                          animate={{ clipPath: "circle(150% at 0% 50%)" }}
                          transition={{ duration: 0.9, ease: [0.4, 0, 0.2, 1] }}
                          className="absolute inset-0 z-20"
                        >
                          <Image
                            src={SLIDES[currentSlide].image}
                            alt={SLIDES[currentSlide].alt}
                            fill
                            sizes="(max-width: 1024px) 100vw, 50vw"
                            className="object-cover"
                          />
                        </motion.div>
                      )}

                      {/* Slide Indicator Dots */}
                      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-30 flex items-center gap-1.5 bg-black/35 backdrop-blur-sm px-2.5 py-1.5 rounded-full">
                        {SLIDES.map((slide, index) => (
                          <button
                            key={slide.id}
                            type="button"
                            onClick={() => goToSlide(index)}
                            aria-label={`Show slide ${index + 1}`}
                            className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${index === currentSlide
                                ? "w-5 bg-[#fde02f]"
                                : "w-2 bg-white/60 hover:bg-white"
                              }`}
                          />
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* FSSAI Badge */}
                  <div className="mt-4 flex justify-center lg:justify-start lg:pl-10">
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#fde02f]/80 bg-black/20 text-[#fde02f] text-xs sm:text-sm font-medium shadow-md">
                      <span aria-hidden="true">★</span>
                      <span aria-hidden="true">✓</span>
                      <span>FSSAI Certified</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Curved Edge */}
            <div className="absolute bottom-0 left-0 right-0 w-full overflow-hidden leading-none pointer-events-none">
              <svg
                viewBox="0 0 1440 56"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="w-full h-7 sm:h-10 md:h-12 lg:h-14 block"
                preserveAspectRatio="none"
              >
                <path
                  d="M0,0 Q720,96 1440,0 L1440,56 L0,56 Z"
                  fill="#ffffff"
                />
              </svg>
            </div>
        </section>

        {/* Download Brochure Modal */}
        {showDownloadModal && (
          <div className="fixed inset-0 bg-black/40 backdrop-blur-md flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-6 sm:p-8 relative">
              <button
                type="button"
                onClick={() => setShowDownloadModal(false)}
                aria-label="Close modal"
                className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 text-2xl font-bold cursor-pointer"
              >
                ×
              </button>

              <h2 className="text-2xl sm:text-3xl font-bold text-[#b00000] mb-2">
                Download Brochure
              </h2>
              <p className="text-gray-600 mb-6">
                Please provide your details to download our franchise brochure!
              </p>

              {!canDownload ? (
                <form onSubmit={handleFormSubmit} className="space-y-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg text-gray-900 focus:border-[#b00000] focus:outline-none transition-colors"
                      placeholder="Enter your name"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      required
                      pattern="[0-9]{10}"
                      className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg text-gray-900 focus:border-[#b00000] focus:outline-none transition-colors"
                      placeholder="Enter 10-digit phone number"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-[#b00000] text-white py-3 rounded-lg font-semibold hover:bg-black transition-all disabled:bg-gray-400 disabled:cursor-not-allowed cursor-pointer"
                  >
                    {isSubmitting ? "Submitting..." : "Submit & Enable Download"}
                  </button>
                </form>
              ) : (
                <div className="text-center space-y-4">
                  <div className="bg-green-50 border-2 border-green-500 rounded-lg p-4 mb-4">
                    <p className="text-green-700 font-semibold">
                      ✓ Details submitted successfully!
                    </p>
                    <p className="text-sm text-green-600 mt-1">
                      You can now download the brochure
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={handleDownloadBrochure}
                    className="w-full bg-[#b00000] text-white py-3 rounded-lg font-semibold hover:bg-black transition-all transform hover:scale-105 cursor-pointer"
                  >
                    Download Brochure Now
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </>
    );
  };

  export default MainBanner;
