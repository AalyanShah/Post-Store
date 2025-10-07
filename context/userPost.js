"use client";

import { createContext, useContext, useState } from "react";

const IsPostContext = createContext();

export function IsPostContentProvider({ children }) {

    const [userPost, setUserPost] = useState(false);
    const [postId, setPostId] = useState(0);
    const [dbNewComment, setDbNewComment] = useState([]);

    return (
        <IsPostContext.Provider value={{ userPost, postId, dbNewComment, setUserPost, setPostId, setDbNewComment }}>
            {children}
        </IsPostContext.Provider>
    );
}

export function usePost() {
    return useContext(IsPostContext);
}
