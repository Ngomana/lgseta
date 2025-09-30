"use client";

import React, { useState } from 'react'
import { Button } from '@athlon/ui'
import { Input } from '@athlon/ui'
import { Badge } from '@athlon/ui'
import {
  SearchIcon,
  FilterIcon,
  DownloadIcon,
  ThumbsUpIcon,
  ThumbsDownIcon,
  CalendarIcon,
  UserIcon,
  FileTextIcon,
  MessageSquareIcon,
  ArrowUpIcon,
  ArrowDownIcon,
  CheckIcon,
  XIcon,
  ClockIcon,
  BarChart3Icon,
} from 'lucide-react'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@athlon/ui'
import { Card, CardContent, CardHeader, CardTitle } from '@athlon/ui'
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  BarChart,
  Bar,
} from 'recharts'
// Mock feedback data
const mockFeedback = [
  {
    id: 'fb-1',
    articleId: 'KB-001',
    articleTitle: 'How to reset your password',
    helpful: true,
    comment: 'This was very clear and easy to follow. Thank you!',
    date: '2023-09-20T14:30:00Z',
    user: {
      name: 'Sarah Johnson',
      email: 'sarah.j@example.com',
    },
    responded: true,
  },
  {
    id: 'fb-2',
    articleId: 'KB-002',
    articleTitle: 'Connecting to the VPN',
    helpful: false,
    comment: "The instructions didn't work for my version of Windows.",
    date: '2023-09-20T13:15:00Z',
    user: {
      name: 'Michael Brown',
      email: 'michael.b@example.com',
    },
    responded: false,
  },
  {
    id: 'fb-3',
    articleId: 'KB-003',
    articleTitle: 'Requesting new hardware',
    helpful: true,
    comment: 'The approval workflow diagram was very helpful.',
    date: '2023-09-19T16:20:00Z',
    user: {
      name: 'Emily Davis',
      email: 'emily.d@example.com',
    },
    responded: true,
  },
  {
    id: 'fb-4',
    articleId: 'KB-001',
    articleTitle: 'How to reset your password',
    helpful: false,
    comment: "The reset link in step 4 didn't work for me.",
    date: '2023-09-19T15:10:00Z',
    user: {
      name: 'John Doe',
      email: 'john.d@example.com',
    },
    responded: false,
  },
  {
    id: 'fb-5',
    articleId: 'KB-015',
    articleTitle: 'Troubleshooting printer issues',
    helpful: true,
    comment: '',
    date: '2023-09-19T14:05:00Z',
    user: {
      name: 'Jane Smith',
      email: 'jane.s@example.com',
    },
    responded: false,
  },
  {
    id: 'fb-6',
    articleId: 'KB-010',
    articleTitle: 'Installing software from the company portal',
    helpful: false,
    comment:
      "The screenshots are outdated and don't match the current interface.",
    date: '2023-09-18T16:45:00Z',
    user: {
      name: 'Robert Johnson',
      email: 'robert.j@example.com',
    },
    responded: true,
  },
  {
    id: 'fb-7',
    articleId: 'KB-021',
    articleTitle: 'Accessing shared network drives',
    helpful: true,
    comment: 'Perfect, solved my issue immediately!',
    date: '2023-09-18T14:20:00Z',
    user: {
      name: 'Emily Davis',
      email: 'emily.d@example.com',
    },
    responded: false,
  },
  {
    id: 'fb-8',
    articleId: 'KB-008',
    articleTitle: 'Setting up email on mobile devices',
    helpful: true,
    comment: '',
    date: '2023-09-18T10:15:00Z',
    user: {
      name: 'Sarah Johnson',
      email: 'sarah.j@example.com',
    },
    responded: false,
  },
]
// Generate feedback trends data
const feedbackTrendsData = [
  {
    name: 'Week 1',
    positive: 85,
    negative: 15,
  },
  {
    name: 'Week 2',
    positive: 82,
    negative: 18,
  },
  {
    name: 'Week 3',
    positive: 88,
    negative: 12,
  },
  {
    name: 'Week 4',
    positive: 90,
    negative: 10,
  },
  {
    name: 'Week 5',
    positive: 92,
    negative: 8,
  },
  {
    name: 'Week 6',
    positive: 89,
    negative: 11,
  },
]
// Calculate statistics
const totalFeedback = mockFeedback.length
const positiveFeedback = mockFeedback.filter((fb) => fb.helpful).length
const negativeFeedback = mockFeedback.filter((fb) => !fb.helpful).length
const positivePercentage = Math.round((positiveFeedback / totalFeedback) * 100)
const withComments = mockFeedback.filter((fb) => fb.comment).length
// Get article feedback stats
const articleStats: Record<
  string,
  {
    positive: number
    negative: number
    title: string
  }
> = {}
mockFeedback.forEach((fb) => {
  if (!articleStats[fb.articleId]) {
    articleStats[fb.articleId] = {
      positive: 0,
      negative: 0,
      title: fb.articleTitle,
    }
  }
  if (fb.helpful) {
    articleStats[fb.articleId]!.positive++
  } else {
    articleStats[fb.articleId]!.negative++
  }
})
const articleFeedbackStats = Object.entries(articleStats)
  .map(([id, stats]) => ({
    id,
    title: stats.title,
    positive: stats.positive,
    negative: stats.negative,
    total: stats.positive + stats.negative,
    percentage: Math.round(
      (stats.positive / (stats.positive + stats.negative)) * 100,
    ),
  }))
  .sort((a, b) => b.total - a.total)
export function KnowledgeFeedback() {
  const [searchQuery, setSearchQuery] = useState('')
  const [filterType, setFilterType] = useState<
    'all' | 'positive' | 'negative' | 'with-comments'
  >('all')
  const [sortBy, setSortBy] = useState<'date' | 'article'>('date')
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('desc')
  // Filter feedback based on search query and filter type
  const filteredFeedback = mockFeedback
    .filter((fb) => {
      const matchesSearch =
        fb.articleTitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
        fb.articleId.toLowerCase().includes(searchQuery.toLowerCase()) ||
        fb.comment.toLowerCase().includes(searchQuery.toLowerCase()) ||
        fb.user.name.toLowerCase().includes(searchQuery.toLowerCase())
      if (filterType === 'positive') {
        return matchesSearch && fb.helpful
      } else if (filterType === 'negative') {
        return matchesSearch && !fb.helpful
      } else if (filterType === 'with-comments') {
        return matchesSearch && !!fb.comment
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
          ? a.articleTitle.localeCompare(b.articleTitle)
          : b.articleTitle.localeCompare(a.articleTitle)
      }
    })
  const toggleSort = (column: 'date' | 'article') => {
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
              Total Feedback
            </CardTitle>
            <MessageSquareIcon className="h-4 w-4 text-slate-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalFeedback}</div>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {withComments} with comments
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Positive</CardTitle>
            <ThumbsUpIcon className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{positiveFeedback}</div>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {positivePercentage}% of total
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Negative</CardTitle>
            <ThumbsDownIcon className="h-4 w-4 text-red-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{negativeFeedback}</div>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {100 - positivePercentage}% of total
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Response Rate</CardTitle>
            <CheckIcon className="h-4 w-4 text-amber-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {Math.round(
                (mockFeedback.filter((fb) => fb.responded).length /
                  withComments) *
                  100,
              )}
              %
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              For comments requiring response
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
                placeholder="Search feedback..."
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
                  <SelectItem value="all">All Feedback</SelectItem>
                  <SelectItem value="positive">Positive</SelectItem>
                  <SelectItem value="negative">Negative</SelectItem>
                  <SelectItem value="with-comments">With Comments</SelectItem>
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
                      onClick={() => toggleSort('article')}
                    >
                      <div className="flex items-center">
                        <FileTextIcon className="h-4 w-4 mr-2" />
                        Article
                        {sortBy === 'article' &&
                          (sortDirection === 'asc' ? (
                            <ArrowUpIcon className="ml-2 h-4 w-4" />
                          ) : (
                            <ArrowDownIcon className="ml-2 h-4 w-4" />
                          ))}
                      </div>
                    </th>
                    <th className="px-4 py-3 text-center text-sm font-medium text-slate-500 dark:text-slate-400">
                      <div className="flex items-center justify-center">
                        <ThumbsUpIcon className="h-4 w-4 mr-2" />
                        Helpful
                      </div>
                    </th>
                    <th
                      className="px-4 py-3 text-left text-sm font-medium text-slate-500 dark:text-slate-400 cursor-pointer"
                      onClick={() => toggleSort('date')}
                    >
                      <div className="flex items-center">
                        <CalendarIcon className="h-4 w-4 mr-2" />
                        Date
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
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                  {filteredFeedback.map((fb) => (
                    <tr
                      key={fb.id}
                      className="hover:bg-slate-50 dark:hover:bg-slate-800/50"
                    >
                      <td className="px-4 py-3 text-sm">
                        <div>
                          <div className="font-medium text-slate-700 dark:text-slate-300">
                            {fb.articleTitle}
                          </div>
                          <div className="text-xs text-slate-500 dark:text-slate-400">
                            {fb.articleId}
                          </div>
                          {fb.comment && (
                            <div className="mt-1 text-sm italic text-slate-600 dark:text-slate-400 bg-slate-50 dark:bg-slate-800 p-2 rounded border dark:border-slate-700">
                              "{fb.comment}"
                            </div>
                          )}
                        </div>
                      </td>
                      <td className="px-4 py-3 text-sm text-center">
                        {fb.helpful ? (
                          <ThumbsUpIcon className="h-5 w-5 text-green-500 mx-auto" />
                        ) : (
                          <ThumbsDownIcon className="h-5 w-5 text-red-500 mx-auto" />
                        )}
                      </td>
                      <td className="px-4 py-3 text-sm text-slate-500 dark:text-slate-400">
                        <div className="flex items-center">
                          <ClockIcon className="h-3.5 w-3.5 mr-1.5" />
                          {new Date(fb.date).toLocaleDateString()}
                        </div>
                      </td>
                      <td className="px-4 py-3 text-sm text-slate-500 dark:text-slate-400">
                        <div className="flex items-center">
                          <UserIcon className="h-3.5 w-3.5 mr-1.5" />
                          {fb.user.name}
                        </div>
                        {fb.comment && !fb.helpful && !fb.responded && (
                          <Button
                            size="sm"
                            variant="outline"
                            className="mt-2 h-7 text-xs"
                          >
                            <MessageSquareIcon className="h-3 w-3 mr-1" />
                            Respond
                          </Button>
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
                Article Feedback Stats
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {articleFeedbackStats.slice(0, 5).map((article, index) => (
                  <div key={index}>
                    <div className="flex items-center justify-between mb-1">
                      <div className="text-sm font-medium text-slate-700 dark:text-slate-300">
                        <div className="flex items-center">
                          <FileTextIcon className="h-3.5 w-3.5 mr-1.5 text-slate-400" />
                          {article.title}
                        </div>
                        <div className="text-xs text-slate-500 ml-5">
                          {article.id}
                        </div>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <span className="text-green-500">
                          {article.percentage}%
                        </span>
                        <span className="text-xs text-slate-400">
                          ({article.total})
                        </span>
                      </div>
                    </div>
                    <div className="h-2 rounded-full bg-slate-100 dark:bg-slate-800 flex overflow-hidden">
                      <div
                        className="h-2 bg-green-500"
                        style={{
                          width: `${article.percentage}%`,
                        }}
                      ></div>
                      <div
                        className="h-2 bg-red-500"
                        style={{
                          width: `${100 - article.percentage}%`,
                        }}
                      ></div>
                    </div>
                    <div className="flex justify-between mt-1 text-xs text-slate-500">
                      <span className="flex items-center">
                        <ThumbsUpIcon className="h-3 w-3 mr-1 text-green-500" />
                        {article.positive}
                      </span>
                      <span className="flex items-center">
                        <ThumbsDownIcon className="h-3 w-3 mr-1 text-red-500" />
                        {article.negative}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
          <Card className="mt-6">
            <CardHeader>
              <CardTitle className="text-sm font-medium">
                Feedback Trends
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-40">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={feedbackTrendsData}
                    margin={{
                      top: 5,
                      right: 5,
                      left: 5,
                      bottom: 5,
                    }}
                    stackOffset="expand"
                    barSize={20}
                  >
                    <XAxis dataKey="name" scale="band" fontSize={10} />
                    <YAxis tickFormatter={(tick) => `${tick}%`} />
                    <Tooltip
                      formatter={(value) => [`${value}%`, '']}
                      contentStyle={{
                        backgroundColor: 'rgba(15, 23, 42, 0.9)',
                        border: 'none',
                        borderRadius: '6px',
                        color: '#f8fafc',
                      }}
                    />
                    <Bar
                      dataKey="positive"
                      name="Positive"
                      stackId="a"
                      fill="#10b981"
                    />
                    <Bar
                      dataKey="negative"
                      name="Negative"
                      stackId="a"
                      fill="#ef4444"
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <div className="grid grid-cols-2 gap-4 mt-4">
                <div className="bg-slate-50 dark:bg-slate-800 p-3 rounded-md">
                  <div className="text-xs text-slate-500 dark:text-slate-400 mb-1">
                    This Week
                  </div>
                  <div className="text-lg font-medium text-green-500">+12%</div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">
                    vs last week
                  </div>
                </div>
                <div className="bg-slate-50 dark:bg-slate-800 p-3 rounded-md">
                  <div className="text-xs text-slate-500 dark:text-slate-400 mb-1">
                    This Month
                  </div>
                  <div className="text-lg font-medium text-green-500">+8%</div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">
                    vs last month
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
