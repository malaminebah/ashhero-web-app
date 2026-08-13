"use client";

import { Fragment } from "react";
import { motion } from "framer-motion";
import type { JSX } from "react";

/**
 * Titre à révélation mot par mot — chaque mot monte en cascade avec
 * un léger spring quand la section entre dans le viewport.
 * Flux inline + text-center sur le parent : même césure que du texte normal.
 */
export function SplitText({
  as: Tag = "h2",
  text,
  className = "",
}: {
  as?: keyof Pick<JSX.IntrinsicElements, "h1" | "h2" | "h3" | "p">;
  text: string;
  className?: string;
}) {
  const words = text.split(" ");
  return (
    <Tag className={`${className} text-center`}>
      <span className="sr-only">{text}</span>
      <motion.span
        aria-hidden
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.6 }}
        transition={{ staggerChildren: 0.06 }}
        style={{ display: "inline" }}
      >
        {words.map((word, i) => (
          <Fragment key={i}>
            {/* paddingRight + marginRight opposée : la boîte de clip couvre le
                dernier glyphe malgré le tracking négatif, sans changer la chasse. */}
            <span
              style={{
                display: "inline-block",
                overflow: "hidden",
                verticalAlign: "bottom",
                paddingBottom: "0.1em",
                paddingRight: "0.05em",
                marginRight: "-0.05em",
              }}
            >
              <motion.span
                style={{ display: "inline-block" }}
                variants={{
                  hidden: { y: "100%", opacity: 0 },
                  visible: { y: 0, opacity: 1, transition: { type: "spring", stiffness: 320, damping: 26 } },
                }}
              >
                {word}
              </motion.span>
            </span>
            {i < words.length - 1 ? " " : null}
          </Fragment>
        ))}
      </motion.span>
    </Tag>
  );
}
