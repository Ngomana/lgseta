import React from 'react'
import { Clock, AlertCircle, CheckCircle } from 'lucide-react'

export const TicketList: React.FC = () => {
  const tickets = [
    {
      id: 'TKT-4872',
      title: 'API Key Not Defined Error with OpenAI',
      category: 'Software & Applications',
      priority: 'high',
      status: 'open',
      time: '2h ago',
      assignedTo: 'Michael T.',
    },
    {
      id: 'TKT-4871',
      title: 'Unable to Log in to Email',
      category: 'Email & Communication',
      priority: 'medium',
      status: 'in-progress',
      time: '3h ago',
      assignedTo: 'Sarah L.',
    },
    {
      id: 'TKT-4870',
      title: 'Request for New Laptop',
      category: 'Hardware',
      priority: 'low',
      status: 'resolved',
      time: '2d ago',
      assignedTo: 'Alex R.',
    },
    {
      id: 'TKT-4869',
      title: 'VPN Connection Issues',
      category: 'Network',
      priority: 'medium',
      status: 'resolved',
      time: '4d ago',
      assignedTo: 'Jamie L.',
    },
    {
      id: 'TKT-4868',
      title: 'Access to Marketing Drive',
      category: 'Permissions',
      priority: 'low',
      status: 'resolved',
      time: '1w ago',
      assignedTo: 'Taylor W.',
    },
  ]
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
  const getStatusStyles = (status: string) => {
    switch (status) {
      case 'open':
        return 'bg-purple-50 text-purple-500 dark:bg-purple-900/20 dark:text-purple-400'
      case 'in-progress':
        return 'bg-blue-50 text-blue-500 dark:bg-blue-900/20 dark:text-blue-400'
      case 'resolved':
        return 'bg-emerald-50 text-emerald-500 dark:bg-emerald-900/20 dark:text-emerald-400'
      default:
        return 'bg-gray-50 text-gray-500 dark:bg-gray-700 dark:text-gray-400'
    }
  }
  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'open':
        return <AlertCircle className="h-3.5 w-3.5 mr-1" />
      case 'in-progress':
        return <Clock className="h-3.5 w-3.5 mr-1" />
      case 'resolved':
        return <CheckCircle className="h-3.5 w-3.5 mr-1" />
      default:
        return null
    }
  }
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-200 dark:border-gray-700">
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                Ticket
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                Category
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                Priority
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                Status
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                Assigned To
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
            {tickets.map((ticket) => (
              <tr
                key={ticket.id}
                className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors"
              >
                <td className="px-6 py-4 whitespace-nowrap">
                  <div>
                    <div className="text-sm font-medium">{ticket.title}</div>
                    <div className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                      {ticket.id} • {ticket.time}
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm">
                  {ticket.category}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span
                    className={`inline-flex text-xs font-medium px-2.5 py-0.5 rounded-full ${getPriorityStyles(ticket.priority)}`}
                  >
                    {ticket.priority.charAt(0).toUpperCase() +
                      ticket.priority.slice(1)}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span
                    className={`inline-flex items-center text-xs font-medium px-2.5 py-0.5 rounded-full ${getStatusStyles(ticket.status)}`}
                  >
                    {getStatusIcon(ticket.status)}
                    {ticket.status.charAt(0).toUpperCase() +
                      ticket.status.slice(1).replace('-', ' ')}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm">
                  {ticket.assignedTo}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="px-6 py-3 border-t border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800/80 flex justify-between items-center">
        <button className="text-sm font-medium text-blue-500 hover:text-blue-600 dark:hover:text-blue-400">
          View All My Tickets
        </button>
        <div className="text-xs text-gray-500 dark:text-gray-400">
          Showing 5 of 8 tickets
        </div>
      </div>
    </div>
  )
}
