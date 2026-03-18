import { motion } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { EffectCards } from "swiper/modules";

import "swiper/css";
import "swiper/css/effect-cards";

export default function AboutCards() {

  const cards = [
    {
      text: "I'm a Full Stack & Web3 Developer who builds complete digital products — from database architecture to blockchain logic."
    },
    {
      text: "My core strength is backend architecture and problem-solving. I build APIs, real-time systems, and scalable infrastructure."
    },
    {
      text: "I think deeply about system design, data structures, and performance before writing code."
    },
    {
      text: "I design modern, responsive, and interactive user interfaces using React with smooth animations and clean layouts."
    }
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      className="about-card-carousel"
    >
      <Swiper
        effect="cards"
        grabCursor
        modules={[EffectCards]}
        className="about-swiper"
      >
        {cards.map((c, i) => (
          <SwiperSlide key={i} className="about-card">
            <p>{c.text}</p>
          </SwiperSlide>
        ))}
      </Swiper>
    </motion.div>
  );
}