'use client'

import { useCallback, useEffect } from 'react'
import { useParams } from 'next/navigation'
import useEmblaCarousel from 'embla-carousel-react'
import carousal from '../data/carousal'
import Image from 'next/image'
import Link from 'next/link'
import styles from './Courousal.module.scss'
import { use } from 'react'


const Courousal = () => {
   const [emblaRef, emblaApi] = useEmblaCarousel();

  const scrollPrev = useCallback(() => {
    emblaApi?.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    emblaApi?.scrollNext();
  }, [emblaApi]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') {
        scrollPrev();
      }

      if (e.key === 'ArrowRight') {
        scrollNext();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [scrollPrev, scrollNext]);

  return (
    <div className={styles.embla} ref={emblaRef}>
      <div className={styles.emblaContainer}>
        {carousal().map((item, index) => {
            return(
             
                      <div className={styles.emblaSlide} key={item.id} > 
  <Image
    src={item.img}
    alt={'123'}
    fill
    priority
    style={{ objectFit: 'cover' }}
  />

  <div className={styles.overlay}>
    <h2>{item.title}</h2>
    <p>{item.description}</p>
  </div>
</div>

            ) 
        })}
      </div>
    </div>
  );
}

export default Courousal
