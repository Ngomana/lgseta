import React from 'react'
import { Clock, AlertCircle, CheckCircle, MessageSquare } from 'lucide-react'
export interface Ticket {
  id: string
  title: string
  category: string
  priority: 'high' | 'medium' | 'low'
  status: 'open' | 'in-progress' | 'resolved'
  time: string
  assignedTo: string
  description?: string
  commentCount?: number
}
interface TicketCardProps {
  ticket: Ticket
}
export const TicketCard: React.FC<TicketCardProps> = ({ ticket }) => {
  const getPriorityStyles = (priority: string) => {
    switch (priority) {
      case 'high':
        return 'bg-red-50 text-red-500 dark:bg-red-900/20 dark:text-red-400'
      case 'medium':
        return 'bg-amber-50 text-amber-500 dark:bg-amber-900/20 dark:text-amber-400'
      case 'low':
        return 'bg-blue-50 text-blue-500 dark:bg-blue-900/20 dark:text-blue-400'
      default:
        return 'bg-gray-50 text-gray-500 dark:bg-gray-700 dark:text-gray-400'
    }
  }
  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'open':
        return <AlertCircle className="h-4 w-4" />
      case 'in-progress':
        return <Clock className="h-4 w-4" />
      case 'resolved':
        return <CheckCircle className="h-4 w-4" />
      default:
        return null
    }
  }
  return (
    <div className="bg-white dark:bg-muted rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 hover:shadow-md transition-shadow flex flex-col min-w-[280px] max-w-[280px]">
      <div className="p-4">
        <div className="flex items-start justify-between mb-2">
          <span
            className={`inline-flex text-xs font-medium px-2.5 py-0.5 rounded-full ${getPriorityStyles(ticket.priority)}`}
          >
            {ticket.priority.charAt(0).toUpperCase() + ticket.priority.slice(1)}
          </span>
          <span className="text-xs text-gray-500 dark:text-gray-400">
            {ticket.time}
          </span>
        </div>
        <h3 className="font-medium text-sm mb-1">{ticket.title}</h3>
        <p className="text-xs text-gray-500 dark:text-gray-400 mb-3">
          {ticket.id} • {ticket.category}
        </p>
        {ticket.description && (
          <p className="text-sm text-gray-600 dark:text-gray-300 mb-4 line-clamp-2">
            {ticket.description}
          </p>
        )}
      </div>
      <div className="mt-auto border-t border-gray-200 dark:border-gray-700 p-3 flex items-center justify-between">
        <div className="flex items-center">
          <div className="h-6 w-6 rounded-full bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 flex items-center justify-center text-xs font-medium">
            {ticket.assignedTo
              .split(' ')
              .map((name) => name[0])
              .join('')}
          </div>
          <span className="text-xs ml-2 text-gray-600 dark:text-gray-300">
            {ticket.assignedTo}
          </span>
        </div>
        {ticket.commentCount !== undefined && (
          <div className="flex items-center text-gray-500 dark:text-gray-400">
            <MessageSquare className="h-3.5 w-3.5 mr-1" />
            <span className="text-xs">{ticket.commentCount}</span>
          </div>
        )}
      </div>
    </div>
  )
}
