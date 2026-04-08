"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { useCalendarStore } from "@/store/calendarStore";
import { extractColorsFromImage } from "@/lib/colorExtractor";
import Card from "@/components/ui/Card";

const MONTHLY_IMAGES = [
  { month: 0, url: "https://images.unsplash.com/photo-1483728642387-6c3bdd6c93e5?w=800&h=600&fit=crop", alt: "January - Winter Scene" },
  { month: 1, url: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=800&h=600&fit=crop", alt: "February - Love" },
  { month: 2, url: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=800&h=600&fit=crop", alt: "March - Spring" },
  { month: 3, url: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=800&h=600&fit=crop", alt: "April - Blooms" },
  { month: 4, url: "https://images.unsplash.com/photo-1495954484750-af469f2f9be5?w=800&h=600&fit=crop", alt: "May - Flowers" },
  { month: 5, url: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop", alt: "June - Summer" },
  { month: 6, url: "https://images.unsplash.com/photo-1496843916299-590492c751f4?w=800&h=600&fit=crop", alt: "July - Beach" },
  { month: 7, url: "https://images.unsplash.com/photo-1470115636492-6d2b56f9146d?w=800&h=600&fit=crop", alt: "August - Sunset" },
  { month: 8, url: "https://images.unsplash.com/photo-1472214103451-9374bd1c798e?w=800&h=600&fit=crop", alt: "September - Autumn" },
  { month: 9, url: "https://images.unsplash.com/photo-1509773896068-7fd415d91e2e?w=800&h=600&fit=crop", alt: "October - Fall" },
  { month: 10, url: "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=800&h=600&fit=crop", alt: "November - Nature" },
  { month: 11, url: "https://images.unsplash.com/photo-1482938289607-e9573fc25ebb?w=800&h=600&fit=crop", alt: "December - Winter" },
];

export default function HeroImage() {
  const { currentMonth, setTheme } = useCalendarStore();
  const [isLoading, setIsLoading] = useState(true);
  const currentMonthIndex = currentMonth.getMonth();
  const imageData = MONTHLY_IMAGES[currentMonthIndex];

  useEffect(() => {
    setIsLoading(true);

    // Extract colors from the image
    const img = document.createElement("img");
    img.crossOrigin = "anonymous";
    img.src = imageData.url;

    img.onload = () => {
      extractColorsFromImage(imageData.url).then((colors) => {
        setTheme({
          primary: colors.primary,
          secondary: colors.secondary,
          accent: colors.accent,
          background: "#ffffff",
          foreground: "#1f2937",
        });
        setIsLoading(false);
      });
    };

    img.onerror = () => {
      setIsLoading(false);
    };
  }, [currentMonthIndex, imageData.url, setTheme]);

  return (
    <Card shadow="xl" className="overflow-hidden p-0">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentMonthIndex}
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9 }}
          transition={{ duration: 0.5 }}
          className="relative aspect-[16/9] sm:aspect-[3/2] lg:aspect-[4/5] w-full"
        >
          {isLoading && (
            <div className="absolute inset-0 animate-pulse bg-gray-300 dark:bg-gray-700" />
          )}
          <Image
            src={imageData.url}
            alt={imageData.alt}
            fill
            className="object-cover transition-opacity duration-500"
            style={{ opacity: isLoading ? 0 : 1 }}
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
            priority
          />
        </motion.div>
      </AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="p-4 sm:p-6"
      >
        <h3 className="text-lg sm:text-xl font-semibold text-gray-900 dark:text-gray-100">
          {imageData.alt.split(" - ")[1]}
        </h3>
        <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
          {new Date(currentMonth).toLocaleDateString("en-US", {
            month: "long",
            year: "numeric",
          })}
        </p>
      </motion.div>
    </Card>
  );
}
