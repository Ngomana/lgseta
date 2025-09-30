"use client";

import React, { useState } from 'react'
import { Button } from '@athlon/ui'
import { Input } from '@athlon/ui'
import { Textarea } from '@athlon/ui'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@athlon/ui'
import {
  AlertCircleIcon,
  CalendarIcon,
  CheckIcon,
  ChevronDownIcon,
  FileTextIcon,
  PlusIcon,
  SaveIcon,
  TagIcon,
  TrashIcon,
  XIcon,
} from 'lucide-react'
import { Badge } from '@athlon/ui'
import { Card, CardContent, CardHeader, CardTitle } from '@athlon/ui'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@athlon/ui'
import { mockKnowledgeArticles } from '../../lib/mock-data'
interface KnowledgeArticleEditProps {
  article?: (typeof mockKnowledgeArticles)[0]
  onCancel: () => void
}
export function KnowledgeArticleEdit({
  article,
  onCancel,
}: KnowledgeArticleEditProps) {
  const isNew = !article
  const [title, setTitle] = useState(article?.title || '')
  const [content, setContent] = useState(article?.content || '')
  const [category, setCategory] = useState(article?.category || '')
  const [tags, setTags] = useState(article?.tags || [])
  const [newTag, setNewTag] = useState('')
  const [status, setStatus] = useState(article?.status || 'Draft')
  const [activeTab, setActiveTab] = useState('content')
  const handleAddTag = () => {
    if (newTag && !tags.includes(newTag)) {
      setTags([...tags, newTag])
      setNewTag('')
    }
  }
  const handleRemoveTag = (tag: string) => {
    setTags(tags.filter((t) => t !== tag))
  }
  // Mock categories
  const categories = [
    'Access Management',
    'Network',
    'Procurement',
    'Software',
    'Hardware',
    'Security',
  ]
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
          {isNew ? 'Create New Article' : 'Edit Article'}
        </h1>
        <div className="flex items-center gap-2">
          <Button variant="outline" onClick={onCancel}>
            <XIcon className="h-4 w-4 mr-1" />
            Cancel
          </Button>
          <Button>
            <SaveIcon className="h-4 w-4 mr-1" />
            Save
          </Button>
        </div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardContent className="p-6">
              <div className="space-y-4">
                <div>
                  <label
                    htmlFor="title"
                    className="block text-sm font-medium mb-1 text-slate-700 dark:text-slate-200"
                  >
                    Title
                  </label>
                  <Input
                    id="title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Enter article title"
                    className="w-full"
                  />
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="px-6 py-4 border-b dark:border-slate-700">
              <div className="flex items-center justify-between">
                <CardTitle>Article Content</CardTitle>
                <Tabs value={activeTab} onValueChange={setActiveTab}>
                  <TabsList>
                    <TabsTrigger value="content">Content</TabsTrigger>
                    <TabsTrigger value="preview">Preview</TabsTrigger>
                  </TabsList>
                </Tabs>
              </div>
            </CardHeader>
            <CardContent className="p-6">
              <TabsContent value="content" className="mt-0">
                <Textarea
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  placeholder="Write your article content here..."
                  className="min-h-[400px] resize-y"
                />
                <div className="mt-2 text-xs text-slate-500 dark:text-slate-400">
                  Supports Markdown formatting
                </div>
              </TabsContent>
              <TabsContent value="preview" className="mt-0">
                <div className="border rounded-md p-4 min-h-[400px] prose max-w-none dark:prose-invert dark:text-slate-300">
                  {content ? (
                    <div>
                      <p>{content}</p>
                      <p className="italic text-slate-500 dark:text-slate-400">
                        (Markdown preview would render here)
                      </p>
                    </div>
                  ) : (
                    <div className="flex items-center justify-center h-full text-slate-400 dark:text-slate-500">
                      No content to preview
                    </div>
                  )}
                </div>
              </TabsContent>
            </CardContent>
          </Card>
        </div>
        <div className="space-y-6">
          <Card>
            <CardHeader className="py-3">
              <CardTitle className="text-sm font-medium">
                Article Settings
              </CardTitle>
            </CardHeader>
            <CardContent className="py-0 pb-3 space-y-4">
              <div>
                <label
                  htmlFor="status"
                  className="block text-xs font-medium mb-1 text-slate-700 dark:text-slate-200"
                >
                  Status
                </label>
                <Select value={status} onValueChange={setStatus}>
                  <SelectTrigger id="status">
                    <SelectValue placeholder="Select status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Draft">Draft</SelectItem>
                    <SelectItem value="Published">Published</SelectItem>
                    <SelectItem value="Archived">Archived</SelectItem>
                  </SelectContent>
                </Select>
                {status === 'Published' && (
                  <div className="flex items-center mt-2 text-xs text-green-600 dark:text-green-400">
                    <CheckIcon className="h-3 w-3 mr-1" />
                    This article will be visible to users
                  </div>
                )}
                {status === 'Draft' && (
                  <div className="flex items-center mt-2 text-xs text-amber-600 dark:text-amber-400">
                    <AlertCircleIcon className="h-3 w-3 mr-1" />
                    This article is only visible to admins
                  </div>
                )}
              </div>
              <div>
                <label
                  htmlFor="category"
                  className="block text-xs font-medium mb-1 text-slate-700 dark:text-slate-200"
                >
                  Category
                </label>
                <Select value={category} onValueChange={setCategory}>
                  <SelectTrigger id="category">
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map((cat) => (
                      <SelectItem key={cat} value={cat}>
                        {cat}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <label className="block text-xs font-medium mb-2 text-slate-700 dark:text-slate-200">
                  Tags
                </label>
                <div className="flex flex-wrap gap-2 mb-2">
                  {tags.map((tag, index) => (
                    <Badge
                      key={index}
                      variant="outline"
                      className="text-xs flex items-center gap-1"
                    >
                      <TagIcon className="h-3 w-3" />
                      {tag}
                      <button
                        onClick={() => handleRemoveTag(tag)}
                        className="ml-1 hover:text-red-500"
                      >
                        <XIcon className="h-3 w-3" />
                      </button>
                    </Badge>
                  ))}
                  {tags.length === 0 && (
                    <div className="text-xs text-slate-500 dark:text-slate-400">
                      No tags added yet
                    </div>
                  )}
                </div>
                <div className="flex gap-2">
                  <Input
                    value={newTag}
                    onChange={(e) => setNewTag(e.target.value)}
                    placeholder="Add a tag"
                    className="text-xs"
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault()
                        handleAddTag()
                      }
                    }}
                  />
                  <Button size="sm" onClick={handleAddTag}>
                    <PlusIcon className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="py-3">
              <CardTitle className="text-sm font-medium">
                SEO Settings
              </CardTitle>
            </CardHeader>
            <CardContent className="py-0 pb-3 space-y-4">
              <div>
                <label
                  htmlFor="seo-title"
                  className="block text-xs font-medium mb-1 text-slate-700 dark:text-slate-200"
                >
                  SEO Title
                </label>
                <Input
                  id="seo-title"
                  placeholder="SEO optimized title"
                  defaultValue={title}
                  className="text-xs"
                />
              </div>
              <div>
                <label
                  htmlFor="seo-description"
                  className="block text-xs font-medium mb-1 text-slate-700 dark:text-slate-200"
                >
                  Meta Description
                </label>
                <Textarea
                  id="seo-description"
                  placeholder="Brief description for search engines"
                  className="text-xs min-h-[80px]"
                />
                <div className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  Recommended: 150-160 characters
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="py-3">
              <CardTitle className="text-sm font-medium">
                Related Articles
              </CardTitle>
            </CardHeader>
            <CardContent className="py-0 pb-3">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <FileTextIcon className="h-4 w-4 mr-2 text-slate-400" />
                    <span className="text-sm text-slate-700 dark:text-slate-200">
                      Setting up two-factor authentication
                    </span>
                  </div>
                  <Button variant="ghost" size="sm" className="h-6 w-6 p-0">
                    <XIcon className="h-4 w-4 text-slate-500" />
                  </Button>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <FileTextIcon className="h-4 w-4 mr-2 text-slate-400" />
                    <span className="text-sm text-slate-700 dark:text-slate-200">
                      Account lockout policy
                    </span>
                  </div>
                  <Button variant="ghost" size="sm" className="h-6 w-6 p-0">
                    <XIcon className="h-4 w-4 text-slate-500" />
                  </Button>
                </div>
              </div>
              <Button variant="outline" size="sm" className="w-full mt-3">
                <PlusIcon className="h-4 w-4 mr-1" />
                Add Related Article
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
