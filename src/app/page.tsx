import { redirect } from "next/navigation";

export default function Home() {
  // server-side redirect to /post so the site root opens the posts page
  redirect("/post");
}
