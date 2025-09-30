"use client";

import React from 'react'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@athlon/ui'
import {
  BarChart3Icon,
  CheckCircle2Icon,
  ClockIcon,
  TicketIcon,
  AlertCircleIcon,
  HelpCircleIcon,
  ServerIcon,
  UsersIcon,
} from 'lucide-react'
import { mockTickets } from '../../lib/mock-data'
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
  LineChart,
  Line,
} from 'recharts'
// Generate mock data for the charts
const generateTicketVolumeData = () => {
  const months = [
    'Jan',
    'Feb',
    'Mar',
    'Apr',
    'May',
    'Jun',
    'Jul',
    'Aug',
    'Sep',
    'Oct',
    'Nov',
    'Dec',
  ]
  // Get the last 6 months
  const currentMonth = new Date().getMonth()
  const last6Months = Array(6)
    .fill(0)
    .map((_, i) => {
      const monthIndex = (currentMonth - 5 + i) % 12
      return months[monthIndex >= 0 ? monthIndex : monthIndex + 12]
    })
  return last6Months.map((month) => ({
    name: month,
    created: Math.floor(Math.random() * 40) + 20,
    resolved: Math.floor(Math.random() * 35) + 15,
  }))
}
const ticketVolumeData = generateTicketVolumeData()


export default function Dashboard() {
  // Calculate some stats from mock data
  const openTickets = mockTickets.filter((t) => t.status === 'Open').length
  const inProgressTickets = mockTickets.filter(
    (t) => t.status === 'In Progress',
  ).length
  const resolvedTickets = mockTickets.filter(
    (t) => t.status === 'Resolved',
  ).length
  const highPriorityTickets = mockTickets.filter(
    (t) => t.priority === 'High',
  ).length
  const breachedSLAs = mockTickets.filter(
    (t) => t.sla.status === 'breached',
  ).length
  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
          Dashboard
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Overview of your helpdesk performance and metrics
        </p>
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Tickets</CardTitle>
            <TicketIcon className="h-4 w-4 text-slate-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-slate-900 dark:text-white">
              {mockTickets.length}
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              +4 since yesterday
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Open Tickets</CardTitle>
            <ClockIcon className="h-4 w-4 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-slate-900 dark:text-white">
              {openTickets}
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {inProgressTickets} in progress
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Resolved Today
            </CardTitle>
            <CheckCircle2Icon className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-slate-900 dark:text-white">
              {resolvedTickets}
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              +2 from yesterday
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">SLA Breaches</CardTitle>
            <AlertCircleIcon className="h-4 w-4 text-red-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-slate-900 dark:text-white">
              {breachedSLAs}
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {highPriorityTickets} high priority tickets
            </p>
          </CardContent>
        </Card>
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <Card className="col-span-2">
          <CardHeader>
            <CardTitle className="text-slate-900 dark:text-white">
              Ticket Volume
            </CardTitle>
            <CardDescription>
              Ticket creation and resolution trends
            </CardDescription>
          </CardHeader>
          <CardContent className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={ticketVolumeData}
                margin={{
                  top: 5,
                  right: 30,
                  left: 20,
                  bottom: 5,
                }}
              >
                <CartesianGrid strokeDasharray="3 3" opacity={0.2} />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'rgba(15, 23, 42, 0.9)',
                    border: 'none',
                    borderRadius: '6px',
                    color: '#f8fafc',
                  }}
                />
                <Legend />
                <Bar dataKey="created" name="Created" fill="#3b82f6" />
                <Bar dataKey="resolved" name="Resolved" fill="#10b981" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-slate-900 dark:text-white">
              Module Usage
            </CardTitle>
            <CardDescription>Most active helpdesk areas</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center">
                <div className="w-full">
                  <div className="flex items-center justify-between mb-1">
                    <div className="text-sm font-medium text-slate-900 dark:text-white flex items-center">
                      <TicketIcon className="h-4 w-4 mr-2 text-blue-500" />
                      Tickets
                    </div>
                    <span className="text-sm text-slate-900 dark:text-white">
                      78%
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-slate-100 dark:bg-slate-800">
                    <div
                      className="h-2 rounded-full bg-blue-500"
                      style={{
                        width: '78%',
                      }}
                    ></div>
                  </div>  
                </div>
              </div>
              <div className="flex items-center">
                <div className="w-full">
                  <div className="flex items-center justify-between mb-1">
                    <div className="text-sm font-medium text-slate-900 dark:text-white flex items-center">
                      <ServerIcon className="h-4 w-4 mr-2 text-green-500" />
                      Assets
                    </div>
                    <span className="text-sm text-slate-900 dark:text-white">
                      52%
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-slate-100 dark:bg-slate-800">
                    <div
                      className="h-2 rounded-full bg-green-500"
                      style={{
                        width: '52%',
                      }}
                    ></div>
                  </div>
                </div>
              </div>
              <div className="flex items-center">
                <div className="w-full">
                  <div className="flex items-center justify-between mb-1">
                    <div className="text-sm font-medium text-slate-900 dark:text-white flex items-center">
                      <HelpCircleIcon className="h-4 w-4 mr-2 text-yellow-500" />
                      Knowledge
                    </div>
                    <span className="text-sm text-slate-900 dark:text-white">
                      34%
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-slate-100 dark:bg-slate-800">
                    <div
                      className="h-2 rounded-full bg-yellow-500"
                      style={{
                        width: '34%',
                      }}
                    ></div>
                  </div>
                </div>
              </div>
              <div className="flex items-center">
                <div className="w-full">
                  <div className="flex items-center justify-between mb-1">
                    <div className="text-sm font-medium text-slate-900 dark:text-white flex items-center">
                      <UsersIcon className="h-4 w-4 mr-2 text-purple-500" />
                      Users
                    </div>
                    <span className="text-sm text-slate-900 dark:text-white">
                      18%
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-slate-100 dark:bg-slate-800">
                    <div
                      className="h-2 rounded-full bg-purple-500"
                      style={{
                        width: '18%',
                      }}
                    ></div>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-slate-900 dark:text-white">
              Recent Tickets
            </CardTitle>
            <CardDescription>Latest support requests</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {mockTickets.slice(0, 4).map((ticket) => (
                <div
                  key={ticket.id}
                  className="flex items-start justify-between border-b pb-4 dark:border-slate-800 last:border-0 last:pb-0"
                >
                  <div>
                    <div className="font-medium text-slate-900 dark:text-white">
                      {ticket.title}
                    </div>
                    <div className="text-sm text-slate-500 dark:text-slate-400">
                      #{ticket.id} • {ticket.requester?.name || 'Unknown'}
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <div
                      className={`text-xs px-2 py-1 rounded-full ${ticket.priority === 'High' ? 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400' : ticket.priority === 'Medium' ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400' : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-400'}`}
                    >
                      {ticket.priority}
                    </div>
                    <div
                      className={`text-xs px-2 py-1 rounded-full ${ticket.status === 'Open' ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400' : ticket.status === 'In Progress' ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400' : ticket.status === 'Resolved' ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-400'}`}
                    >
                      {ticket.status}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-slate-900 dark:text-white">
              SLA Performance
            </CardTitle>
            <CardDescription>Response and resolution times</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <div className="mb-2 flex items-center justify-between">
                  <div className="text-sm font-medium text-slate-900 dark:text-white">
                    First Response Time
                  </div>
                  <div className="text-sm text-green-600 dark:text-green-400">
                    15m avg
                  </div>
                </div>
                <div className="h-2 rounded-full bg-slate-100 dark:bg-slate-800">
                  <div
                    className="h-2 rounded-full bg-green-500"
                    style={{
                      width: '92%',
                    }}
                  ></div>
                </div>
                <div className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  92% within SLA (target: 30m)
                </div>
              </div>
              <div>
                <div className="mb-2 flex items-center justify-between">
                  <div className="text-sm font-medium text-slate-900 dark:text-white">
                    Resolution Time (High)
                  </div>
                  <div className="text-sm text-yellow-600 dark:text-yellow-400">
                    3h 42m avg
                  </div>
                </div>
                <div className="h-2 rounded-full bg-slate-100 dark:bg-slate-800">
                  <div
                    className="h-2 rounded-full bg-yellow-500"
                    style={{
                      width: '78%',
                    }}
                  ></div>
                </div>
                <div className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  78% within SLA (target: 4h)
                </div>
              </div>
              <div>
                <div className="mb-2 flex items-center justify-between">
                  <div className="text-sm font-medium text-slate-900 dark:text-white">
                    Resolution Time (Medium)
                  </div>
                  <div className="text-sm text-green-600 dark:text-green-400">
                    7h 15m avg
                  </div>
                </div>
                <div className="h-2 rounded-full bg-slate-100 dark:bg-slate-800">
                  <div
                    className="h-2 rounded-full bg-green-500"
                    style={{
                      width: '94%',
                    }}
                  ></div>
                </div>
                <div className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  94% within SLA (target: 8h)
                </div>
              </div>
              <div>
                <div className="mb-2 flex items-center justify-between">
                  <div className="text-sm font-medium text-slate-900 dark:text-white">
                    Resolution Time (Low)
                  </div>
                  <div className="text-sm text-green-600 dark:text-green-400">
                    22h avg
                  </div>
                </div>
                <div className="h-2 rounded-full bg-slate-100 dark:bg-slate-800">
                  <div
                    className="h-2 rounded-full bg-green-500"
                    style={{
                      width: '98%',
                    }}
                  ></div>
                </div>
                <div className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  98% within SLA (target: 24h)
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
