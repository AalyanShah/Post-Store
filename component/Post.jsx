"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import AddPostModal from "./modal/AddPostModal";
import EditPostModal from "./modal/EditModal";
import { useIsPost } from "@/context/isPost";
import { fetchPostData, deletePostData } from "@/lib/action";
import { toast } from "react-toastify";
import { useSelector } from "react-redux";

export default function Post({ initialPosts }) {
  const [dbPosts, setDbPosts] = useState([]);
  const [dbNewPosts, setDbNewPosts] = useState([]);
  const [dbEditPosts, setDbEditPosts] = useState([]);
  const [editPostId, seteditPostId] = useState(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  const { setIsPost, setPostId } = useIsPost();
  const userData = useSelector((state) => state.userData.user);

  useEffect(() => {
    async function fetchUserPosts() {
      try {
        if (userData?.id) {
          const res = await fetchPostData(userData.id);
          setDbPosts(res?.posts || []);
        } else {
          setDbPosts([]);
        }
      } catch (error) {
        console.error("Error fetching posts:", error);
        toast.error("Failed to load posts.");
        setDbPosts([]);
      }
    }
    fetchUserPosts();
    console.log(dbNewPosts);
  }, [userData?.id, dbNewPosts, dbEditPosts]);

  const handleAddPost = () => {
    if (!userData?.id) {
      toast.error("You must be logged in to add a post!");
      return;
    }
    setIsPost(true);
    setIsAddModalOpen(true);
  };

  const handleEditPost = (postId) => {
    setIsPost(true);
    seteditPostId(postId);
    setIsEditModalOpen(true);
  };

  const handleDelete = async (postId) => {
    try {
      const response = await deletePostData(postId);

      if (response.success) {
        setDbPosts((prev) => prev.filter((post) => post.id !== postId));
        toast.success("Post deleted successfully.");
      } else {
        toast.error(`${response.message || "Failed to delete post."}`);
      }
    } catch (error) {
      console.error("Error deleting post:", error);
      toast.error("Failed to delete post.");
    }
  };

  const renderPosts = (posts, label) => (
    <>
      {label && <h2 className="text-xl font-semibold mt-6 mb-2">{label}</h2>}
      {posts.length === 0 ? (
        <li className="p-4 border border-gray-300 rounded text-gray-600">
          No {label ? label.toLowerCase() : "posts"} available.
        </li>
      ) : (
        posts.map((post) => (
          <li
            key={post.id}
            className="flex gap-5 justify-between p-4 border border-gray-300 rounded"
          >
            <div>
              <div className="text-lg font-bold">{post.title}</div>
              <div>
                {post.body.length > 100
                  ? post.body.slice(0, 100) + "..."
                  : post.body}
              </div>
            </div>

            <div className="flex gap-2">
              <Link
                href={`/comment/${post.id}`}
                onClick={() => setPostId(post.id)}
                className="bg-red-500 p-3 rounded text-white"
              >
                View Comment
              </Link>

              {post.userId === userData?.id && (
                <>
                  <button
                    onClick={() => handleEditPost(post.id)}
                    className="p-[10px] rounded text-white bg-blue-500 hover:bg-blue-800"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(post.id)}
                    className="p-[10px] rounded text-white bg-green-500 hover:bg-red-800"
                  >
                    Delete
                  </button>
                </>
              )}
            </div>
          </li>
        ))
      )}
    </>
  );

  return (
    <>
      <div className="mb-5 flex justify-between items-center">
        <h1 className="text-3xl font-bold">These are the list of the posts:</h1>
        <button
          onClick={handleAddPost}
          className="p-[10px] rounded text-white bg-black hover:cursor-pointer"
        >
          + Add Post
        </button>
      </div>

      <AddPostModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        setDbNewPosts={setDbNewPosts}
      />

      <EditPostModal
        isOpen={isEditModalOpen}
        commentId={editPostId}
        setDbEditPosts={setDbEditPosts}
        onClose={() => setIsEditModalOpen(false)}
      />

      <ul className="flex flex-col gap-2">
        {userData && renderPosts(dbPosts, "User Posts")}
        {renderPosts(Array.isArray(initialPosts) ? initialPosts : [], "All Posts")}
      </ul>
    </>
  );
}
