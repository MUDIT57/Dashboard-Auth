"use server";

import { revalidatePath } from "next/cache";
import { Comment } from "../../types/dashboard";

export async function deleteComment(commentId: number): Promise<{
  success: boolean;
  message: string;
  obj?: Comment;
  error?: string;
}> {
  try {
    const response = await fetch(
      `https://dummyjson.com/comments/${commentId}`,
      {
        method: "DELETE",
      }
    );
    if (!response.ok) throw new Error("Failed to Delete");
    revalidatePath("/dashboard");
    const data = await response.json();
    return { success: true, message: "Comment Deleted", obj: data };
  } catch (error: any) {
    return {
      success: false,
      message: "Comment not Deleted",
      error: error.message,
    };
  }
}

export async function updateComment(
  commentId: number,
  newBody: string
): Promise<{
  success: boolean;
  message: string;
  obj?: Comment;
  error?: string;
}> {
  try {
    const response = await fetch(
      `https://dummyjson.com/comments/${commentId}`,
      {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ body: newBody }),
      }
    );
    if (!response.ok) throw new Error("Failed to Update");
    revalidatePath("/dashboard");
    const data = await response.json();
    return { success: true, message: "Comment Updated", obj: data };
  } catch (error: any) {
    return {
      success: false,
      message: "Comment not Updated",
      error: error.message,
    };
  }
}

export async function addComment(
  userId: number,
  newBody: string,
  postId: number
): Promise<{
  success: boolean;
  message: string;
  obj?: Comment;
  error?: string;
}> {
  try {
    const response = await fetch(`https://dummyjson.com/comments/add`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ body: newBody, postId: postId, userId: userId }),
    });
    if (!response.ok) throw new Error("Failed to Add");
    revalidatePath("/dashboard");
    const data = await response.json();
    return { success: true, message: "Comment Added", obj: data };
  } catch (error: any) {
    return {
      success: false,
      message: "Comment not Added",
      error: error.message,
    };
  }
}
