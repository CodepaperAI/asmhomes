import Link from "next/link";

export default function NotFound() {
  return (
    <main className="article-shell">
      <div className="section-inner">
        <article className="article-detail">
          <header className="article-header">
            <h1>Guide not found</h1>
            <p>The inspection guide you are looking for may have moved or is not published yet.</p>
            <Link className="button button-primary" href="/#latest-guides">
              Back to all guides
            </Link>
          </header>
        </article>
      </div>
    </main>
  );
}
