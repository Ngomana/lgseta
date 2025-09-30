"use client";

import React, { useState, useMemo } from 'react';
import { GetTicketDetails, GetCommentDetails } from '@athlon/types';
import {
  ArrowDownIcon,
  ArrowUpIcon,
  ChevronDownIcon,
  FilterIcon,
  MoreHorizontalIcon,
  ClockIcon,
  AlertCircleIcon,
} from 'lucide-react';
import { Badge } from '@athlon/ui';
import { Button } from '@athlon/ui';
import { Avatar, AvatarFallback, AvatarImage } from '@athlon/ui';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@athlon/ui';
import { TicketDetails } from '../view/ticket.details';

type SortDirection = 'asc' | 'desc';
type SortColumn = 'id' | 'title' | 'priority' | 'status' | 'created_at' | 'category';

interface TicketsTableProps {
  tickets: GetTicketDetails[];
  comments: GetCommentDetails[];
}

export function TicketsTable({ tickets, comments }: TicketsTableProps) {
  const [selectedTicket, setSelectedTicket] = useState<string | null>(null);
  const [sortColumn, setSortColumn] = useState<SortColumn>('created_at');
  const [sortDirection, setSortDirection] = useState<SortDirection>('desc');

  const handleSort = (column: SortColumn) => {
    if (sortColumn === column) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortColumn(column);
      setSortDirection('asc');
    }
  };

  const getSortIcon = (column: SortColumn) => {
    if (sortColumn !== column) return null;
    return sortDirection === 'asc' ? (
      <ArrowUpIcon className="ml-2 h-4 w-4" />
    ) : (
      <ArrowDownIcon className="ml-2 h-4 w-4" />
    );
  };

  // Priority badge variant
  const getPriorityVariant = (priority: string) => {
    switch (priority) {
      case 'Urgent':
      case 'High':
        return 'destructive';
      case 'Medium':
        return 'secondary';
      case 'Low':
      default:
        return 'default';
    }
  };

  // Status badge variant
  const getStatusVariant = (status: string) => {
    switch (status) {
      case 'Open':
        return 'default';
      case 'In Progress':
        return 'destructive';
      case 'Pending':
        return 'secondary';
      case 'Resolved':
        return 'default';
      case 'Closed':
        return 'secondary';
      default:
        return 'secondary';
    }
  };

  // Calculate SLA status
  const getSLAStatus = (ticket: GetTicketDetails) => {
    const createdAt = new Date(ticket.created_at);
    const now = new Date();
    const hoursElapsed = (now.getTime() - createdAt.getTime()) / (1000 * 60 * 60);
    
    // Simple SLA calculation based on priority
    const slaHours = ticket.priority === 'Urgent' ? 1 : 
                    ticket.priority === 'High' ? 4 : 
                    ticket.priority === 'Medium' ? 8 : 24;
    
    if (hoursElapsed > slaHours) {
      return { status: 'breached', display: 'Overdue' };
    }
    
    const timeLeft = Math.ceil(slaHours - hoursElapsed);
    return { status: 'ok', display: `${timeLeft}h left` };
  };

  // Format date helper
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  // Sort tickets based on current sort settings
  const sortedTickets = useMemo(() => {
    return [...tickets].sort((a, b) => {
      let aValue: any;
      let bValue: any;

      switch (sortColumn) {
        case 'id':
          aValue = a.id || 0;
          bValue = b.id || 0;
          break;
        case 'title':
          aValue = a.title || '';
          bValue = b.title || '';
          break;
        case 'priority':
          aValue = a.priority || '';
          bValue = b.priority || '';
          break;
        case 'status':
          aValue = a.status || '';
          bValue = b.status || '';
          break;
        case 'category':
          aValue = a.category || '';
          bValue = b.category || '';
          break;
        case 'created_at':
          aValue = new Date(a.created_at).getTime();
          bValue = new Date(b.created_at).getTime();
          break;
        default:
          aValue = a.created_at;
          bValue = b.created_at;
      }

      const direction = sortDirection === 'asc' ? 1 : -1;

      if (typeof aValue === 'string' && typeof bValue === 'string') {
        return aValue.localeCompare(bValue) * direction;
      }

      if (aValue < bValue) return -1 * direction;
      if (aValue > bValue) return 1 * direction;
      return 0;
    });
  }, [tickets, sortColumn, sortDirection]);

  return (
    <>
      <div className="flex items-center justify-between mb-4">
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <FilterIcon className="mr-2 h-4 w-4" />
            Filter
            <ChevronDownIcon className="ml-2 h-4 w-4" />
          </Button>
        </div>
        <div className="text-sm text-slate-500 dark:text-white">
          Showing {sortedTickets.length} tickets
        </div>
      </div>

      <div className="rounded-md border dark:border ">
        <div className="overflow-x-auto">
          <table className="w-full divide-y divide-slate-200 dark:divide-muted">
            <thead className="bg-slate-50 dark:bg-muted">
              <tr>
                <th
                  className="px-4 py-3 text-left text-sm font-medium text-slate-500 dark:text-white cursor-pointer"
                  onClick={() => handleSort('id')}
                >
                  <div className="flex items-center">
                    ID {getSortIcon('id')}
                  </div>
                </th>
                <th
                  className="px-4 py-3 text-left text-sm font-medium text-slate-500 dark:text-white cursor-pointer"
                  onClick={() => handleSort('title')}
                >
                  <div className="flex items-center">
                    Title {getSortIcon('title')}
                  </div>
                </th>
                <th className="px-4 py-3 text-left text-sm font-medium text-slate-500 dark:text-white">
                  Requester
                </th>
                <th
                  className="px-4 py-3 text-left text-sm font-medium text-slate-500 dark:text-white cursor-pointer"
                  onClick={() => handleSort('category')}
                >
                  <div className="flex items-center">
                    Category {getSortIcon('category')}
                  </div>
                </th>
                <th
                  className="px-4 py-3 text-left text-sm font-medium text-slate-500 dark:text-white cursor-pointer"
                  onClick={() => handleSort('priority')}
                >
                  <div className="flex items-center">
                    Priority {getSortIcon('priority')}
                  </div>
                </th>
                <th
                  className="px-4 py-3 text-left text-sm font-medium text-slate-500 dark:text-white cursor-pointer"
                  onClick={() => handleSort('status')}
                >
                  <div className="flex items-center">
                    Status {getSortIcon('status')}
                  </div>
                </th>
                <th className="px-4 py-3 text-left text-sm font-medium text-slate-500 dark:text-white">
                  Assigned To
                </th>
                <th className="px-4 py-3 text-left text-sm font-medium text-slate-500 dark:text-white">
                  SLA
                </th>
                <th
                  className="px-4 py-3 text-left text-sm font-medium text-slate-500 dark:text-white cursor-pointer"
                  onClick={() => handleSort('created_at')}
                >
                  <div className="flex items-center">
                    Created {getSortIcon('created_at')}
                  </div>
                </th>
                <th className="px-4 py-3 text-right text-sm font-medium text-slate-500 dark:text-white">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-muted">
              {sortedTickets.map((ticket) => {
                const slaStatus = getSLAStatus(ticket);
                
                return (
                  <tr
                    key={ticket.id}
                    className="hover:bg-slate-50 dark:hover:bg-muted-foreground cursor-pointer"
                    onClick={() => setSelectedTicket(ticket.id?.toString() || '')}
                  >
                    <td className="px-4 py-3 text-sm text-slate-500 dark:text-white">
                      #{ticket.ticketNumber || ticket.id}
                    </td>
                    <td className="px-4 py-3 text-sm font-medium text-slate-900 dark:text-white">
                      {ticket.title}
                    </td>
                    <td className="px-4 py-3 text-sm text-slate-700 dark:text-slate-300">
                      <div className="flex items-center">
                        <Avatar className="h-6 w-6 mr-2">
                          <AvatarFallback>
                            U
                          </AvatarFallback>
                        </Avatar>
                        <span>{ticket.requestor_name || 'Unknown'}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-sm text-slate-500 dark:text-white">
                      {ticket.category || 'Uncategorized'}
                    </td>
                    <td className="px-4 py-3 text-sm">
                      <Badge
                        variant={getPriorityVariant(ticket.priority || 'Low')}
                        className="px-2 py-0.5"
                      >
                        {ticket.priority || 'Low'}
                      </Badge>
                    </td>
                    <td className="px-4 py-3 text-sm">
                      <Badge
                        variant={getStatusVariant(ticket.status || 'Open')}
                        className="px-2 py-0.5"
                      >
                        {ticket.status || 'Open'}
                      </Badge>
                    </td>
                    <td className="px-4 py-3 text-sm text-slate-700 dark:text-slate-300">
                      {ticket.assigned_to ? (
                        <div className="flex items-center">
                          <Avatar className="h-6 w-6 mr-2">
                            <AvatarFallback>
                              {ticket.assigned_to.charAt(0).toUpperCase()}
                            </AvatarFallback>
                          </Avatar>
                          <span>{ticket.assigned_to}</span>
                        </div>
                      ) : (
                        <span className="text-white dark:text-slate-500">
                          Unassigned
                        </span>
                      )}
                    </td>
                    <td className="px-4 py-3 text-sm">
                      <div className="flex items-center">
                        {slaStatus.status === 'breached' ? (
                          <>
                            <AlertCircleIcon className="h-3 w-3 mr-1 text-red-500" />
                            <Badge variant="destructive" className="px-2 py-0.5">
                              {slaStatus.display}
                            </Badge>
                          </>
                        ) : (
                          <>
                            <ClockIcon className="h-3 w-3 mr-1 text-green-500" />
                            <Badge variant="default" className="px-2 py-0.5">
                              {slaStatus.display}
                            </Badge>
                          </>
                        )}
                      </div>
                    </td>
                    <td className="px-4 py-3 text-sm text-slate-500 dark:text-white">
                      {formatDate(ticket.created_at)}
                    </td>
                    <td className="px-4 py-3 text-sm text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger
                          asChild
                          onClick={(e) => e.stopPropagation()}
                        >
                          <Button variant="ghost" size="icon">
                            <MoreHorizontalIcon className="h-4 w-4 text-slate-500 dark:text-slate-300" />
                            <span className="sr-only">Actions</span>
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="dark:text-white">
                          <DropdownMenuLabel>Actions</DropdownMenuLabel>
                          <DropdownMenuItem
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedTicket(ticket.id?.toString() || '');
                            }}
                          >
                            View Details
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem>Escalate</DropdownMenuItem>
                          <DropdownMenuItem>Assign</DropdownMenuItem>
                          <DropdownMenuItem>Update Status</DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between mt-4">
        <div className="text-sm text-slate-500 dark:text-white">
          Showing 1-{Math.min(10, sortedTickets.length)} of {sortedTickets.length} tickets
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" disabled>
            <span className="text-slate-700 dark:text-white">Previous</span>
          </Button>
          <Button variant="outline" size="sm" disabled={sortedTickets.length <= 10}>
            <span className="text-slate-700 dark:text-white">Next</span>
          </Button>
        </div>
      </div>

      <TicketDetails
        ticketId={selectedTicket}
        open={!!selectedTicket}
        onOpenChange={(open) => {
          if (!open) setSelectedTicket(null);
        }}
        comments={comments}
      />
    </>
  );
}