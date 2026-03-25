import { notFound } from "next/navigation";
import { getArticleById, getAuthorName } from "@/data/data.ts";

type PageProps = {
  params: Promise<{ id: string }>;
};

export default async function ArticleDetailPage({ params }: PageProps) {
  const { id } = await params;
  const article = getArticleById(id);

  if (!article) {
    notFound();
  }

  return (
    <article className="card stack">
      <h1>{article.title}</h1>
      <p>
        <strong>Author:</strong> {getAuthorName(article.authorId)}
      </p>
      <p>
        <strong>Date:</strong> {article.date}
      </p>
      <p>{article.body}</p>
    </article>
  );
}
