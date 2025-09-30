import TicketModal from "../_components/dashboard/tickets/ticket.modal.ui";
import TicketDashboardUI from "../_components/dashboard/tickets/ticket.dashboard.ui";
import CommentCardUI from "../_components/comments/comment.card.ui";
import { api } from "../../trpc/server.trpc";

export const revalidate = 0; // Disable caching, always fetch fresh data

export default async function DashboardPage() {

  const [userTickets, recentUserComment, allComments] = await Promise.all([
    api.ticket.fetchTicketsByUserId(),
    api.comment.fetchUserComments(),
    api.comment.fetchComments()
  ]);

  return (
    <div className="h-full ">
      <div className="flex items-center justify-between mx-auto p-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
            Dashboard
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            View and manage your support tickets and activities
          </p>
        </div>
        <TicketModal />
      </div>
      {/** Ticket Dashboard UI */}
      <TicketDashboardUI tickets={userTickets.data || []} />

      {/** Recent Activity */}
      <CommentCardUI 
        comments={(recentUserComment.data || [])}
        tickets={userTickets.data || []} 
        allComments={(allComments.data || []).map(comment => ({
          ...comment,
          author_name: String(comment.author_name || ''),
          created_at: comment.created_at.toISOString(),
          updated_at: comment.updated_at.toISOString()
        }))} 
      />
    </div>
  );
}
