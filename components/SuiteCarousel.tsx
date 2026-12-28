"use client";

import { motion } from "framer-motion";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { useCallback, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { TiltedCard } from "./ui/tilted-card";
import { useMotel } from "@/contexts/MotelContext";
import { useLanguage } from "@/contexts/LanguageContext";
import { useUnit } from "@/contexts/UnitContext";
import { getUnitContact, suitesForUnit } from "@/lib/units";

const SuiteCarousel = () => {
  const config = useMotel();
  const { t, locale, language } = useLanguage();
  const { unitId } = useUnit();
  const ownRateLabel = config.fractionalRateLabel?.[language];
  const [isHovered, setIsHovered] = useState(false);

  // No autoplay. Each card is the primary call to action, and autoplay only
  // paused once the pointer was already inside the carousel — so on a 3s cycle it
  // routinely advanced while the visitor was still reaching for a card, sliding
  // the target ~400px away mid-click. Measured over 8 attempts: 3/8 clicks landed
  // with autoplay on, 8/8 with it off. The hover tilt is unaffected, and the
  // arrows and drag still move the carousel.
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    align: "center",
    skipSnaps: false,
  });

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  const handleMouseEnter = useCallback(() => {
    setIsHovered(true);
  }, []);

  const handleMouseLeave = useCallback(() => {
    setIsHovered(false);
  }, []);

  // The arrows also show while keyboard focus is anywhere in the carousel (a
  // :focus-within done in state, because framer-motion's inline opacity would
  // override a CSS class). Before, Tab reached them at opacity 0: an invisible
  // focused button (WCAG 2.4.7).
  const [hasFocus, setHasFocus] = useState(false);
  const handleFocus = useCallback(() => setHasFocus(true), []);
  const handleBlur = useCallback((event: React.FocusEvent<HTMLDivElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setHasFocus(false);
  }, []);
  const showArrows = isHovered || hasFocus;

  // The whole card is a link, so dragging the carousel sideways would otherwise
  // open a suite on release. Embla's own click guard did not stop it here, so
  // compare where the pointer went down against where it came up and drop the
  // navigation if it travelled far enough to count as a drag.
  const pointerOrigin = useRef<{ x: number; y: number } | null>(null);

  const handleCardPointerDown = useCallback((event: React.PointerEvent) => {
    pointerOrigin.current = { x: event.clientX, y: event.clientY };
  }, []);

  const handleCardClick = useCallback((event: React.MouseEvent) => {
    const origin = pointerOrigin.current;
    if (!origin) return;
    const travelled =
      Math.abs(event.clientX - origin.x) + Math.abs(event.clientY - origin.y);
    if (travelled > 10) event.preventDefault();
  }, []);

  // Get suites from config
  // Multi-location motels show only the chosen unit's suites
  const suitesBase = suitesForUnit(config, unitId);
  const unitContact = unitId ? getUnitContact(config, unitId) : undefined;

  // Duplicate slides for smoother infinite loop
  const suites = [...suitesBase, ...suitesBase];

  return (
    <section className="overflow-x-hidden bg-secondary/20 px-4 py-12 sm:px-6 sm:py-20" id="rooms">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-8 text-center sm:mb-12"
        >
          <h2 className="mb-2 text-2xl font-bold text-foreground sm:mb-4 sm:text-4xl md:text-5xl">{t.suites.title}</h2>
          <p className="mx-auto max-w-2xl text-sm text-muted-foreground sm:text-base md:text-lg">
            {t.suites.subtitle}
          </p>
          {unitContact && (
            <p className="mt-2 text-sm font-medium text-foreground sm:text-base">
              {unitContact.name} · {unitContact.address.full}
            </p>
          )}
        </motion.div>

        <div
          className="relative px-1 py-6 sm:px-2 sm:py-8 md:px-4 md:py-12"
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
          onFocus={handleFocus}
          onBlur={handleBlur}
        >
          {/* Carousel */}
          <div className="overflow-visible" ref={emblaRef}>
            <div className="flex">
              {suites.map((suite, index) => (
                <div
                  key={`${unitId ?? "all"}-${index}`}
                  // The second half are loop copies of the same suites. Without
                  // this every suite was a Tab stop and a heading twice. (Not
                  // inert: React 18 strips that attribute on hydration.)
                  aria-hidden={index >= suitesBase.length || undefined}
                  className="flex min-w-0 flex-[0_0_100%] items-center px-1 sm:flex-[0_0_50%] sm:px-2 lg:flex-[0_0_33.333%] lg:px-2"
                >
                  {/* The tilt spring keeps moving the card for ~700ms after the
                      pointer stops (measured 12px across, 19px down), which used
                      to make the 44px VIEW button impossible to hit. The whole
                      card is the link now, so the target is ~600px tall and that
                      drift no longer matters. select-none keeps the drift from
                      turning a click into a text selection. */}
                  <TiltedCard className="w-full h-[560px] sm:h-[580px] md:h-[600px]">
                    <Link
                      href={`/${locale}/suites/${suite.id}`}
                      tabIndex={index >= suitesBase.length ? -1 : undefined}
                      className="group block h-full w-full select-none"
                      onPointerDown={handleCardPointerDown}
                      onClick={handleCardClick}
                    >
                    <div className="flex h-full w-full flex-col overflow-hidden rounded-xl border border-border bg-card shadow-xl transition-all duration-300 hover:shadow-2xl sm:rounded-2xl">
                      <div className="relative h-48 flex-shrink-0 overflow-hidden xs:h-52 sm:h-56 md:h-60">
                        <Image
                          src={suite.image}
                          alt={`${suite.name} - ${config.name}`}
                          fill
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                          className="object-cover transition-transform duration-500 group-hover:scale-110"
                          loading="lazy"
                          quality={85}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                      </div>

                      <div className="flex flex-1 flex-col justify-between p-4 xs:p-5 sm:p-6 md:p-7">
                        <div>
                          <h3 className="mb-1 line-clamp-1 text-base font-bold text-foreground xs:text-lg sm:mb-2 sm:text-xl md:text-2xl">
                            {suite.name}
                          </h3>

                          <div className="mb-2 flex items-center gap-0.5 xs:mb-2.5 sm:mb-3 sm:gap-1">
                            {[...Array(suite.rating)].map((_, i) => (
                              <Star
                                key={i}
                                className="h-3 w-3 fill-primary text-primary xs:h-3.5 xs:w-3.5 sm:h-4 sm:w-4 md:h-5 md:w-5"
                              />
                            ))}
                          </div>

                          <div className="min-h-[70px] xs:min-h-[75px] sm:min-h-[80px]">
                            <ul className="grid grid-cols-2 gap-1 xs:gap-1.5 sm:gap-2">
                              {suite.amenities.slice(0, 6).map((amenity, i) => (
                                <li
                                  key={i}
                                  className="flex items-center gap-1.5 text-[10px] text-muted-foreground xs:text-[11px] sm:gap-2 sm:text-xs md:text-sm"
                                  style={suite.amenities.length === 4 && i === 3 ? { gridColumn: '2' } : {}}
                                >
                                  <div className="h-1 w-1 flex-shrink-0 rounded-full bg-primary xs:h-1.5 xs:w-1.5 sm:h-1.5 sm:w-1.5" />
                                  <span className="line-clamp-1">{amenity}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>

                        <div className="mt-3 flex flex-col gap-2 xs:mt-4 xs:gap-2.5 sm:mt-5 sm:flex-row sm:items-center sm:justify-between">
                          {ownRateLabel ? (
                            // The motel's own label leads into the price ("Day use
                            // starting at $69*"). Last baseline: when the label
                            // wraps, the price sits on its final line.
                            <div className="flex gap-1 [align-items:last_baseline] xs:gap-1.5">
                              <span className="text-[10px] text-muted-foreground xs:text-[11px] sm:text-xs md:text-sm">
                                {ownRateLabel}
                              </span>
                              <span className="whitespace-nowrap">
                                <span className="text-lg font-bold text-foreground xs:text-xl sm:text-2xl md:text-3xl">
                                  ${suite.price}
                                </span>
                                {/* Marker for the weekday footnote below the carousel */}
                                <span aria-hidden="true" className="text-[10px] text-muted-foreground xs:text-[11px] sm:text-xs md:text-sm">*</span>
                              </span>
                            </div>
                          ) : (
                            <div className="flex items-baseline gap-1 xs:gap-1.5">
                              <span className="text-lg font-bold text-foreground xs:text-xl sm:text-2xl md:text-3xl">
                                ${suite.price}
                              </span>
                              <span className="text-[10px] text-muted-foreground xs:text-[11px] sm:text-xs md:text-sm">
                                {t.suites.priceLabel}
                                {/* Marker for the weekday footnote below the carousel */}
                                <span aria-hidden="true">*</span>
                              </span>
                            </div>
                          )}
                          {/* A span, not a nested link: the card itself is the
                              anchor, and an <a> inside an <a> is invalid HTML.
                              It reacts to group-hover so hovering anywhere on
                              the card shows the card is clickable. */}
                          <span className="w-full rounded-full bg-primary px-4 py-2 text-center text-[10px] font-medium text-primary-foreground shadow-lg transition-transform duration-200 group-hover:scale-105 xs:px-4 xs:text-[11px] sm:w-auto sm:px-5 sm:py-2.5 sm:text-xs md:px-6 md:py-3 md:text-sm">
                            {t.suites.viewButton}
                          </span>
                        </div>
                      </div>
                    </div>
                    </Link>
                  </TiltedCard>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation Buttons - shown on hover or keyboard focus (desktop only; hidden on phones) */}
          <motion.button
            onClick={scrollPrev}
            aria-label={t.suites.previousSuite}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: showArrows ? 1 : 0, x: showArrows ? 0 : 20 }}
            transition={{ duration: 0.3 }}
            className="absolute left-0 top-1/2 z-10 hidden h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-card/90 text-foreground shadow-xl backdrop-blur-sm transition-colors hover:bg-primary hover:text-primary-foreground sm:h-10 sm:w-10 md:flex lg:h-12 lg:w-12"
            style={{ pointerEvents: showArrows ? "auto" : "none" }}
          >
            <ChevronLeft className="h-4 w-4 sm:h-5 sm:w-5 lg:h-6 lg:w-6" />
          </motion.button>
          <motion.button
            onClick={scrollNext}
            aria-label={t.suites.nextSuite}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: showArrows ? 1 : 0, x: showArrows ? 0 : -20 }}
            transition={{ duration: 0.3 }}
            className="absolute right-0 top-1/2 z-10 hidden h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-card/90 text-foreground shadow-xl backdrop-blur-sm transition-colors hover:bg-primary hover:text-primary-foreground sm:h-10 sm:w-10 md:flex lg:h-12 lg:w-12"
            style={{ pointerEvents: showArrows ? "auto" : "none" }}
          >
            <ChevronRight className="h-4 w-4 sm:h-5 sm:w-5 lg:h-6 lg:w-6" />
          </motion.button>
        </div>

        {/* Explains the asterisk next to every card price */}
        <p className="mt-1 text-center text-[11px] text-muted-foreground sm:mt-2 sm:text-xs">
          {t.suites.weekdayNote}
        </p>
      </div>
    </section>
  );
};

export default SuiteCarousel;
