"use client";

import React, { useState } from 'react'
import { Button } from '@athlon/ui'
import { Input } from '@athlon/ui'
import {
  SearchIcon,
  FilterIcon,
  PlusIcon,
  TagIcon,
  FolderIcon,
  FileTextIcon,
  MoreHorizontalIcon,
  EyeIcon,
  ThumbsUpIcon,
  CalendarIcon,
  UsersIcon,
} from 'lucide-react'
import { Badge } from '@athlon/ui'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@athlon/ui'
import { Card, CardContent, CardHeader, CardTitle } from '@athlon/ui'
import { Avatar, AvatarFallback, AvatarImage } from '@athlon/ui'
import { mockKnowledgeArticles } from '../../../../../admin/src/app/lib/mock-data'
import { formatDate } from '../../../../../admin/src/app/lib/utils'
// Extended mock categories
const mockCategories = [
  {
    id: 'cat-1',
    name: 'Access Management',
    count: 12,
  },
  {
    id: 'cat-2',
    name: 'Network',
    count: 8,
  },
  {
    id: 'cat-3',
    name: 'Procurement',
    count: 5,
  },
  {
    id: 'cat-4',
    name: 'Software',
    count: 15,
  },
  {
    id: 'cat-5',
    name: 'Hardware',
    count: 10,
  },
  {
    id: 'cat-6',
    name: 'Security',
    count: 7,
  },
]
// Extended mock tags
const mockTags = [
  {
    id: 'tag-1',
    name: 'password',
    count: 8,
  },
  {
    id: 'tag-2',
    name: 'vpn',
    count: 6,
  },
  {
    id: 'tag-3',
    name: 'hardware',
    count: 12,
  },
  {
    id: 'tag-4',
    name: 'software',
    count: 15,
  },
  {
    id: 'tag-5',
    name: 'email',
    count: 9,
  },
  {
    id: 'tag-6',
    name: 'printer',
    count: 5,
  },
  {
    id: 'tag-7',
    name: 'network',
    count: 7,
  },
  {
    id: 'tag-8',
    name: 'security',
    count: 10,
  },
]
interface KnowledgeBasePageProps {
  onViewArticle?: (articleId: string) => void
}
export default function KnowledgeBasePage({ onViewArticle }: KnowledgeBasePageProps) {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
  // Filter articles based on search query and selected category
  const filteredArticles = mockKnowledgeArticles.filter(
    (article) =>
      (searchQuery === '' ||
        article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        article.tags.some((tag) =>
          tag.toLowerCase().includes(searchQuery.toLowerCase()),
        )) &&
      (selectedCategory === null || article.category === selectedCategory),
  )
  return (
    <div className="space-y-6 p-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-xl font-semibold text-slate-900 dark:text-white">
            Knowledge Articles
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Browse, search, and manage knowledge base content
          </p>
        </div>
      </div>
      <div className="flex flex-col md:flex-row gap-6">
        {/* Sidebar */}
        <div className="w-full md:w-64 space-y-6">
          <Card>
            <CardHeader className="py-3">
              <CardTitle className="text-sm font-medium text-slate-900 dark:text-white">
                Categories
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-0 pb-3">
              <div className="space-y-1">
                <button
                  className={`w-full text-left px-2 py-1.5 text-sm rounded-md ${selectedCategory === null ? 'bg-secondary text-white dark:bg-muted dark:text-white font-medium' : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'}`}
                  onClick={() => setSelectedCategory(null)}
                >
                  All Categories
                </button>
                {mockCategories.map((category) => (
                  <button
                    key={category.id}
                    className={`w-full text-left px-2 py-1.5 text-sm rounded-md flex justify-between items-center ${selectedCategory === category.name ? 'bg-teal-50 text-teal-600 dark:bg-secondary dark:text-white font-medium' : 'text-white hover:bg-secondary'}`}
                    onClick={() => setSelectedCategory(category.name)}
                  >
                    <span className="flex items-center">
                      <FolderIcon className="h-3.5 w-3.5 mr-1.5 text-slate-400 dark:text-white hover:text-white" />
                      {category.name}
                    </span>
                    <span className="text-xs text-slate-400">
                      {category.count}
                    </span>
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="py-3">
              <CardTitle className="text-sm font-medium text-slate-900 dark:text-white">
                Popular Tags
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-0 pb-3">
              <div className="flex flex-wrap gap-2">
                {mockTags.map((tag) => (
                  <div key={tag.id} className="flex items-center">
                    <Badge
                      variant="outline"
                      className="cursor-pointer hover:bg-secondary hover:text-white"
                      onClick={() => setSearchQuery(tag.name)}
                    >
                      <TagIcon className="h-3 w-3 mr-1" />
                      {tag.name}
                      <span className="ml-1 text-xs text-slate-400">
                        ({tag.count})
                      </span>
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="py-3">
              <CardTitle className="text-sm font-medium text-slate-900 dark:text-white">
                Quick Stats
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-0 pb-3">
              <div className="space-y-3 text-sm">
                <div className="flex justify-between items-center">
                  <span className="text-slate-600 dark:text-slate-300">
                    Total Articles
                  </span>
                  <span className="font-medium text-slate-900 dark:text-white">
                    {mockKnowledgeArticles.length}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-600 dark:text-slate-300">
                    Published
                  </span>
                  <span className="font-medium text-slate-900 dark:text-white">
                    {
                      mockKnowledgeArticles.filter(
                        (a) => a.status === 'Published',
                      ).length
                    }
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-600 dark:text-slate-300">
                    Drafts
                  </span>
                  <span className="font-medium text-slate-900 dark:text-white">
                    {
                      mockKnowledgeArticles.filter((a) => a.status === 'Draft')
                        .length
                    }
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
        {/* Main content */}
        <div className="flex-1 space-y-6">
          <div className="flex flex-col sm:flex-row items-center gap-4 justify-between">
            <div className="relative w-full">
              <SearchIcon className="absolute left-2.5 top-2.5 h-4 w-4 text-slate-500" />
              <Input
                placeholder="Search articles..."
                className="pl-8"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <div className="flex items-center gap-2 w-full sm:w-auto">
              <Button variant="outline" size="sm">
                <FilterIcon className="mr-2 h-4 w-4" />
                Filter
              </Button>
            </div>
          </div>
          {filteredArticles.length === 0 ? (
            <div className="text-center p-8 border rounded-md dark:border-slate-800">
              <FileTextIcon className="h-12 w-12 mx-auto text-slate-300 dark:text-slate-600 mb-4" />
              <h3 className="text-lg font-medium mb-1 text-slate-900 dark:text-white">
                No articles found
              </h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 mb-4">
                Try adjusting your search or filter criteria
              </p>
              <Button
                onClick={() => {
                  setSearchQuery('')
                  setSelectedCategory(null)
                }}
              >
                Clear Filters
              </Button>
            </div>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {filteredArticles.map((article) => (
                <Card
                  key={article.id}
                  className="overflow-hidden cursor-pointer hover:shadow-md transition-shadow"
                  onClick={() => onViewArticle && onViewArticle(article.id)}
                >
                  <div
                    className={`h-1 ${article.status === 'Published' ? 'bg-teal-500' : 'bg-amber-500'}`}
                  />
                  <CardHeader className="p-4 pb-2">
                    <div className="flex justify-between items-start">
                      <CardTitle className="text-base line-clamp-2 mb-1 text-slate-900 dark:text-white">
                        {article.title}
                      </CardTitle>
                      <DropdownMenu>
                        <DropdownMenuTrigger
                          asChild
                          onClick={(e) => e.stopPropagation()}
                        >
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8"
                          >
                            <MoreHorizontalIcon className="h-4 w-4 text-slate-500 dark:text-slate-400" />
                            <span className="sr-only">Actions</span>
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent
                          align="end"
                          className="dark:text-white"
                        >
                          <DropdownMenuLabel>Actions</DropdownMenuLabel>
                          <DropdownMenuItem
                            onClick={(e) => {
                              e.stopPropagation()
                              onViewArticle && onViewArticle(article.id)
                            }}
                          >
                            View Article
                          </DropdownMenuItem>
                          <DropdownMenuItem>Edit Article</DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem>View Analytics</DropdownMenuItem>
                          <DropdownMenuItem>Publish/Unpublish</DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem className="text-red-600 dark:text-red-400">
                            Delete Article
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                    <Badge
                      variant={
                        article.status === 'Published' ? 'default' : 'destructive'
                      }
                      className="mt-1"
                    >
                      {article.status}
                    </Badge>
                  </CardHeader>
                  <CardContent className="p-4 pt-2 space-y-3">
                    <div className="flex items-center text-sm text-slate-500 dark:text-slate-400">
                      <FolderIcon className="h-3.5 w-3.5 mr-1.5" />
                      {article.category}
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {article.tags.slice(0, 3).map((tag, index) => (
                        <Badge
                          key={index}
                          variant="outline"
                          className="text-xs"
                        >
                          {tag}
                        </Badge>
                      ))}
                      {article.tags.length > 3 && (
                        <Badge variant="outline" className="text-xs">
                          +{article.tags.length - 3}
                        </Badge>
                      )}
                    </div>
                    <div className="flex items-center justify-between pt-2 border-t dark:border-slate-800">
                      <div className="flex items-center text-sm">
                        <Avatar className="h-6 w-6 mr-2">
                          <AvatarImage src={article.author?.avatar} />
                          <AvatarFallback>
                            {article.author?.name?.charAt(0) || 'U'}
                          </AvatarFallback>
                        </Avatar>
                        <span className="text-xs text-slate-500 dark:text-slate-400">
                          Updated {formatDate(article.updated_at)}
                        </span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <div className="flex items-center text-xs text-slate-500 dark:text-slate-400">
                          <EyeIcon className="h-3.5 w-3.5 mr-1" />
                          {article.views.user + article.views.admin}
                        </div>
                        <div className="flex items-center text-xs text-slate-500 dark:text-slate-400">
                          <ThumbsUpIcon className="h-3.5 w-3.5 mr-1" />
                          {article.helpful_percentage}%
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
