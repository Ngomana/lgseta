"use client";

interface TimeAgoProps{
    dateInput: string | Date,
}

export default function TimeAgo({dateInput,}: TimeAgoProps): string {
  const now = new Date();
  const date = typeof dateInput === "string" ? new Date(dateInput) : dateInput;
  const diff = Math.floor((now.getTime() - date.getTime()) / 1000); // in seconds

  if (diff < 60) return "Just now";
  if (diff < 120) return "A minute ago";
  if (diff < 3600) return `${Math.floor(diff / 60)} minutes ago`;
  if (diff < 7200) return "An hour ago";
  if (diff < 86400) return `${Math.floor(diff / 3600)} hours ago`;
  if (diff < 172800) return "A day ago";
  if (diff < 604800) return `${Math.floor(diff / 86400)} days ago`;
  if (diff < 1209600) return "A week ago";
  if (diff < 2419200) return `${Math.floor(diff / 604800)} weeks ago`;
  if (diff < 4838400) return "A month ago";
  return `${Math.floor(diff / 2592000)} months ago`;
}
