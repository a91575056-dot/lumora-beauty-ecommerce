"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";

export default function ParallaxImage({
  src,
  alt,
  priority,
  className,
}: {
  src: string;
  alt: string;
  priority?: boolean;
  className?: string;
}) {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 1800], ["-8%", "10%"]);

  return (
    <div className={`relative overflow-hidden rounded-[2rem] ${className ?? ""}`}>
      <motion.div style={{ y }} className="absolute inset-0">
        <Image
          src={src}
          alt={alt}
          fill
          className="object-cover"
          priority={priority}
          sizes="(max-width: 768px) 100vw, 48vw"
        />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-white/15" />
    </div>
  );
}
