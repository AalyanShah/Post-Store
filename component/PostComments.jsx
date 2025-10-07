'use client';

import { useEffect, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faUser } from "@fortawesome/free-solid-svg-icons";
import EditPostModal from "./modal/EditModal";
import { useIsPost } from "@/context/isPost";
import { deletCommentData, fetchCommentData } from "@/lib/action";
import { toast } from "react-toastify";
import { useSelector } from "react-redux";
import { usePost } from "@/context/userPost";

export default function Comments({ id, initialPost }) {
  const [comments, setComments] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [editCommentId, seteditCommentId] = useState(null);

  const { setIsPost } = useIsPost();
  const { dbNewComment } = usePost();
  const userData = useSelector((state) => state.userData.user);

  const fetchComments = async () => {
    try {
      const [dbResponse, apiResponse] = await Promise.all([
        fetchCommentData(id),
        initialPost,
      ]);

      const dbComments = dbResponse?.posts || [];
      const apiComments = apiResponse || [];

      setComments([...dbComments, ...apiComments]);
    } catch (error) {
      console.error("Error fetching comments:", error);
      toast.error("Failed to fetch comments. Please try again later.");
    }
  };

  useEffect(() => {
    if (id) fetchComments();
  }, [id, dbNewComment]);

  const handleDelete = async (commentId) => {
    try {
      const result = await deletCommentData(commentId);
      if (result?.success) {
        toast.success("Comment deleted successfully");
        fetchComments();
      } else {
        toast.error(result?.message || "Failed to delete comment");
      }
    } catch (error) {
      console.error("Delete error:", error);
      toast.error("Something went wrong while deleting.");
    }
  };

  const handleModalClose = () => {
    setModalOpen(false);
    fetchComments();
  };

  console.log("User Details:", userData)

  return (
    <div className="p-4 border-1 border-solid rounded">
      {comments.length === 0 ? (
        <p className="text-center text-gray-500 font-semibold">
          No comments to show
        </p>
      ) : (
        <ul>
          {comments.map((comment) => (
            <li
              key={comment.id}
              className="flex gap-3 mb-5 items-center"
            >
              <div className="w-[90%]">
                <div className="flex gap-3 items-center mb-2">
                  <FontAwesomeIcon
                    icon={faUser}
                    className="h-[40px] border-1 border-solid rounded-[50%] p-[5px]"
                  />
                  <div>
                    <h1 className="font-bold">{comment.name}</h1>
                    <p>{comment.email}</p>
                  </div>
                </div>
                <p>Comment: {comment.body}</p>
              </div>
              {userData && userData?.id === comment.userId && (
                <div className="w-[10%] flex flex-col gap-3">
                  <button
                    onClick={() => {
                      setIsPost(false);
                      setModalOpen(true);
                      seteditCommentId(comment.id);
                    }}
                    className="p-[5px] rounded text-white bg-blue-500 hover:bg-blue-800"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(comment.id)}
                    className="p-[5px] rounded text-white bg-red-500 hover:bg-red-800"
                  >
                    Delete
                  </button>
                </div>
              )}
            </li>
          ))}
        </ul>
      )}

      <EditPostModal
        isOpen={modalOpen}
        commentId={editCommentId}
        onClose={handleModalClose}
      />
    </div>
  );
}
