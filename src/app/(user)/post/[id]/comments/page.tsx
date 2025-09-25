import axios from "axios";

type Comment = { id: number; postId: number; name: string; email: string; body: string };

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function CommentsPage({ params }: PageProps) {
  const { id } = await params;
  const res = await axios.get<Comment[]>(`https://jsonplaceholder.typicode.com/posts/${id}/comments`);
  const comments = res.data;

  return (
    <>
      {/* load external stylesheet placed in /public/css/post-comments.css */}
      <link rel="stylesheet" href="/css/post-comments.css" />
      <div className="comments-page">
        <header className="comments-header">
          <h1>Comments for Post {id}</h1>
          <p className="comments-sub">Showing comments fetched from <code>/posts/{id}/comments</code></p>
        </header>

        <ul className="comments-list">
          {comments.map((c, index) => (
            <li
              key={c.id}
              className={`comment-card animated`}
              style={{ animationDelay: `${index * 80}ms` }}
            >
              <div className="avatar">{c.name.charAt(0).toUpperCase()}</div>
              <div className="comment-body">
                <h3 className="comment-name">{c.name}</h3>
                <div className="comment-email">{c.email}</div>
                <p className="comment-text">{c.body}</p>
              </div>
            </li>
          ))}
        </ul>

        <div style={{ textAlign: 'center' }}>
          <a className="back-link" href="/post">Back to Posts</a>
        </div>
      </div>
    </>
  );
}