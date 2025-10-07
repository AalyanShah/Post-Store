import Post from "@/component/Post";

export default async function Page() {
  try {
    const response = await fetch(process.env.NEXT_PUBLIC_POST_API_KEY);

    if (!response.ok) {
      throw new Error(`Failed to fetch posts. Status: ${response.status}`);
    }

    const posts = await response.json();

    return (
      <div className="p-5 pb-20">
        <Post initialPosts={posts} />
      </div>
    );
  } catch (error) {
    console.error("Error fetching posts:", error);

    return (
      <div className="p-5 pb-20 text-red-600">
        ⚠️ Failed to load posts. Please try again later.
      </div>
    );
  }
}
