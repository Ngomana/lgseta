import React from 'react'
import { TicketCard, Ticket } from '../../dashboard/tickets/ticket.card'
import { Clock, AlertCircle, CheckCircle, ChevronRight } from 'lucide-react'
export const StatusGroupedTickets: React.FC = () => {
  const tickets: Ticket[] = [
    {
      id: 'TKT-4872',
      title: 'API Key Not Defined Error with OpenAI',
      category: 'Software & Applications',
      priority: 'high',
      status: 'open',
      time: '2h ago',
      assignedTo: 'Michael T.',
      description:
        'Getting error when trying to use the OpenAI API: "API key not defined".',
      commentCount: 3,
    },
    {
      id: 'TKT-4873',
      title: 'Microsoft Teams Audio Issues',
      category: 'Software & Applications',
      priority: 'medium',
      status: 'open',
      time: '3h ago',
      assignedTo: 'Michael T.',
      description:
        'Audio cuts out during Teams meetings. Happens consistently after 10 minutes.',
      commentCount: 1,
    },
    {
      id: 'TKT-4871',
      title: 'Unable to Log in to Email',
      category: 'Email & Communication',
      priority: 'medium',
      status: 'in-progress',
      time: '3h ago',
      assignedTo: 'Sarah L.',
      description:
        'Getting authentication errors when trying to log in to company email.',
      commentCount: 4,
    },
    {
      id: 'TKT-4874',
      title: 'Network Drive Access Issues',
      category: 'Network',
      priority: 'high',
      status: 'in-progress',
      time: '1d ago',
      assignedTo: 'Jamie L.',
      description:
        'Cannot access marketing shared drive since yesterday afternoon.',
      commentCount: 2,
    },
    {
      id: 'TKT-4870',
      title: 'Request for New Laptop',
      category: 'Hardware',
      priority: 'low',
      status: 'resolved',
      time: '2d ago',
      assignedTo: 'Alex R.',
      description:
        'Requesting new laptop due to performance issues with current device.',
      commentCount: 5,
    },
    {
      id: 'TKT-4869',
      title: 'VPN Connection Issues',
      category: 'Network',
      priority: 'medium',
      status: 'resolved',
      time: '4d ago',
      assignedTo: 'Jamie L.',
      description: 'Unable to connect to VPN when working from home.',
      commentCount: 3,
    },
    {
      id: 'TKT-4868',
      title: 'Access to Marketing Drive',
      category: 'Permissions',
      priority: 'low',
      status: 'resolved',
      time: '1w ago',
      assignedTo: 'Taylor W.',
      description: 'Need access to the marketing drive for upcoming campaign.',
      commentCount: 2,
    },
  ]
  const openTickets = tickets.filter((ticket) => ticket.status === 'open')
  const inProgressTickets = tickets.filter(
    (ticket) => ticket.status === 'in-progress',
  )
  const resolvedTickets = tickets.filter(
    (ticket) => ticket.status === 'resolved',
  )
  const StatusGroup: React.FC<{
    title: string
    icon: React.ReactNode
    tickets: Ticket[]
    iconColor: string
  }> = ({ title, icon, tickets, iconColor }) => (
    <div className="mb-8">
      <div className="flex items-center mb-4">
        <div className={`p-1.5 rounded-md ${iconColor} mr-2`}>{icon}</div>
        <h2 className="text-lg font-medium">{title}</h2>
        <div className="ml-2 bg-gray-100 dark:bg-muted px-2 py-0.5 rounded-full text-xs font-medium">
          {tickets.length}
        </div>
        <button className="ml-auto text-sm text-primary hover:text-white flex items-center">
          View all
          <ChevronRight className="h-4 w-4 ml-1" />
        </button>
      </div>
      <div className="overflow-x-auto pb-4">
        <div className="flex space-x-4">
          {tickets.map((ticket) => (
            <TicketCard key={ticket.id} ticket={ticket} />
          ))}
        </div>
      </div>
    </div>
  )
  return (
    <div>
      <StatusGroup
        title="Open Tickets"
        icon={<AlertCircle className="h-5 w-5 text-white" />}
        tickets={openTickets}
        iconColor="bg-secondary"
      />
      <StatusGroup
        title="In Progress"
        icon={<Clock className="h-5 w-5 text-white" />}
        tickets={inProgressTickets}
        iconColor="bg-primary"
      />
      <StatusGroup
        title="Resolved"
        icon={<CheckCircle className="h-5 w-5 text-green-700" />}
        tickets={resolvedTickets}
        iconColor="bg-muted-foreground"
      />
    </div>
  )
}
