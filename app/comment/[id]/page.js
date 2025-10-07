import AddCommentButton from "@/component/AddCommentButton";
import SpecificPost from "@/component/SpecificPost";
import Comments from "@/component/PostComments";

export default async function CommentPage({ params }) {
  const { id: postId } = await params;

  if (!postId) {
    return (
      <div className="p-5 pb-20 text-red-600">
        Post ID is missing. Unable to load post details.
      </div>
    );
  }

  try {

    let post;
    let comments;
    if (postId <= 100) {
      const postResponse = await fetch(
        `${process.env.NEXT_PUBLIC_POST_API_KEY}/${postId}`
      );

      if (!postResponse.ok) {
        throw new Error(`Failed to fetch post. Status: ${postResponse.status}`);
      }

      const commentsResponse = await fetch(
        `${process.env.NEXT_PUBLIC_POST_API_KEY}/${postId}/comments`
      );

      if (!commentsResponse.ok) {
        throw new Error(`Failed to fetch comments. Status: ${commentsResponse.status}`);
      }
      post = await postResponse.json();
      comments = await commentsResponse.json();
    }
    
    return (
      <div className="p-5 pb-20">
        <div className="flex justify-between items-center mb-5">
          <h1 className="text-3xl font-bold">Post Details {postId}</h1>
          <AddCommentButton postId={postId} />
        </div>

        <SpecificPost id={postId} initialPost={post} />
        <Comments id={postId} initialPost={comments} />
      </div>
    );
  } catch (error) {
    console.error("Error loading post or comments:", error);

    return (
      <div className="p-5 pb-20 text-red-600">
        Failed to load post details. Please try again later.
      </div>
    );
  }
}
