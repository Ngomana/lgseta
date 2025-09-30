"use client";

import React, { useState } from 'react'
import { Button } from '@athlon/ui'
import { Input } from '@athlon/ui'
import { Badge } from '@athlon/ui'
import {
  SearchIcon,
  PlusIcon,
  TagIcon,
  XIcon,
  BarChart3Icon,
  ArrowUpIcon,
  ArrowDownIcon,
  EditIcon,
  TrashIcon,
  CheckIcon,
  SaveIcon,
} from 'lucide-react'
// Mock tags data
const mockTags = [
  {
    id: 'tag-1',
    name: 'password',
    count: 42,
    articles: ['KB-001', 'KB-004', 'KB-008'],
  },
  {
    id: 'tag-2',
    name: 'vpn',
    count: 28,
    articles: ['KB-002', 'KB-007'],
  },
  {
    id: 'tag-3',
    name: 'hardware',
    count: 35,
    articles: ['KB-003', 'KB-009', 'KB-011'],
  },
  {
    id: 'tag-4',
    name: 'software',
    count: 47,
    articles: ['KB-005', 'KB-010', 'KB-012'],
  },
  {
    id: 'tag-5',
    name: 'account',
    count: 31,
    articles: ['KB-001', 'KB-008'],
  },
  {
    id: 'tag-6',
    name: 'network',
    count: 24,
    articles: ['KB-002', 'KB-007'],
  },
  {
    id: 'tag-7',
    name: 'email',
    count: 19,
    articles: ['KB-013', 'KB-014'],
  },
  {
    id: 'tag-8',
    name: 'printer',
    count: 15,
    articles: ['KB-015'],
  },
  {
    id: 'tag-9',
    name: 'security',
    count: 29,
    articles: ['KB-016', 'KB-017', 'KB-018'],
  },
  {
    id: 'tag-10',
    name: 'mobile',
    count: 22,
    articles: ['KB-019', 'KB-020'],
  },
]
export function KnowledgeTags() {
  const [searchQuery, setSearchQuery] = useState('')
  const [sortBy, setSortBy] = useState<'name' | 'count'>('count')
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('desc')
  const [editingTagId, setEditingTagId] = useState<string | null>(null)
  const [editedTagName, setEditedTagName] = useState('')
  const [newTagName, setNewTagName] = useState('')
  // Filter and sort tags
  const filteredTags = mockTags
    .filter((tag) => tag.name.toLowerCase().includes(searchQuery.toLowerCase()))
    .sort((a, b) => {
      if (sortBy === 'name') {
        return sortDirection === 'asc'
          ? a.name.localeCompare(b.name)
          : b.name.localeCompare(a.name)
      } else {
        return sortDirection === 'asc' ? a.count - b.count : b.count - a.count
      }
    })
  const toggleSort = (column: 'name' | 'count') => {
    if (sortBy === column) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc')
    } else {
      setSortBy(column)
      setSortDirection('desc')
    }
  }
  const handleEditTag = (tag: (typeof mockTags)[0]) => {
    setEditingTagId(tag.id)
    setEditedTagName(tag.name)
  }
  const handleSaveTag = () => {
    // In a real app, you would update the tag in the database
    setEditingTagId(null)
  }
  const handleAddTag = () => {
    if (newTagName.trim()) {
      // In a real app, you would add the tag to the database
      setNewTagName('')
    }
  }
  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div className="relative w-full md:w-96">
          <SearchIcon className="absolute left-2.5 top-2.5 h-4 w-4 text-slate-500" />
          <Input
            placeholder="Search tags..."
            className="pl-8"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <div className="flex items-center gap-2">
          <div className="relative w-full md:w-auto">
            <Input
              placeholder="New tag name..."
              value={newTagName}
              onChange={(e) => setNewTagName(e.target.value)}
              className="pr-20"
            />
            <Button
              size="sm"
              className="absolute right-0.5 top-0.5 h-7"
              onClick={handleAddTag}
              disabled={!newTagName.trim()}
            >
              <PlusIcon className="h-3.5 w-3.5 mr-1" />
              Add
            </Button>
          </div>
        </div>
      </div>
      <div className="rounded-md border dark:border-slate-800">
        <div className="overflow-x-auto">
          <table className="w-full divide-y divide-slate-200 dark:divide-slate-800">
            <thead className="bg-slate-50 dark:bg-slate-800/50">
              <tr>
                <th className="px-4 py-3 text-left text-sm font-medium text-slate-500 dark:text-slate-400">
                  <div
                    className="flex items-center cursor-pointer"
                    onClick={() => toggleSort('name')}
                  >
                    <TagIcon className="h-4 w-4 mr-2" />
                    Tag Name
                    {sortBy === 'name' &&
                      (sortDirection === 'asc' ? (
                        <ArrowUpIcon className="ml-2 h-4 w-4" />
                      ) : (
                        <ArrowDownIcon className="ml-2 h-4 w-4" />
                      ))}
                  </div>
                </th>
                <th
                  className="px-4 py-3 text-left text-sm font-medium text-slate-500 dark:text-slate-400 cursor-pointer"
                  onClick={() => toggleSort('count')}
                >
                  <div className="flex items-center">
                    <BarChart3Icon className="h-4 w-4 mr-2" />
                    Usage Count
                    {sortBy === 'count' &&
                      (sortDirection === 'asc' ? (
                        <ArrowUpIcon className="ml-2 h-4 w-4" />
                      ) : (
                        <ArrowDownIcon className="ml-2 h-4 w-4" />
                      ))}
                  </div>
                </th>
                <th className="px-4 py-3 text-left text-sm font-medium text-slate-500 dark:text-slate-400">
                  Sample Articles
                </th>
                <th className="px-4 py-3 text-right text-sm font-medium text-slate-500 dark:text-slate-400">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
              {filteredTags.map((tag) => (
                <tr
                  key={tag.id}
                  className="hover:bg-slate-50 dark:hover:bg-slate-800/50"
                >
                  <td className="px-4 py-3 text-sm">
                    {editingTagId === tag.id ? (
                      <Input
                        value={editedTagName}
                        onChange={(e) => setEditedTagName(e.target.value)}
                        className="h-8 text-sm"
                        autoFocus
                      />
                    ) : (
                      <Badge
                        variant="outline"
                        className="font-normal text-slate-700 dark:text-slate-300"
                      >
                        <TagIcon className="h-3.5 w-3.5 mr-1.5" />
                        {tag.name}
                      </Badge>
                    )}
                  </td>
                  <td className="px-4 py-3 text-sm text-slate-700 dark:text-slate-300">
                    <div className="flex items-center">
                      <BarChart3Icon className="h-3.5 w-3.5 mr-1.5 text-slate-400" />
                      {tag.count} articles
                    </div>
                  </td>
                  <td className="px-4 py-3 text-sm text-slate-500 dark:text-slate-400">
                    <div className="flex flex-wrap gap-1">
                      {tag.articles.slice(0, 3).map((articleId) => (
                        <Badge
                          key={articleId}
                          variant="secondary"
                          className="text-xs"
                        >
                          {articleId}
                        </Badge>
                      ))}
                      {tag.articles.length > 3 && (
                        <Badge variant="secondary" className="text-xs">
                          +{tag.articles.length - 3} more
                        </Badge>
                      )}
                    </div>
                  </td>
                  <td className="px-4 py-3 text-sm text-right">
                    <div className="flex items-center justify-end gap-1">
                      {editingTagId === tag.id ? (
                        <>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="h-8 w-8 p-0"
                            onClick={handleSaveTag}
                          >
                            <SaveIcon className="h-4 w-4 text-green-500" />
                            <span className="sr-only">Save</span>
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="h-8 w-8 p-0"
                            onClick={() => setEditingTagId(null)}
                          >
                            <XIcon className="h-4 w-4 text-red-500" />
                            <span className="sr-only">Cancel</span>
                          </Button>
                        </>
                      ) : (
                        <>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="h-8 w-8 p-0"
                            onClick={() => handleEditTag(tag)}
                          >
                            <EditIcon className="h-4 w-4 text-slate-500 dark:text-slate-400" />
                            <span className="sr-only">Edit</span>
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="h-8 w-8 p-0"
                          >
                            <TrashIcon className="h-4 w-4 text-slate-500 dark:text-slate-400" />
                            <span className="sr-only">Delete</span>
                          </Button>
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
