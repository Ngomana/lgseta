"use client";

import { useState } from "react";
import { Filter, List, LayoutGrid, ChevronRight } from 'lucide-react'
import { StatusGroupedTickets } from './board/status.grouped.tickets'
import { TicketList } from '../dashboard/tickets/ticket.ui'


export function TicketsPageUI() {
    const [viewMode, setViewMode] = useState<'list' | 'card'>('card')
    return (
        <div className="flex-1 flex flex-col overflow-hidden">
            {/* Content */}
            <main className="flex-1 overflow-y-auto p-6">
                {/* Controls */}
                <div className="flex justify-between items-center mb-6">
                    <div className="flex items-center space-x-2">
                        <button className="px-4 py-2 rounded-lg border border-gray-200 dark:border-muted flex items-center text-sm font-medium">
                            <Filter className="h-4 w-4 mr-2" />
                            Filter
                        </button>
                        <div className="text-sm text-gray-500 dark:text-white">
                            8 tickets total
                        </div>
                    </div>
                    <div className="flex p-1 rounded-lg">
                        <button
                            className={`px-3 py-1.5 rounded-md text-sm font-medium flex items-center ${viewMode === 'card' ? 'bg-gray-300 dark:bg-muted shadow-sm' : 'text-gray-500 dark:text-white'}`}
                            onClick={() => setViewMode('card')}
                        >
                            <LayoutGrid className="h-4 w-4 mr-2" />
                            Card View
                        </button>
                        <button
                            className={`px-3 py-1.5 rounded-md text-sm font-medium flex items-center ${viewMode === 'list' ? 'bg-gray-300 dark:bg-muted shadow-sm' : 'text-gray-500 dark:text-white'}`}
                            onClick={() => setViewMode('list')}
                        >
                            <List className="h-4 w-4 mr-2" />
                            List View
                        </button>
                    </div>
                </div>
                {/* Tickets */}
                {viewMode === 'card' ? <StatusGroupedTickets /> : <TicketList />}
                {/* Pagination */}
                <div className="mt-6 flex justify-center">
                    <div className="flex items-center space-x-1">
                        <button className="px-3 py-1 rounded-md bg-white dark:bg-muted border border-gray-200 dark:border-muted">
                            1
                        </button>
                        <button className="px-3 py-1 rounded-md text-gray-500 dark:text-white hover:bg-primary dark:hover:bg-secondary">
                            2
                        </button>
                        <button className="px-3 py-1 rounded-md text-gray-500 dark:text-white hover:bg-primary dark:hover:bg-secondary">
                            3
                        </button>
                        <span className="px-2 text-gray-500 dark:text-white">...</span>
                        <button className="px-3 py-1 rounded-md text-gray-500 dark:text-white hover:bg-primary dark:hover:bg-secondary flex items-center">
                            Next
                            <ChevronRight className="h-4 w-4 ml-1" />
                        </button>
                    </div>
                </div>
            </main>
        </div>
    );

}