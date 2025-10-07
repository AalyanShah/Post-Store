"use client";

import { toast } from "react-toastify";
import { useParams } from "next/navigation";
import "./Modal.css";
import { editComment, editPost } from "@/lib/action";
import { useIsPost } from "@/context/isPost";
import { useSelector } from "react-redux";

export default function EditPostModal({ isOpen, onClose, commentId, setDbEditPosts }) {
  const params = useParams();
  const userData = useSelector((state) => state.userData.user);
  const { isPost } = useIsPost();
  const id = isPost ? userData?.id : params?.id;

  if (!isOpen) return null;

  const editPostComment = async (formData) => {
    try {
      const response = await (isPost ?
        editPost(formData) :
        editComment(formData));

      if (response?.success) {
        toast.success(response.message || "Successfully added!");
        isPost && setDbEditPosts(formData);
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
          {isPost ? "Edit Post" : "Edit Comment"}
        </h2>
        <form action={editPostComment}>
          <input type="hidden" name="id" value={commentId} />
          {isPost && (
            <div className="mb-4">
              <label className="block mb-2">Title</label>
              <input
                name="title"
                required
                type="text"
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
