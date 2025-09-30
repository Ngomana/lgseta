import Dashboard from "../_components/dashboard/dashboard";
import { api } from "../../trpc/server.trpc";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export const revalidate = 0; // Disable caching, always fetch fresh data

export default async function DashboardPage() {
  //get user id from cookies
  const cookieStore = await cookies();
  const access_token = cookieStore.get("access_token")?.value || "";
  if (!access_token) {
    redirect("/"); // Redirect to login if no access token
  }

  //api calls
  const [tickets, comments, users] = await Promise.all([
    api.ticket.fetchTicketsByUserId(),
    api.comment.fetchComments(),
    api.user.fetchUser(),
    //api.report.fetchReports()
  ]);
  return (
    <div className="px-6 py-4">
     <Dashboard />
    </div>
  );
}
