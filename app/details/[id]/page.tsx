import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import { getArticleById } from "@/data/articles";
import styles from "@/components/ArticleDetail.module.scss";

type PageProps = {
  params: Promise<{ id: string }>;
};

export default async function DetailPage({ params }: PageProps) {
  const { id } = await params;
  const article = getArticleById(id);

  if (!article) {
    notFound();
  }

  return (
    <div className="page">
      <Header />
      <article className={styles.article}>
        <div className={styles.hero}>
          <Image
            src={article.img}
            alt={article.title}
            fill
            priority
            sizes="100vw"
            className={styles.heroImage}
          />
        </div>
        <div className={styles.content}>
          <span className={styles.tag}>{article.category}</span>
          <h2 className={styles.title}>{article.title}</h2>
          <div className={styles.body}>
            {article.body.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
          <Link href="/" className={styles.backLink}>
            &larr; Back to home
          </Link>
        </div>
      </article>
    </div>
  );
}
