import TicketsPage from "../../_components/tickets/ticket.page";
import { api } from "../../../trpc/server.trpc";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export const revalidate = 0; // Disable caching, always fetch fresh data

export default async function TicketManagement() {
    //get user id from cookies
    const cookieStore = await cookies();
    const accessToken = cookieStore.get("access_token")?.value || "";
    if (!accessToken) {
        console.log("no access token");
        redirect("/"); // Redirect to login if no access token
        
    }

    //api calls 
    const [tickets, comments, user] = await Promise.all([
        api.ticket.fetchAlltickets(),
        api.comment.fetchComments(),
        api.user.fetchUser(),
    ]);

    return (
        <div className="px-6 py-4">
            <TicketsPage
                tickets={tickets.data || []}
                comments={(comments.data || []).map(comment => ({
                    ...comment,
                    author_name: String(comment.author_name || ''),
                    created_at: comment.created_at.toISOString(),
                    updated_at: comment.updated_at.toISOString()
                }))}
                currentUser={user.data || null}  
            />
        </div>
    )
}