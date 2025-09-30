import {TicketsPageUI} from "../../_components/tickets/ticket.page";
import { api } from "../../../trpc/server.trpc";
import { cookies } from "next/headers";
import { getSession } from "@athlon/auth";
import TicketModal from "../../_components/dashboard/tickets/ticket.modal.ui";

export default async function MyTicketsPage() {

  //api calls to fetch tickets by user id
  const [allUserTickets, AllUserComments, recentUserComment] = await Promise.all([
    api.ticket.fetchTicketsByUserId(),
    api.comment.fetchComments(),
    api.comment.fetchUserComments()
  ]);

  return (
    <div className="">
      <div className="flex items-center justify-between mx-auto p-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
            My Tickets
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            View and manage your support tickets and activities
          </p>
        </div>
        <TicketModal />
      </div>
      <TicketsPageUI />
    </div>

  );
}
