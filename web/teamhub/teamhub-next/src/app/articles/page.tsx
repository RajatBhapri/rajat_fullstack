import Link from "next/link";
import { articles, getAuthorName } from "@/data/data";

export default function ArticlesPage() {
  return (
    <section className="stack">
      <div>
        <h1>Announcements</h1>
        <p className="muted">Read the latest team updates</p>
      </div>

      <div className="grid">
        {articles.map((article) => (
          <article key={article.id} className="card">
            <h2>
              <Link href={`/articles/${article.id}`}>{article.title}</Link>
            </h2>
            <p>
              <strong>Author:</strong> {getAuthorName(article.authorId)}
            </p>
            <p>
              <strong>Date:</strong> {article.date}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
