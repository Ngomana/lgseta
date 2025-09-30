export function formatDate(dateString: Date): string {
  const date = new Date(dateString);
  return date.toLocaleDateString("en-ZA", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}
