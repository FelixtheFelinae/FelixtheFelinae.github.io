import manuscript from "../content/deeply-discouraged.md?raw";

export const deeplyDiscouragedPath = "/zh/notes/deeply-discouraged/";

const [heading, ...paragraphs] = manuscript.trim().split(/\r?\n\s*\r?\n/);
export const deeplyDiscouragedTitle = heading.slice(2);

export function DeeplyDiscouraged() {
  return (
    <main className="note-page">
      <article aria-labelledby="article-title">
        <header className="note-header">
          <a className="detail-back" href="/zh/#blog"><span aria-hidden="true">←</span> 返回随笔</a>
          <h1 id="article-title" lang="en">{deeplyDiscouragedTitle}</h1>
        </header>
        <div className="note-body">
          {paragraphs.map((paragraph) =>
            paragraph.startsWith("# ") ? (
              <h2 key={paragraph}>{paragraph.slice(2)}</h2>
            ) : (
              <p key={paragraph}>{paragraph}</p>
            ),
          )}
        </div>
      </article>
    </main>
  );
}
