"use client";

import { usePosts } from "@/store/posts";
import { useEffect } from "react";
import Link from "next/link";

export default function Page() {
  const { items, loading, error, fetchData } = usePosts();

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  if (loading) return <p>กำลังโหลด...</p>;
  if (error) return <p>ผิดพลาด: {error}</p>;

  return (
    <>
      <link rel="stylesheet" href="/css/post-comments.css" />

      <div className="comments-page">
        <header className="comments-header">
          <h1>Posts (Client)</h1>
          <p className="comments-sub">Client-side fetched posts via Zustand store</p>
        </header>

        <ul className="comments-list">
          {items.slice(0, 16).map((post, index) => (
            <li
              key={post.id}
              className="comment-card animated"
              style={{ animationDelay: `${index * 60}ms` }}
            >
              <div className="avatar">{(index + 1).toString()}</div>

              <div style={{ flex: 1 }}>
                <h3 className="comment-name">{post.title}</h3>
                <p className="comment-text">{post.body} รายละเอียด</p>
              </div>

              <div style={{ marginLeft: 12, display: 'flex', alignItems: 'center' }}>
                <Link href={`/post/${post.id}/comments`} className="back-link">Comments</Link>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}