"use client";

import React, { useState } from 'react'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@athlon/ui'
import { TicketsTable } from './list/ticket.table'
import { TicketsBoard } from './board/ticket.board'
import { Button } from '@athlon/ui'
import { PlusIcon } from 'lucide-react'
import { TicketModal } from './dialog/create.ticket.dialog'
import { GetCommentDetails, GetTicketDetails } from '@athlon/types';

export default function TicketsPage({ tickets, comments, currentUser }: { tickets: GetTicketDetails[], comments: GetCommentDetails[], currentUser: any }) {
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false)
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
            Tickets
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Manage and track all support tickets across your organization
          </p>
        </div>
        <TicketModal />
      </div>
      <Tabs defaultValue="list" className="w-full">
        <TabsList>
          <TabsTrigger value="list">List</TabsTrigger>
          <TabsTrigger value="board">Board</TabsTrigger>
        </TabsList>
        <TabsContent value="list" className="mt-4">
          <TicketsTable tickets={tickets} comments={comments} />
        </TabsContent>
        <TabsContent value="board" className="mt-4">
          <TicketsBoard initialTickets={tickets} initialComments={comments} users={currentUser} />
        </TabsContent>
      </Tabs>

    </div>
  )
}
