"use client";

import {
  Avatar,
  AvatarFallback,
  AvatarImage,
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@athlon/ui";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { GetCommentDetails, GetTicketDetails } from "@athlon/types";
import "boxicons/css/boxicons.min.css";
import { Calendar, DotIcon, Hourglass, UserCog2Icon } from "lucide-react";
import Pagination from "../utils/pagination.ui";
import KnowledgeQuickTips from "../knowledge/knowledge.tips.ui";
import TicketViewSheet from "../dashboard/tickets/ticket.view.ui";
import InitialProvider from "../utils/initial.provider";
import { useState } from "react";

export default function CommentList({
  allComments,
  comments,
  tickets,
}: {
  allComments: GetCommentDetails[];
  comments: GetCommentDetails[];
  tickets: GetTicketDetails[];
}) {
  const queryClient = useQueryClient();
  const [open, setOpen] = useState(false);

  const [safeComments, setSafeComments] = useState<GetCommentDetails[]>(comments);

  const itemsPerPage = 2;
  const { data: currentPage = 0 } = useQuery({
    queryKey: ["commentListPage"],
    queryFn: () => 0,
    initialData: 0,
  });

  const setCurrentPage = (updater: (prevPage: number) => number) =>
    queryClient.setQueryData<number>(["commentListPage"], (old = 0) =>
      updater(old)
    );

  const totalPages = Math.ceil(safeComments.length / itemsPerPage);
  const pagedComments = safeComments.slice(
    currentPage * itemsPerPage,
    (currentPage + 1) * itemsPerPage
  );

  //map the ticke_id from tickets
  const ticketMap = new Map(tickets.map((t) => [t.id, t]));

  return (
    <div className=" grid gap-4 md:grid-cols-2 lg:grid-cols-2 p-6">
      <Card>
        <CardHeader className="border-b mx-3 mb-4 flex flex-row items-center justify-between space-y-0 pb-4">
          <Hourglass />
          <CardTitle className="text-lg font-semibold mb-3 text-gray-900 dark:text-gray-100">
            Recent Activity
          </CardTitle>
        </CardHeader>

        <CardContent>
          <ul className="space-y-3 text-sm text-gray-700 dark:text-gray-300">
            {pagedComments.map((comment) => {
              const ticket = ticketMap.get(comment.ticket_id);
              return (
                <Card key={comment.id} className="p-6">
                  <li className="border-b pb-3 last:border-0">
                    <div className="">
                      <div className="flex flex-row items-center space-x-2">
                        <UserCog2Icon />
                        <strong className="text-lg text-gray-900 dark:text-gray-100">
                          {ticket?.title}
                        </strong>
                        <DotIcon />
                        {ticket?.subcategory}
                      </div>
                    </div>
                    <div className="flex flex-row items-center space-x-1 mt-4">
                      <span className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400">
                        <Calendar className="text-orange-300" />
                        {comment.created_at}
                      </span>
                      <DotIcon />
                      <div className="flex items-center gap-2">
                        <strong className="bg-transparent text-xs border border-gray-100 dark:border-gray-600 rounded p-1">
                          {ticket?.status}
                        </strong>

                        <strong className="bg-transparent text-xs border border-gray-100 dark:border-gray-600 rounded p-1">
                          {ticket?.priority}
                        </strong>
                      </div>
                    </div>
                    <div className="flex gap-4 items-center rounded-lg border p-3 shadow-sm hover:shadow-md transition-shadow duration-200 mt-4">
                      <Avatar>
                        <AvatarImage src="/avatars.me.jbg" alt="@you" />
                        <AvatarFallback>
                          {<InitialProvider user={ticket?.title!} />}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex items-center gap-6">
                        <p>{comment.content}</p>
                      </div>
                    </div>
                    <div className="flex flex-row-reverse items-center">
                          <TicketViewSheet
                            open={open}
                            setOpen={setOpen}
                            ticket={ticket!}
                            comments={allComments}
                            trigger={
                              <Button className="mt-2" variant="outline">
                                View Details
                              </Button>
                            }
                          />
                    </div>
                  </li>
                </Card>
              );
            })}
          </ul>

          <div className="flex justify-between items-center mt-4">
            <Pagination
              currentPage={currentPage + 1}
              totalPages={totalPages}
              onPageChange={(page) => setCurrentPage(() => page - 1)}
            />
          </div>
        </CardContent>
      </Card>

      <KnowledgeQuickTips />
    </div>
  );
}

//comment provider
