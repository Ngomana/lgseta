"use client";

import React, { useState, useRef } from 'react'
import { Button } from '@athlon/ui'
import {
  DownloadIcon,
  BarChart3Icon,
  PieChartIcon,
  TrendingUpIcon,
  EyeIcon,
  FileTextIcon,
  FolderIcon,
  TagIcon,
  UsersIcon,
  ThumbsUpIcon,
  SearchIcon,
  ArrowRightIcon,
  ClockIcon,
  CheckCircleIcon,
  HelpCircleIcon,
  AlertCircleIcon,
  FilterIcon,
  RefreshCwIcon,
} from 'lucide-react'
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@athlon/ui'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@athlon/ui'
import { Badge } from '@athlon/ui'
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
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area,
} from 'recharts'
import { ExportDialog } from '../shared/export.dialog'
import { FilterDialog, FilterOption } from '../shared/filter.dialog'
import { useRefresh } from '../../hooks/useRefresh'
// Mock metrics data
const topArticles = [
  {
    id: 'KB-001',
    title: 'How to reset your password',
    views: 325,
    helpful: 92,
  },
  {
    id: 'KB-002',
    title: 'Connecting to the VPN',
    views: 287,
    helpful: 88,
  },
  {
    id: 'KB-008',
    title: 'Setting up email on mobile devices',
    views: 243,
    helpful: 90,
  },
  {
    id: 'KB-015',
    title: 'Troubleshooting printer issues',
    views: 198,
    helpful: 76,
  },
  {
    id: 'KB-005',
    title: 'Installing software from the company portal',
    views: 176,
    helpful: 85,
  },
]
const topCategories = [
  {
    name: 'Access Management',
    articles: 12,
    views: 1245,
  },
  {
    name: 'Network',
    articles: 8,
    views: 876,
  },
  {
    name: 'Hardware',
    articles: 15,
    views: 742,
  },
  {
    name: 'Software',
    articles: 22,
    views: 689,
  },
  {
    name: 'Mobile',
    articles: 7,
    views: 534,
  },
]
const topTags = [
  {
    name: 'password',
    articles: 8,
    views: 845,
  },
  {
    name: 'vpn',
    articles: 5,
    views: 712,
  },
  {
    name: 'email',
    articles: 10,
    views: 623,
  },
  {
    name: 'printer',
    articles: 6,
    views: 412,
  },
  {
    name: 'mobile',
    articles: 12,
    views: 398,
  },
]
// Monthly metrics
const monthlyMetrics = [
  {
    month: 'Jan',
    views: 2450,
    articles: 45,
    satisfaction: 87,
  },
  {
    month: 'Feb',
    views: 2780,
    articles: 48,
    satisfaction: 85,
  },
  {
    month: 'Mar',
    views: 3120,
    articles: 52,
    satisfaction: 88,
  },
  {
    month: 'Apr',
    views: 2890,
    articles: 53,
    satisfaction: 90,
  },
  {
    month: 'May',
    views: 3340,
    articles: 57,
    satisfaction: 89,
  },
  {
    month: 'Jun',
    views: 3680,
    articles: 62,
    satisfaction: 91,
  },
  {
    month: 'Jul',
    views: 4120,
    articles: 65,
    satisfaction: 92,
  },
  {
    month: 'Aug',
    views: 4350,
    articles: 68,
    satisfaction: 90,
  },
  {
    month: 'Sep',
    views: 4680,
    articles: 72,
    satisfaction: 93,
  },
]
// Mock data for category distribution
const categoryDistributionData = [
  {
    name: 'Access Management',
    value: 12,
  },
  {
    name: 'Network',
    value: 8,
  },
  {
    name: 'Hardware',
    value: 15,
  },
  {
    name: 'Software',
    value: 22,
  },
  {
    name: 'Mobile',
    value: 7,
  },
  {
    name: 'Email',
    value: 5,
  },
  {
    name: 'Security',
    value: 3,
  },
]
const CATEGORY_COLORS = [
  '#3b82f6',
  '#10b981',
  '#f59e0b',
  '#a855f7',
  '#ec4899',
  '#06b6d4',
  '#14b8a6',
]
export function KnowledgeMetrics() {
  const [timeframe, setTimeframe] = useState('30days')
  const [exportDialog, setExportDialog] = useState({
    open: false,
    reportName: '',
    reportType: 'csv',
  })
  const [filterDialogOpen, setFilterDialogOpen] = useState(false)
  const { isRefreshing, refresh } = useRefresh()
  // Calculate summary metrics
  const totalViews = 26410
  const totalArticles = 72
  const avgSatisfaction = 90
  const searchSuccessRate = 82
  const handleExport = () => {
    setExportDialog({
      open: true,
      reportName: 'Knowledge Base Analytics',
      reportType: 'excel',
    })
  }
  const handleApplyFilters = (filters: Record<string, any>) => {
    console.log('Applied knowledge metrics filters:', filters)
    // Here you would apply the filters to the metrics data
  }
  const filterOptions: FilterOption[] = [
    {
      id: 'timeframe',
      label: 'Time Period',
      type: 'select',
      options: [
        {
          value: '7days',
          label: 'Last 7 days',
        },
        {
          value: '30days',
          label: 'Last 30 days',
        },
        {
          value: '90days',
          label: 'Last 90 days',
        },
        {
          value: 'year',
          label: 'Last year',
        },
        {
          value: 'custom',
          label: 'Custom Range',
        },
      ],
    },
    {
      id: 'category',
      label: 'Article Category',
      type: 'checkbox',
      options: [
        {
          value: 'all',
          label: 'All Categories',
        },
        {
          value: 'hardware',
          label: 'Hardware',
        },
        {
          value: 'software',
          label: 'Software',
        },
        {
          value: 'network',
          label: 'Network',
        },
        {
          value: 'access',
          label: 'Access Management',
        },
        {
          value: 'procurement',
          label: 'Procurement',
        },
      ],
    },
    {
      id: 'audience',
      label: 'Target Audience',
      type: 'select',
      options: [
        {
          value: 'all',
          label: 'All Audiences',
        },
        {
          value: 'endUsers',
          label: 'End Users',
        },
        {
          value: 'supportStaff',
          label: 'Support Staff',
        },
        {
          value: 'admins',
          label: 'Administrators',
        },
      ],
    },
  ]
  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <h3 className="text-lg font-medium text-slate-900 dark:text-white flex items-center">
          <BarChart3Icon className="h-5 w-5 mr-2 text-slate-500" />
          Knowledge Base Analytics
        </h3>
        <div className="flex items-center gap-2">
          <Select value={timeframe} onValueChange={setTimeframe}>
            <SelectTrigger className="w-40">
              <SelectValue placeholder="Select timeframe" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="7days">Last 7 days</SelectItem>
              <SelectItem value="30days">Last 30 days</SelectItem>
              <SelectItem value="90days">Last 90 days</SelectItem>
              <SelectItem value="year">Last year</SelectItem>
            </SelectContent>
          </Select>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setFilterDialogOpen(true)}
          >
            <FilterIcon className="mr-2 h-4 w-4" />
            Filter
          </Button>
          <Button variant="outline" size="sm" onClick={handleExport}>
            <DownloadIcon className="mr-2 h-4 w-4" />
            Export
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={refresh}
            className={isRefreshing ? 'animate-pulse' : ''}
          >
            <RefreshCwIcon
              className={`mr-2 h-4 w-4 ${isRefreshing ? 'animate-spin' : ''}`}
            />
            {isRefreshing ? '...' : 'Refresh'}
          </Button>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Views</CardTitle>
            <EyeIcon className="h-4 w-4 text-slate-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-slate-900 dark:text-white">
              {totalViews.toLocaleString()}
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 flex items-center">
              <TrendingUpIcon className="h-3.5 w-3.5 mr-1 text-green-500" />
              <span className="text-green-500 font-medium">+12%</span>
              <span className="ml-1">vs previous period</span>
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Total Articles
            </CardTitle>
            <FileTextIcon className="h-4 w-4 text-slate-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-slate-900 dark:text-white">
              {totalArticles}
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 flex items-center">
              <TrendingUpIcon className="h-3.5 w-3.5 mr-1 text-green-500" />
              <span className="text-green-500 font-medium">+7</span>
              <span className="ml-1">new articles</span>
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Satisfaction</CardTitle>
            <ThumbsUpIcon className="h-4 w-4 text-slate-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-slate-900 dark:text-white">
              {avgSatisfaction}%
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 flex items-center">
              <TrendingUpIcon className="h-3.5 w-3.5 mr-1 text-green-500" />
              <span className="text-green-500 font-medium">+2%</span>
              <span className="ml-1">vs previous period</span>
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Search Success
            </CardTitle>
            <SearchIcon className="h-4 w-4 text-slate-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-slate-900 dark:text-white">
              {searchSuccessRate}%
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 flex items-center">
              <TrendingUpIcon className="h-3.5 w-3.5 mr-1 text-green-500" />
              <span className="text-green-500 font-medium">+5%</span>
              <span className="ml-1">vs previous period</span>
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle className="text-slate-900 dark:text-white">
                Views Over Time
              </CardTitle>
              <CardDescription>
                Monthly article views and satisfaction
              </CardDescription>
            </CardHeader>
            <CardContent className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart
                  data={monthlyMetrics}
                  margin={{
                    top: 10,
                    right: 30,
                    left: 0,
                    bottom: 0,
                  }}
                >
                  <CartesianGrid strokeDasharray="3 3" opacity={0.2} />
                  <XAxis dataKey="month" />
                  <YAxis yAxisId="left" />
                  <YAxis
                    yAxisId="right"
                    orientation="right"
                    domain={[0, 100]}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'rgba(15, 23, 42, 0.9)',
                      border: 'none',
                      borderRadius: '6px',
                      color: '#f8fafc',
                    }}
                  />
                  <Legend />
                  <Area
                    yAxisId="left"
                    type="monotone"
                    dataKey="views"
                    name="Views"
                    stroke="#3b82f6"
                    fill="#3b82f6"
                    fillOpacity={0.2}
                  />
                  <Line
                    yAxisId="right"
                    type="monotone"
                    dataKey="satisfaction"
                    name="Satisfaction (%)"
                    stroke="#10b981"
                    strokeWidth={2}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        <div>
          <Card>
            <CardHeader>
              <CardTitle className="text-slate-900 dark:text-white">
                Content Distribution
              </CardTitle>
              <CardDescription>Articles by category</CardDescription>
            </CardHeader>
            <CardContent className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={categoryDistributionData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                    label={({ name, percent }) =>
                      `${name} ${percent ? (percent * 100).toFixed(0) : 0}%`
                    }
                  >
                    {categoryDistributionData.map((entry, index) => (
                      <Cell
                        key={`cell-${index}`}
                        fill={CATEGORY_COLORS[index % CATEGORY_COLORS.length]}
                      />
                    ))}
                  </Pie>
                  <Tooltip
                    formatter={(value) => [`${value} articles`, 'Count']}
                    contentStyle={{
                      backgroundColor: 'rgba(15, 23, 42, 0.9)',
                      border: 'none',
                      borderRadius: '6px',
                      color: '#f8fafc',
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-slate-900 dark:text-white flex items-center">
              <EyeIcon className="h-4 w-4 mr-2 text-slate-500" />
              Top Articles by Views
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {topArticles.map((article, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center">
                      <Badge variant="outline" className="mr-2 text-xs">
                        {article.id}
                      </Badge>
                      <span className="text-sm font-medium text-slate-700 dark:text-slate-300 truncate max-w-[180px]">
                        {article.title}
                      </span>
                    </div>
                    <div className="flex items-center mt-1 text-xs text-slate-500">
                      <EyeIcon className="h-3 w-3 mr-1" />
                      <span>{article.views} views</span>
                      <span className="mx-1">•</span>
                      <ThumbsUpIcon className="h-3 w-3 mr-1" />
                      <span>{article.helpful}% helpful</span>
                    </div>
                  </div>
                  <ArrowRightIcon className="h-4 w-4 text-slate-400" />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-slate-900 dark:text-white flex items-center">
              <FolderIcon className="h-4 w-4 mr-2 text-slate-500" />
              Top Categories
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {topCategories.map((category, index) => (
                <div key={index}>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-medium text-slate-700 dark:text-slate-300 flex items-center">
                      <FolderIcon className="h-3.5 w-3.5 mr-1.5 text-slate-400" />
                      {category.name}
                    </span>
                    <span className="text-sm text-slate-500">
                      {category.views} views
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-slate-100 dark:bg-slate-800">
                    <div
                      className="h-2 rounded-full bg-teal-500"
                      style={{
                        width: `${Math.min(100, topCategories[0] ? (category.views / topCategories[0].views) * 100 : 0)}%`,
                      }}
                    ></div>
                  </div>
                  <div className="text-xs text-slate-500 mt-1">
                    {category.articles} articles
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-slate-900 dark:text-white flex items-center">
              <TagIcon className="h-4 w-4 mr-2 text-slate-500" />
              Top Tags
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2 mb-4">
              {topTags.map((tag, index) => (
                <Badge
                  key={index}
                  variant="outline"
                  className="flex items-center"
                >
                  <TagIcon className="h-3 w-3 mr-1" />
                  {tag.name}
                  <span className="ml-1 text-xs text-slate-500">
                    ({tag.views})
                  </span>
                </Badge>
              ))}
            </div>
            <div className="space-y-2">
              {topTags.slice(0, 3).map((tag, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-2 rounded-md bg-slate-50 dark:bg-slate-800"
                >
                  <div className="flex items-center">
                    <TagIcon className="h-4 w-4 text-slate-500 mr-2" />
                    <span className="text-sm text-slate-700 dark:text-slate-300">
                      {tag.name}
                    </span>
                  </div>
                  <div className="text-xs text-slate-500">
                    {tag.articles} articles • {tag.views} views
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-slate-900 dark:text-white flex items-center">
              <UsersIcon className="h-4 w-4 mr-2 text-slate-500" />
              User Engagement
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-slate-50 dark:bg-slate-800 p-4 rounded-md">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-slate-700 dark:text-slate-300 flex items-center">
                    <ClockIcon className="h-3.5 w-3.5 mr-1.5 text-slate-400" />
                    Avg. Time on Page
                  </span>
                  <span className="text-sm font-medium text-slate-900 dark:text-white">
                    3m 42s
                  </span>
                </div>
                <div className="text-xs text-slate-500">
                  +18s compared to previous period
                </div>
              </div>
              <div className="bg-slate-50 dark:bg-slate-800 p-4 rounded-md">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-slate-700 dark:text-slate-300 flex items-center">
                    <UsersIcon className="h-3.5 w-3.5 mr-1.5 text-slate-400" />
                    Unique Visitors
                  </span>
                  <span className="text-sm font-medium text-slate-900 dark:text-white">
                    4,823
                  </span>
                </div>
                <div className="text-xs text-slate-500">
                  +12% compared to previous period
                </div>
              </div>
              <div className="bg-slate-50 dark:bg-slate-800 p-4 rounded-md">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-slate-700 dark:text-slate-300 flex items-center">
                    <CheckCircleIcon className="h-3.5 w-3.5 mr-1.5 text-slate-400" />
                    Resolution Rate
                  </span>
                  <span className="text-sm font-medium text-slate-900 dark:text-white">
                    78%
                  </span>
                </div>
                <div className="text-xs text-slate-500">
                  +5% compared to previous period
                </div>
              </div>
              <div className="bg-slate-50 dark:bg-slate-800 p-4 rounded-md">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-slate-700 dark:text-slate-300 flex items-center">
                    <HelpCircleIcon className="h-3.5 w-3.5 mr-1.5 text-slate-400" />
                    Ticket Deflection
                  </span>
                  <span className="text-sm font-medium text-slate-900 dark:text-white">
                    32%
                  </span>
                </div>
                <div className="text-xs text-slate-500">
                  +8% compared to previous period
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-slate-900 dark:text-white flex items-center">
              <BarChart3Icon className="h-4 w-4 mr-2 text-slate-500" />
              Content Health
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
                    Articles with high satisfaction (&gt;90%)
                  </span>
                  <span className="text-sm text-green-500 font-medium">42</span>
                </div>
                <div className="h-2 rounded-full bg-slate-100 dark:bg-slate-800">
                  <div
                    className="h-2 rounded-full bg-green-500"
                    style={{
                      width: '58%',
                    }}
                  ></div>
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
                    Articles with medium satisfaction (70-90%)
                  </span>
                  <span className="text-sm text-amber-500 font-medium">24</span>
                </div>
                <div className="h-2 rounded-full bg-slate-100 dark:bg-slate-800">
                  <div
                    className="h-2 rounded-full bg-amber-500"
                    style={{
                      width: '33%',
                    }}
                  ></div>
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
                    Articles needing improvement (&lt;70%)
                  </span>
                  <span className="text-sm text-red-500 font-medium">6</span>
                </div>
                <div className="h-2 rounded-full bg-slate-100 dark:bg-slate-800">
                  <div
                    className="h-2 rounded-full bg-red-500"
                    style={{
                      width: '9%',
                    }}
                  ></div>
                </div>
              </div>
              <div className="bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-md p-3 mt-4">
                <div className="flex items-start">
                  <AlertCircleIcon className="h-5 w-5 text-amber-500 mr-2 mt-0.5" />
                  <div>
                    <div className="text-sm font-medium text-amber-800 dark:text-amber-400">
                      Content Improvement Opportunities
                    </div>
                    <div className="text-xs text-amber-700 dark:text-amber-500 mt-1">
                      6 articles have been flagged for improvement based on user
                      feedback and low satisfaction ratings.
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <ExportDialog
        open={exportDialog.open}
        onOpenChange={(open: boolean) =>
          setExportDialog({
            ...exportDialog,
            open,
          })
        }
        reportName={exportDialog.reportName}
        reportType="excel"
      />

      <FilterDialog
        open={filterDialogOpen}
        onOpenChange={setFilterDialogOpen}
        title="Filter Knowledge Metrics"
        description="Select the filters to apply to the analytics data"
        filterOptions={filterOptions}
        onApplyFilters={handleApplyFilters}
      />
    </div>
  )
}
