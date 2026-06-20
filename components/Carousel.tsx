"use client";

import { useCallback, useEffect } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { getArticles } from "@/data/articles";
import Card from "./Card";
import styles from "./Carousel.module.scss";

const Carousel = () => {
  const articles = getArticles();
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    align: "start",
  });

  const scrollPrev = useCallback(() => {
    emblaApi?.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    emblaApi?.scrollNext();
  }, [emblaApi]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") {
        scrollPrev();
      }
      if (e.key === "ArrowRight") {
        scrollNext();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [scrollPrev, scrollNext]);

  return (
    <section className={styles.carousel}>
      <div className={styles.embla} ref={emblaRef}>
        <div className={styles.container}>
          {articles.map((article) => (
            <div className={styles.slide} key={article.id}>
              <Card article={article} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Carousel;
