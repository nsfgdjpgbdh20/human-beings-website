"use client";

import { useEffect, useState } from "react";
import { SmartLink } from "@/design/blocks";
import { noteUrl } from "@/content/site";

type NoteArticle = {
  title: string;
  link: string;
  pubDate: string;
  contentSnippet?: string;
  thumbnail?: string;
};

interface NoteFeedProps {
  feedUrl: string;
}

export function NoteFeed({ feedUrl }: NoteFeedProps) {
  const [articles, setArticles] = useState<NoteArticle[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    async function fetchArticles() {
      try {
        const response = await fetch(`/api/note-feed?url=${encodeURIComponent(feedUrl)}`);
        if (!response.ok) {
          throw new Error('Failed to fetch');
        }
        const data = await response.json();
        setArticles(data.articles || []);
        setError(false);
      } catch (err) {
        console.error('Failed to fetch Note RSS feed:', err);
        setArticles([]);
        setError(true);
      } finally {
        setLoading(false);
      }
    }

    fetchArticles();
  }, [feedUrl]);

  if (loading) {
    return <p role="status">記事を読み込んでいます…</p>;
  }

  if (error || articles.length === 0) {
    return (
      <p>
        記事を読み込めませんでした。
        <SmartLink href={noteUrl} className="d-link">
          noteで直接見る
        </SmartLink>
      </p>
    );
  }

  return (
    <ul className="d-points">
      {articles.map((article) => (
        <li key={article.link}>
          <SmartLink href={article.link} className="d-article">
            {article.thumbnail ? (
              <span className="d-pic d-article__image">
                <img src={article.thumbnail} alt="" loading="lazy" style={{position:"absolute",inset:0,width:"100%",height:"100%"}} />
              </span>
            ) : null}
            <span className="d-mini__title">{article.title}</span>
            <span className="d-small">{new Date(article.pubDate).toLocaleDateString("ja-JP")}</span>
          </SmartLink>
        </li>
      ))}
    </ul>
  );
}
