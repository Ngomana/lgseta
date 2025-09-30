"use client";

import { GetCommentDetails } from "@athlon/types";
import { apiClient } from "../providers.tanstack";
import { useEffect } from "react";

export default function AllUserCommentProvider({
  children,
}: {
  children: (props: { comment: GetCommentDetails[] }) => React.ReactNode;
}) {
  const {
    data: comments,
    isLoading,
    isError,
  } = apiClient.comment.fetchComments.useQuery();

  if (isLoading)
    return (
      <div className="">
        <div className="border bg-muted/50 rounded-md p-10 w-full mt-2"></div>
      </div>
    );

  if (isError) {
    console.error("Error fetching comments:", isError);
    return <div>Error loading comments</div>;
  }

  const safeComments = comments?.data?.map(comment => ({
    ...comment,
    author_name: String(comment.author_name || ''),
    author_role: comment.author_role as string,
    created_at: comment.created_at?.toISOString(),
    updated_at: comment.updated_at?.toISOString(),
  })) || [];

  if (!comments) return <div>No comments available</div>;

  return <>{children({ comment: safeComments })}</>;
}
