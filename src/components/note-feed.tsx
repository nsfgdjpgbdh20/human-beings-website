"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { SmartLink } from "@/design/blocks";
import { EXTERNAL_LINKS } from "@/lib/site";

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
        <SmartLink href={EXTERNAL_LINKS.note} className="d-link">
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
                <Image src={article.thumbnail} alt="" fill sizes="(max-width: 960px) 100vw, 33vw" />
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
