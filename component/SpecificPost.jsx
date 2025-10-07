'use client';

import { useEffect, useState } from "react";
import { useIsPost } from '@/context/isPost';
import { fetchSinglePostData } from "@/lib/action";

export default function SpecificPost({ id, initialPost }) {
  const [specificPost, setSpecificPost] = useState(null);
  const [error, setError] = useState(null);
  const { userPost } = useIsPost();

  useEffect(() => {
    async function fetchPost() {
      try {
        setError(null);
        let res;
        if (id > 100) {
          const response = await fetchSinglePostData(id);
          res = response?.posts ?? null;
        } else {
          res = initialPost ?? null;
        }
        setSpecificPost(res);
      } catch (err) {
        console.error("Error fetching post:", err);
        setError("Failed to load post. Please try again.");
      }
    }

    if (id) fetchPost();
  }, [id, userPost]);

  if (error) return <p className="text-red-500">{error}</p>;
  if (!specificPost) return <p>No post found.</p>;

  return (
    <div className="p-4 border rounded mb-1">
      <h1 className="text-[28px] font-bold">
        Title: <span className="text-[25px]">{specificPost.title}</span>
      </h1>
      <p className="text-[19px] font-bold">
        Body: <span className="font-normal">{specificPost.body}</span>
      </p>
    </div>
  );
}
