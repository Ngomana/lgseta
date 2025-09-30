"use client";

import React, { useState } from 'react'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@athlon/ui'
import { KnowledgeBasePage } from './knowledge.base.page'
import { KnowledgeCategories } from './knowledge.categories'
import { KnowledgeArticleView } from './knowledge.article.view'
import { KnowledgeArticleEdit } from './knowledge.article.edit'
import { KnowledgeTags } from './knowledge.tags'
import { KnowledgeSearchLogs } from './knowledge.search.logs'
import { KnowledgeFeedback } from './knowledge.feedback'
import { KnowledgeMetrics } from './knowledge.metrics'
import { Button } from '@athlon/ui'
import {
  FileTextIcon,
  FolderIcon,
  TagIcon,
  SearchIcon,
  BarChart3Icon,
  ThumbsUpIcon,
  PlusIcon,
} from 'lucide-react'

export default function KnowledgePage() {
  const [activeTab, setActiveTab] = useState('articles')
  const [selectedArticleId, setSelectedArticleId] = useState<string | null>(
    null,
  )
  const [isCreatingArticle, setIsCreatingArticle] = useState(false)
  const handleViewArticle = (articleId: string) => {
    setSelectedArticleId(articleId)
  }
  const handleBackToList = () => {
    setSelectedArticleId(null)
    setIsCreatingArticle(false)
  }
  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
          Knowledge Base
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Manage knowledge articles and documentation
        </p>
      </div>
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <div className="flex items-center justify-between mb-4">
          <TabsList>
            <TabsTrigger value="articles" className="flex items-center">
              <FileTextIcon className="h-4 w-4 mr-2" />
              Articles
            </TabsTrigger>
            <TabsTrigger value="categories" className="flex items-center">
              <FolderIcon className="h-4 w-4 mr-2" />
              Categories
            </TabsTrigger>
            <TabsTrigger value="tags" className="flex items-center">
              <TagIcon className="h-4 w-4 mr-2" />
              Tags
            </TabsTrigger>
            <TabsTrigger value="search-logs" className="flex items-center">
              <SearchIcon className="h-4 w-4 mr-2" />
              Search Logs
            </TabsTrigger>
            <TabsTrigger value="feedback" className="flex items-center">
              <ThumbsUpIcon className="h-4 w-4 mr-2" />
              Feedback
            </TabsTrigger>
            <TabsTrigger value="metrics" className="flex items-center">
              <BarChart3Icon className="h-4 w-4 mr-2" />
              Metrics
            </TabsTrigger>
          </TabsList>
          {activeTab === 'articles' &&
            !selectedArticleId &&
            !isCreatingArticle && (
              <Button onClick={() => setIsCreatingArticle(true)}>
                <PlusIcon className="mr-2 h-4 w-4" />
                New Article
              </Button>
            )}
        </div>
        <TabsContent value="articles" className="mt-0">
          {selectedArticleId ? (
            <KnowledgeArticleView
              articleId={selectedArticleId}
              onBack={handleBackToList}
            />
          ) : isCreatingArticle ? (
            <KnowledgeArticleEdit onCancel={handleBackToList} />
          ) : (
            <KnowledgeBasePage onViewArticle={handleViewArticle} />
          )}
        </TabsContent>
        <TabsContent value="categories" className="mt-0">
          <KnowledgeCategories />
        </TabsContent>
        <TabsContent value="tags" className="mt-0">
          <KnowledgeTags />
        </TabsContent>
        <TabsContent value="search-logs" className="mt-0">
          <KnowledgeSearchLogs />
        </TabsContent>
        <TabsContent value="feedback" className="mt-0">
          <KnowledgeFeedback />
        </TabsContent>
        <TabsContent value="metrics" className="mt-0">
          <KnowledgeMetrics />
        </TabsContent>
      </Tabs>
    </div>
  )
}
