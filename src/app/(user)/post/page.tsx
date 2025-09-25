import axios from "axios"; 
import Link from "next/link"; 

type Post = { id: number; title: string; body?: string }; 

export default async function PostsPage() { 
  const res = await axios.get<Post[]>("https://jsonplaceholder.typicode.com/posts"); 
  const posts = res.data; 

  return ( 
    <> 
      <link rel="stylesheet" href="/css/post-comments.css" /> 
      <div className="comments-page"> 
        <header className="comments-header"> 
          <h1>Posts</h1> 
          <p className="comments-sub">Browse posts and view comments for each post</p> 
        </header> 

        <ul className="comments-list"> 
          {posts.slice(0, 16).map((p, index) => ( 
            <li key={p.id} className="comment-card animated" style={{ animationDelay: `${index * 60}ms` }}> 
              <div className="avatar">{(index + 1).toString()}</div> 
              <div style={{ flex: 1 }}> 
                <h3 className="comment-name">{p.title}</h3> 
                <p className="comment-text" style={{ marginTop: 8 }}>{p.body ?? ''}</p> 
              </div> 
              <div style={{ marginLeft: 12, display: 'flex', alignItems: 'center' }}> 
                <Link href={`/post/${p.id}/comments`} className="back-link">Comments</Link> 
              </div> 
            </li> 
          ))} 
        </ul> 
      </div> 
    </> 
  ); 
}