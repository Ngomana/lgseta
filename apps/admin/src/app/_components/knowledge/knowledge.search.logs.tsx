"use client";

import React, { useState } from 'react'
import { Button } from '@athlon/ui'
import { Input } from '@athlon/ui'
import { Badge } from '@athlon/ui'
import {
  SearchIcon,
  FilterIcon,
  DownloadIcon,
  CalendarIcon,
  ArrowUpIcon,
  ArrowDownIcon,
  BarChart3Icon,
  XCircleIcon,
  CheckCircleIcon,
  AlertCircleIcon,
  ClockIcon,
  UserIcon,
  FileTextIcon,
} from 'lucide-react'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@athlon/ui'
import { Card, CardContent, CardHeader, CardTitle } from '@athlon/ui'
// Mock search logs data
const mockSearchLogs = [
  {
    id: 'search-1',
    query: 'reset password',
    date: '2023-09-20T14:30:00Z',
    user: {
      name: 'Sarah Johnson',
      email: 'sarah.j@example.com',
    },
    results: 3,
    clicked: true,
    clickedArticle: 'KB-001',
    source: 'web',
  },
  {
    id: 'search-2',
    query: 'vpn connection issues',
    date: '2023-09-20T13:15:00Z',
    user: {
      name: 'Michael Brown',
      email: 'michael.b@example.com',
    },
    results: 2,
    clicked: true,
    clickedArticle: 'KB-002',
    source: 'web',
  },
  {
    id: 'search-3',
    query: 'outlook not sending emails',
    date: '2023-09-20T11:45:00Z',
    user: {
      name: 'Emily Davis',
      email: 'emily.d@example.com',
    },
    results: 0,
    clicked: false,
    clickedArticle: null,
    source: 'mobile',
  },
  {
    id: 'search-4',
    query: 'how to request new laptop',
    date: '2023-09-19T16:20:00Z',
    user: {
      name: 'Sarah Johnson',
      email: 'sarah.j@example.com',
    },
    results: 1,
    clicked: true,
    clickedArticle: 'KB-003',
    source: 'web',
  },
  {
    id: 'search-5',
    query: 'wifi password',
    date: '2023-09-19T15:10:00Z',
    user: {
      name: 'John Doe',
      email: 'john.d@example.com',
    },
    results: 0,
    clicked: false,
    clickedArticle: null,
    source: 'web',
  },
  {
    id: 'search-6',
    query: 'printer not working',
    date: '2023-09-19T14:05:00Z',
    user: {
      name: 'Jane Smith',
      email: 'jane.s@example.com',
    },
    results: 4,
    clicked: true,
    clickedArticle: 'KB-015',
    source: 'mobile',
  },
  {
    id: 'search-7',
    query: 'activate microsoft office',
    date: '2023-09-19T11:30:00Z',
    user: {
      name: 'Robert Johnson',
      email: 'robert.j@example.com',
    },
    results: 2,
    clicked: false,
    clickedArticle: null,
    source: 'web',
  },
  {
    id: 'search-8',
    query: 'request access to shared drive',
    date: '2023-09-18T16:45:00Z',
    user: {
      name: 'Emily Davis',
      email: 'emily.d@example.com',
    },
    results: 1,
    clicked: true,
    clickedArticle: 'KB-021',
    source: 'web',
  },
  {
    id: 'search-9',
    query: 'how to change password',
    date: '2023-09-18T14:20:00Z',
    user: {
      name: 'Michael Brown',
      email: 'michael.b@example.com',
    },
    results: 3,
    clicked: true,
    clickedArticle: 'KB-001',
    source: 'mobile',
  },
  {
    id: 'search-10',
    query: 'install zoom',
    date: '2023-09-18T10:15:00Z',
    user: {
      name: 'Sarah Johnson',
      email: 'sarah.j@example.com',
    },
    results: 0,
    clicked: false,
    clickedArticle: null,
    source: 'web',
  },
]
// Calculate statistics
const totalSearches = mockSearchLogs.length
const searchesWithResults = mockSearchLogs.filter(
  (log) => log.results > 0,
).length
const searchesWithClicks = mockSearchLogs.filter((log) => log.clicked).length
const zeroResults = mockSearchLogs.filter((log) => log.results === 0).length
// Get top queries
const queryFrequency: Record<string, number> = {}
mockSearchLogs.forEach((log) => {
  if (!queryFrequency[log.query]) {
    queryFrequency[log.query] = 0
  }
  queryFrequency[log.query] = queryFrequency[log.query]! + 1
})
const topQueries = Object.entries(queryFrequency)
  .sort((a, b) => b[1] - a[1])
  .slice(0, 5)
  .map(([query, count]) => ({
    query,
    count,
  }))
export function KnowledgeSearchLogs() {
  const [searchQuery, setSearchQuery] = useState('')
  const [filterType, setFilterType] = useState<
    'all' | 'zero-results' | 'with-clicks'
  >('all')
  const [sortBy, setSortBy] = useState<'date' | 'query'>('date')
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('desc')
  // Filter logs based on search query and filter type
  const filteredLogs = mockSearchLogs
    .filter((log) => {
      const matchesSearch =
        log.query.toLowerCase().includes(searchQuery.toLowerCase()) ||
        log.user.name.toLowerCase().includes(searchQuery.toLowerCase())
      if (filterType === 'zero-results') {
        return matchesSearch && log.results === 0
      } else if (filterType === 'with-clicks') {
        return matchesSearch && log.clicked
      }
      return matchesSearch
    })
    .sort((a, b) => {
      if (sortBy === 'date') {
        return sortDirection === 'asc'
          ? new Date(a.date).getTime() - new Date(b.date).getTime()
          : new Date(b.date).getTime() - new Date(a.date).getTime()
      } else {
        return sortDirection === 'asc'
          ? a.query.localeCompare(b.query)
          : b.query.localeCompare(a.query)
      }
    })
  const toggleSort = (column: 'date' | 'query') => {
    if (sortBy === column) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc')
    } else {
      setSortBy(column)
      setSortDirection('desc')
    }
  }
  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Total Searches
            </CardTitle>
            <SearchIcon className="h-4 w-4 text-slate-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalSearches}</div>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Last 3 days
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">With Results</CardTitle>
            <CheckCircleIcon className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{searchesWithResults}</div>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {Math.round((searchesWithResults / totalSearches) * 100)}% of
              searches
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Zero Results</CardTitle>
            <XCircleIcon className="h-4 w-4 text-red-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{zeroResults}</div>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {Math.round((zeroResults / totalSearches) * 100)}% of searches
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Click Rate</CardTitle>
            <AlertCircleIcon className="h-4 w-4 text-amber-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {Math.round((searchesWithClicks / searchesWithResults) * 100)}%
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {searchesWithClicks} clicks on results
            </p>
          </CardContent>
        </Card>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-4">
            <div className="relative w-full md:w-96">
              <SearchIcon className="absolute left-2.5 top-2.5 h-4 w-4 text-slate-500" />
              <Input
                placeholder="Search logs..."
                className="pl-8"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <div className="flex items-center gap-2 w-full md:w-auto">
              <Select
                value={filterType}
                onValueChange={(value: any) => setFilterType(value)}
              >
                <SelectTrigger className="w-40">
                  <SelectValue placeholder="Filter by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Searches</SelectItem>
                  <SelectItem value="zero-results">Zero Results</SelectItem>
                  <SelectItem value="with-clicks">With Clicks</SelectItem>
                </SelectContent>
              </Select>
              <Button variant="outline" size="sm">
                <DownloadIcon className="mr-2 h-4 w-4" />
                Export
              </Button>
            </div>
          </div>
          <div className="rounded-md border dark:border-slate-800">
            <div className="overflow-x-auto">
              <table className="w-full divide-y divide-slate-200 dark:divide-slate-800">
                <thead className="bg-slate-50 dark:bg-slate-800/50">
                  <tr>
                    <th
                      className="px-4 py-3 text-left text-sm font-medium text-slate-500 dark:text-slate-400 cursor-pointer"
                      onClick={() => toggleSort('query')}
                    >
                      <div className="flex items-center">
                        <SearchIcon className="h-4 w-4 mr-2" />
                        Search Query
                        {sortBy === 'query' &&
                          (sortDirection === 'asc' ? (
                            <ArrowUpIcon className="ml-2 h-4 w-4" />
                          ) : (
                            <ArrowDownIcon className="ml-2 h-4 w-4" />
                          ))}
                      </div>
                    </th>
                    <th
                      className="px-4 py-3 text-left text-sm font-medium text-slate-500 dark:text-slate-400 cursor-pointer"
                      onClick={() => toggleSort('date')}
                    >
                      <div className="flex items-center">
                        <CalendarIcon className="h-4 w-4 mr-2" />
                        Date/Time
                        {sortBy === 'date' &&
                          (sortDirection === 'asc' ? (
                            <ArrowUpIcon className="ml-2 h-4 w-4" />
                          ) : (
                            <ArrowDownIcon className="ml-2 h-4 w-4" />
                          ))}
                      </div>
                    </th>
                    <th className="px-4 py-3 text-left text-sm font-medium text-slate-500 dark:text-slate-400">
                      <div className="flex items-center">
                        <UserIcon className="h-4 w-4 mr-2" />
                        User
                      </div>
                    </th>
                    <th className="px-4 py-3 text-center text-sm font-medium text-slate-500 dark:text-slate-400">
                      <div className="flex items-center justify-center">
                        <BarChart3Icon className="h-4 w-4 mr-2" />
                        Results
                      </div>
                    </th>
                    <th className="px-4 py-3 text-center text-sm font-medium text-slate-500 dark:text-slate-400">
                      <div className="flex items-center justify-center">
                        <FileTextIcon className="h-4 w-4 mr-2" />
                        Clicked
                      </div>
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                  {filteredLogs.map((log) => (
                    <tr
                      key={log.id}
                      className="hover:bg-slate-50 dark:hover:bg-slate-800/50"
                    >
                      <td className="px-4 py-3 text-sm font-medium text-slate-700 dark:text-slate-300">
                        {log.query}
                      </td>
                      <td className="px-4 py-3 text-sm text-slate-500 dark:text-slate-400">
                        <div className="flex items-center">
                          <ClockIcon className="h-3.5 w-3.5 mr-1.5" />
                          {new Date(log.date).toLocaleString()}
                        </div>
                      </td>
                      <td className="px-4 py-3 text-sm text-slate-500 dark:text-slate-400">
                        <div className="flex items-center">
                          <UserIcon className="h-3.5 w-3.5 mr-1.5" />
                          {log.user.name}
                        </div>
                      </td>
                      <td className="px-4 py-3 text-sm text-center">
                        {log.results > 0 ? (
                          <Badge
                            variant="outline"
                            className="bg-green-50 text-green-700 border-green-200 dark:bg-green-900/20 dark:text-green-400 dark:border-green-800"
                          >
                            {log.results}
                          </Badge>
                        ) : (
                          <Badge
                            variant="outline"
                            className="bg-red-50 text-red-700 border-red-200 dark:bg-red-900/20 dark:text-red-400 dark:border-red-800"
                          >
                            0
                          </Badge>
                        )}
                      </td>
                      <td className="px-4 py-3 text-sm text-center">
                        {log.clicked ? (
                          <div className="flex items-center justify-center gap-1">
                            <CheckCircleIcon className="h-4 w-4 text-green-500" />
                            <span className="text-xs text-slate-500">
                              {log.clickedArticle}
                            </span>
                          </div>
                        ) : (
                          <XCircleIcon className="h-4 w-4 text-red-500 mx-auto" />
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
        <div>
          <Card>
            <CardHeader>
              <CardTitle className="text-sm font-medium">
                Top Search Queries
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {topQueries.map((item, index) => (
                  <div key={index}>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm font-medium text-slate-700 dark:text-slate-300 flex items-center">
                        <SearchIcon className="h-3.5 w-3.5 mr-1.5 text-slate-400" />
                        {item.query}
                      </span>
                      <span className="text-sm text-slate-500">
                        {item.count}
                      </span>
                    </div>
                    <div className="h-2 rounded-full bg-slate-100 dark:bg-slate-800">
                      <div
                        className="h-2 rounded-full bg-teal-500"
                        style={{
                          width: `${Math.min(100, (item.count / (topQueries[0]?.count || 1)) * 100)}%`,
                        }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
          <Card className="mt-6">
            <CardHeader>
              <CardTitle className="text-sm font-medium">
                Zero-Result Searches
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {mockSearchLogs
                  .filter((log) => log.results === 0)
                  .slice(0, 5)
                  .map((log, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-2 rounded-md bg-slate-50 dark:bg-slate-800"
                    >
                      <div className="flex items-center">
                        <XCircleIcon className="h-4 w-4 text-red-500 mr-2" />
                        <span className="text-sm text-slate-700 dark:text-slate-300">
                          {log.query}
                        </span>
                      </div>
                      <Button
                        variant="outline"
                        size="sm"
                        className="h-7 text-xs"
                      >
                        Create Article
                      </Button>
                    </div>
                  ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
