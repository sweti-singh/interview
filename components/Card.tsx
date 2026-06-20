import Image from "next/image";
import Link from "next/link";
import type { Article } from "@/data/articles";
import styles from "./Card.module.scss";

type CardProps = {
  article: Article;
};

const Card = ({ article }: CardProps) => {
  return (
    <Link href={`/details/${article.id}`} className={styles.card}>
      <Image
        src={article.img}
        alt={article.title}
        fill
        sizes="(max-width: 768px) 100vw, 50vw"
        className={styles.image}
      />
      <div className={styles.overlay} />
      <div className={styles.content}>
        <span className={styles.tag}>{article.category}</span>
        <p className={styles.excerpt}>{article.excerpt}</p>
      </div>
    </Link>
  );
};

export default Card;
