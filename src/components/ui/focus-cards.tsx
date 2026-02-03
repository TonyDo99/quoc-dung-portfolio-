"use client";
import React, { useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export const FocusCards = <T extends { id: number; title: string }>({
  cards,
  renderCard,
}: {
  cards: T[];
  renderCard: (
    card: T,
    index: number,
    hovered: number | null
  ) => React.ReactNode;
}) => {
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full">
      {cards.map((card, index) => (
        <motion.div
          key={card.id}
          onMouseEnter={() => setHovered(index)}
          onMouseLeave={() => setHovered(null)}
          className={cn(
            "relative bg-background rounded-xl overflow-hidden aspect-[4/3] transition-all duration-300 cursor-pointer",
            hovered !== null && hovered !== index && "blur-sm scale-[0.98]"
          )}
        >
          {renderCard(card, index, hovered)}
        </motion.div>
      ))}
    </div>
  );
};

export const FocusCard = ({
  children,
  className,
  isHovered,
}: {
  children: React.ReactNode;
  className?: string;
  isHovered: boolean;
}) => {
  return (
    <div
      className={cn(
        "h-full w-full relative overflow-hidden rounded-xl border border-accent-muted",
        "transition-all duration-300",
        isHovered
          ? "border-accent-primary shadow-[0_0_30px_rgba(212,175,55,0.3)]"
          : "",
        className
      )}
    >
      {children}
      <motion.div
        className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"
        initial={{ opacity: 0.6 }}
        animate={{ opacity: isHovered ? 0.9 : 0.6 }}
        transition={{ duration: 0.3 }}
      />
    </div>
  );
};
