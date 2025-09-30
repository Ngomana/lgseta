"use client";
import { GetCommentDetails, GetTicketDetails } from "@athlon/types";
import CommentList from "./comments.list.ui";

export default function CommentCardUI({ comments: comment, tickets, allComments }: { comments: GetCommentDetails[], tickets: GetTicketDetails[], allComments: GetCommentDetails[] }) {
  return (
    <>
      <CommentList comments={comment} tickets={tickets} allComments={allComments} />
    </>
  );
}
