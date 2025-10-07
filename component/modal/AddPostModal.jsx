"use client";

import { toast } from "react-toastify";
import { useParams } from "next/navigation";
import "./Modal.css";
import { addComment, addPost } from "@/lib/action";
import { useSelector } from "react-redux";
import { useIsPost } from "@/context/isPost";
import { usePost } from "@/context/userPost";

export default function AddPostModal({ isOpen, onClose, setDbNewPosts }) {
  const params = useParams();
  const userData = useSelector((state) => state.userData.user);
  const { isPost } = useIsPost();
  const { setDbNewComment } = usePost();
  const id = isPost ? userData?.id : params?.id;

  if (!isOpen) {
    return <></>;
  }

  const addPostComment = async (formData) => {
    try {
      const response = await (isPost ? 
        addPost(formData) : 
        addComment(formData));

      if (response?.success) {
        toast.success(response.message || "Successfully added!");
        if (isPost) {
          setDbNewPosts(formData);
        } else {
          setDbNewComment(formData);
        }
        onClose?.();
      } else {
        toast.error(response?.message || "Failed to submit");
      }
    } catch (error) {
      console.error("Error while submitting:", error);
      toast.error("Something went wrong. Please try again later.");
    }
  };

  return (
    <div className="dialog-overlay">
      <div className="dialog-box">
        <h2 className="text-[24px] font-bold mb-4">
          Add {isPost ? "Post" : "Comment"}
        </h2>
        <form action={addPostComment}>
          <input type="hidden" name="id" value={id} />
          <input type="hidden" name="isPost" value={isPost} />

          {!isPost && (
            <>
              <input type="hidden" name="userId" value={userData?.id} />
              <input type="hidden" name="name" value={userData?.name} />
              <input type="hidden" name="email" value={userData?.email} />
            </>
          )}

          {isPost && (
            <div className="mb-4">
              <label className="block mb-2">Title</label>
              <input
                name="title"
                type="text"
                required
                className="w-full p-2 border rounded"
              />
            </div>
          )}

          <div className="mb-4">
            <label className="block mb-2">Body</label>
            <textarea
              name="body"
              required
              className="w-full p-2 border rounded"
              rows="4"
            ></textarea>
          </div>

          <button type="submit" className="bg-blue-500 text-white p-2 rounded">
            Submit
          </button>
          <button
            type="button"
            onClick={onClose}
            className="bg-gray-500 text-white p-2 rounded ml-[10px]"
          >
            Close
          </button>
        </form>
      </div>
    </div>
  );
}
