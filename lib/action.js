'use server';

import { LoginData, checkLoginCredentials } from "./loginData";
import { savingPost, fetchingPost, fetchingSpecificPost, deletingSpecificPost, updatingPost } from "./savePost";
import { savingComment, updatingComment, fetchingComment, deletingComment } from "./saveComment";

//  Signup
export async function signupDetails({ name, email, password, confirmPassword }) {
    try {
        const data = { name, email, password, confirmPassword };
        await LoginData(data);
        return { success: true, message: "Signup successful" };
    } catch (error) {
        console.error("Error in signupDetails:", error);
        return { success: false, message: "Signup failed", error: error.message };
    }
}

//  Login
export async function loginDetails({ email, password }) {
    try {
        const data = { email, password };
        const user = await checkLoginCredentials(data);

        if (user) {
            return { success: true, user };
        } else {
            return { success: false, message: "Invalid email or password" };
        }
    } catch (error) {
        console.error("Error in loginDetails:", error);
        return { success: false, message: "Login failed", error: error.message };
    }
}

//  Fetch all posts
export async function fetchPostData(userId) {
    try {
        const posts = await fetchingPost({ userId });
        return { success: true, posts };
    } catch (error) {
        console.error("Error in fetchingPostData:", error);
        return { success: false, message: "Failed to fetch posts", error: error.message };
    }
}

//  Fetch single post
export async function fetchSinglePostData(id) {
    try {
        const posts = await fetchingSpecificPost({ id });
        return { success: true, posts };
    } catch (error) {
        console.error("Error in fetchSinglePostData:", error);
        return { success: false, message: "Failed to fetch post", error: error.message };
    }
}

//  Add new post
export async function addPost(formData) {
    try {
        const data = {
            userId: formData.get('id'),
            title: formData.get('title'),
            body: formData.get('body')
        };
        await savingPost(data);
        return { success: true, message: "Post added successfully" };
    } catch (error) {
        console.error("Error in addPost:", error);
        return { success: false, message: "Failed to add post", error: error.message };
    }
}

//  Delete post
export async function deletePostData(id) {
    try {
        console.log("typeof id:", typeof id, "value:", id); // should show number
        const result = await deletingSpecificPost(id); // pass id directly
        return { success: true, result };
    } catch (error) {
        console.error("Error in deletePostData:", error);
        return { success: false, message: "Failed to delete post", error: error.message };
    }
}

//  Edit post
export async function editPost(formData) {
    try {
        const data = {
            id: formData.get('id'),
            title: formData.get('title'),
            body: formData.get('body')
        };
        await updatingPost(data);
        return { success: true, message: "Post edited successfully" };
    } catch (error) {
        console.error("Error in editComment:", error);
        return { success: false, message: "Failed to edit comment", error: error.message };
    }
}

//  Add new comment
export async function addComment(formData) {
    try {
        const data = {
            postId: formData.get('id'),
            userId: formData.get('userId'),
            name: formData.get('name'),
            email: formData.get('email'),
            body: formData.get('body')
        };
        await savingComment(data);
        return { success: true, message: "Comment added successfully" };
    } catch (error) {
        console.error("Error in addComment:", error);
        return { success: false, message: "Failed to add comment", error: error.message };
    }
}

//  Edit comment
export async function editComment(formData) {
    try {
        const data = {
            id: formData.get('id'),
            body: formData.get('body')
        };
        await updatingComment(data);
        return { success: true, message: "Comment edited successfully" };
    } catch (error) {
        console.error("Error in editComment:", error);
        return { success: false, message: "Failed to edit comment", error: error.message };
    }
}

//  Fetch comments
export async function fetchCommentData(postId) {
    try {
        const posts = await fetchingComment({ postId });
        return { success: true, posts };
    } catch (error) {
        console.error("Error in fetchCommentData:", error);
        return { success: false, message: "Failed to fetch comments", error: error.message };
    }
}

//  Delete comment
export async function deletCommentData(id) {
    try {
        const posts = await deletingComment({ id });
        return { success: true, posts };
    } catch (error) {
        console.error("Error in deletCommentData:", error);
        return { success: false, message: "Failed to delete comment", error: error.message };
    }
}
