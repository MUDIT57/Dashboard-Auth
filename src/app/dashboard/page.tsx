"use client";
import { useEffect, useState } from "react";
import { Comment } from "../../types/dashboard";
import CommentItem from "./commentsList";
import { useSelector, useDispatch } from "react-redux";
import { storeComments } from "@/features/comments/commentsSlice";

// async function fetchComments(): Promise<Comment[]> {

// const totalComments = await fetch("https://dummyjson.com/comments")
//   .then((res) => res.json())
//   .then((res) => {console.log("finished"); return res.total;})
// const response = await fetch(
//   `https://dummyjson.com/comments?limit=${totalComments}`
// ).then((res) => res.json());

// return response.comments;
// }

export default function CommentsList() {
  // const [comments, setCommnets] = useState<Comment[]>([]);
  const comments = useSelector((state: any) => state.comments.value);
  const dispatch = useDispatch();

  useEffect(() => {
    async function run() {
      const totalComments: number = await fetch(
        "https://dummyjson.com/comments"
      )
        .then((res) => res.json())
        .then((res) => res.total);
      const response = await fetch(
        `https://dummyjson.com/comments?limit=${totalComments}`
      ).then((res) => res.json());
      // setCommnets(response.comments);
      dispatch(storeComments(response.comments));
    }
    if (comments.length === 0) run();
  }, []);
  // const comments = await fetchComments();
  return <CommentItem comments={comments} />;
}
