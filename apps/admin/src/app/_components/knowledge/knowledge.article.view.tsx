"use client";

import React, { useState } from 'react'
import { Button } from '@athlon/ui'
import { Badge } from '@athlon/ui'
import { Avatar, AvatarFallback, AvatarImage } from '@athlon/ui'
import { mockKnowledgeArticles } from '../../lib/mock-data'
import { formatDate } from '../../lib/utils'
import {
  CalendarIcon,
  ChevronLeftIcon,
  EditIcon,
  EyeIcon,
  FileTextIcon,
  FolderIcon,
  LinkIcon,
  MoreHorizontalIcon,
  PrinterIcon,
  ShareIcon,
  TagIcon,
  ThumbsDownIcon,
  ThumbsUpIcon,
  UsersIcon,
} from 'lucide-react'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@athlon/ui'
import { Card, CardContent, CardHeader, CardTitle } from '@athlon/ui'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@athlon/ui'
import { KnowledgeArticleEdit } from './knowledge.article.edit'

interface KnowledgeArticleViewProps {
  articleId: string
  onBack: () => void
}

export function KnowledgeArticleView({
  articleId,
  onBack,
}: KnowledgeArticleViewProps) {
  const [isEditing, setIsEditing] = useState(false)
  const article = mockKnowledgeArticles.find((a) => a.id === articleId)
  if (!article) {
    return (
      <div className="text-center p-8">
        <h3 className="text-lg font-medium mb-2 text-slate-900 dark:text-white">
          Article not found
        </h3>
        <Button onClick={onBack}>Back to Articles</Button>
      </div>
    )
  }
  if (isEditing) {
    return (
      <KnowledgeArticleEdit
        article={article}
        onCancel={() => setIsEditing(false)}
      />
    )
  }
  // Mock related articles
  const relatedArticles = [
    {
      id: 'KB-004',
      title: 'Common password reset issues',
      views: 87,
    },
    {
      id: 'KB-005',
      title: 'Setting up two-factor authentication',
      views: 124,
    },
    {
      id: 'KB-006',
      title: 'Account lockout policy',
      views: 56,
    },
  ]
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <Button variant="ghost" size="sm" onClick={onBack}>
            <ChevronLeftIcon className="h-4 w-4 mr-1" />
            Back
          </Button>
          <div className="flex-1 flex items-center">
            <Badge variant="outline" className="mr-2">
              {article.id}
            </Badge>
            <Badge
              variant={article.status === 'Published' ? 'default' : 'destructive'}
            >
              {article.status}
            </Badge>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setIsEditing(true)}
          >
            <EditIcon className="h-4 w-4 mr-1" />
            Edit
          </Button>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm">
                <MoreHorizontalIcon className="h-4 w-4" />
                <span className="sr-only">More</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="dark:text-white">
              <DropdownMenuLabel>Actions</DropdownMenuLabel>
              <DropdownMenuItem>
                <PrinterIcon className="h-4 w-4 mr-2" />
                Print
              </DropdownMenuItem>
              <DropdownMenuItem>
                <ShareIcon className="h-4 w-4 mr-2" />
                Share
              </DropdownMenuItem>
              <DropdownMenuItem>
                <LinkIcon className="h-4 w-4 mr-2" />
                Copy Link
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem className="text-red-600 dark:text-red-400">
                Delete Article
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        <div className="lg:w-3/4 space-y-6">
          <div>
            <h1 className="text-3xl font-bold mb-4 text-slate-900 dark:text-white">
              {article.title}
            </h1>
            <div className="flex flex-wrap items-center text-sm text-slate-500 dark:text-slate-400 gap-x-4 gap-y-2 mb-4">
              <div className="flex items-center">
                <FolderIcon className="h-4 w-4 mr-1" />
                {article.category}
              </div>
              <div className="flex items-center">
                <CalendarIcon className="h-4 w-4 mr-1" />
                Updated {formatDate(article.updated_at)}
              </div>
              <div className="flex items-center">
                <UsersIcon className="h-4 w-4 mr-1" />
                By {article.author?.name || 'Unknown'}
              </div>
              <div className="flex items-center">
                <EyeIcon className="h-4 w-4 mr-1" />
                {article.views.user + article.views.admin} views
              </div>
            </div>
            <div className="flex flex-wrap gap-2 mb-6">
              {article.tags.map((tag, index) => (
                <Badge key={index} variant="outline" className="text-xs">
                  <TagIcon className="h-3 w-3 mr-1" />
                  {tag}
                </Badge>
              ))}
            </div>
          </div>
          <div className="prose max-w-none dark:prose-invert prose-headings:text-slate-900 dark:prose-headings:text-white prose-p:text-slate-600 dark:prose-p:text-slate-300 prose-p:mb-6 prose-headings:mb-4 prose-headings:mt-8">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
              Introduction
            </h2>
            <p className="text-slate-600 dark:text-slate-300 mb-6">
              Forgetting your password happens to everyone. This article will
              guide you through the process of resetting your password and
              regaining access to your account.
            </p>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-8">
              Password Reset Process
            </h2>
            <p className="text-slate-600 dark:text-slate-300 mb-6">
              The password reset process is designed to be simple and secure.
              Follow these steps to reset your password:
            </p>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mt-6">
              Step 1: Access the Login Page
            </h3>
            <p className="text-slate-600 dark:text-slate-300 mb-6">
              Navigate to the login page of the application or service you're
              trying to access.
            </p>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mt-6">
              Step 2: Click on "Forgot Password"
            </h3>
            <p className="text-slate-600 dark:text-slate-300 mb-6">
              Look for a link labeled "Forgot Password" or "Reset Password" near
              the login form and click on it.
            </p>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mt-6">
              Step 3: Enter Your Email Address
            </h3>
            <p className="text-slate-600 dark:text-slate-300 mb-6">
              Enter the email address associated with your account and submit
              the form.
            </p>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mt-6">
              Step 4: Check Your Email
            </h3>
            <p className="text-slate-600 dark:text-slate-300 mb-6">
              Check your email inbox for a message containing a password reset
              link. If you don't see it, check your spam or junk folder.
            </p>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mt-6">
              Step 5: Create a New Password
            </h3>
            <p className="text-slate-600 dark:text-slate-300 mb-6">
              Click the reset link and follow the instructions to create a new
              password. Make sure to choose a strong password that you haven't
              used before.
            </p>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-8">
              Tips for Creating a Strong Password
            </h2>
            <ul className="space-y-2 mb-6 text-slate-600 dark:text-slate-300">
              <li>Use at least 12 characters</li>
              <li>Include a mix of uppercase and lowercase letters</li>
              <li>Add numbers and special characters</li>
              <li>
                Avoid using easily guessable information like birthdays or names
              </li>
              <li>
                Consider using a password manager to generate and store strong
                passwords
              </li>
            </ul>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-8">
              Troubleshooting
            </h2>
            <p className="text-slate-600 dark:text-slate-300 mb-6">
              If you encounter any issues during the password reset process, try
              the following:
            </p>
            <ul className="space-y-2 mb-6 text-slate-600 dark:text-slate-300">
              <li>Check that you're using the correct email address</li>
              <li>Look in your spam or junk folder for the reset email</li>
              <li>Try resetting your password again after 15 minutes</li>
              <li>Clear your browser cache and cookies</li>
              <li>
                Contact the IT help desk if you continue to experience problems
              </li>
            </ul>
          </div>
          <div className="border-t pt-6 dark:border-slate-700">
            <div className="flex items-center justify-between">
              <div className="text-sm font-medium text-slate-900 dark:text-white">
                Was this article helpful?
              </div>
              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm" className="h-9">
                  <ThumbsUpIcon className="h-4 w-4 mr-1 text-green-500" />
                  Yes
                </Button>
                <Button variant="outline" size="sm" className="h-9">
                  <ThumbsDownIcon className="h-4 w-4 mr-1 text-red-500" />
                  No
                </Button>
              </div>
            </div>
          </div>
        </div>
        <div className="lg:w-1/4 space-y-6">
          <Card>
            <CardHeader className="py-3">
              <CardTitle className="text-sm font-medium text-slate-900 dark:text-white">
                Article Information
              </CardTitle>
            </CardHeader>
            <CardContent className="py-0 pb-3 space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-xs text-slate-500 dark:text-slate-400">
                  Created
                </span>
                <span className="text-xs font-medium text-slate-700 dark:text-slate-200">
                  {formatDate(article.updated_at)}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-xs text-slate-500 dark:text-slate-400">
                  Last Updated
                </span>
                <span className="text-xs font-medium text-slate-700 dark:text-slate-200">
                  {formatDate(article.updated_at)}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-xs text-slate-500 dark:text-slate-400">
                  Author
                </span>
                <div className="flex items-center">
                  <Avatar className="h-4 w-4 mr-1">
                    <AvatarImage src={article.author?.avatar} />
                    <AvatarFallback>
                      {article.author?.name?.charAt(0) || 'U'}
                    </AvatarFallback>
                  </Avatar>
                  <span className="text-xs font-medium text-slate-700 dark:text-slate-200">
                    {article.author?.name || 'Unknown'}
                  </span>
                </div>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-xs text-slate-500 dark:text-slate-400">
                  Category
                </span>
                <span className="text-xs font-medium text-slate-700 dark:text-slate-200">
                  {article.category}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-xs text-slate-500 dark:text-slate-400">
                  Helpfulness
                </span>
                <span className="text-xs font-medium text-slate-700 dark:text-slate-200">
                  {article.helpful_percentage}% positive
                </span>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="py-3">
              <CardTitle className="text-sm font-medium text-slate-900 dark:text-white">
                Related Articles
              </CardTitle>
            </CardHeader>
            <CardContent className="py-0 pb-3 space-y-3">
              {relatedArticles.map((related) => (
                <div key={related.id} className="group">
                  <div className="flex items-start">
                    <FileTextIcon className="h-4 w-4 mt-0.5 mr-2 text-slate-400" />
                    <div>
                      <div className="text-sm font-medium text-slate-700 dark:text-slate-200 group-hover:text-[#10b981] dark:group-hover:text-[#10b981] transition-colors">
                        {related.title}
                      </div>
                      <div className="text-xs text-slate-500 dark:text-slate-400 flex items-center">
                        <EyeIcon className="h-3 w-3 mr-1" />
                        {related.views} views
                      </div>
                    </div>
                  </div>
                </div>
              ))}
              <Button variant="ghost" size="sm" className="w-full mt-2">
                View More
              </Button>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="py-3">
              <CardTitle className="text-sm font-medium text-slate-900 dark:text-white">
                Analytics
              </CardTitle>
            </CardHeader>
            <CardContent className="py-0 pb-3">
              <Tabs defaultValue="views" className="w-full">
                <TabsList className="w-full">
                  <TabsTrigger value="views" className="flex-1 text-xs">
                    Views
                  </TabsTrigger>
                  <TabsTrigger value="feedback" className="flex-1 text-xs">
                    Feedback
                  </TabsTrigger>
                </TabsList>
                <TabsContent value="views" className="pt-3 space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-slate-500 dark:text-slate-400">
                      Today
                    </span>
                    <span className="text-xs font-medium text-slate-700 dark:text-slate-200">
                      12
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-slate-500 dark:text-slate-400">
                      This Week
                    </span>
                    <span className="text-xs font-medium text-slate-700 dark:text-slate-200">
                      78
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-slate-500 dark:text-slate-400">
                      This Month
                    </span>
                    <span className="text-xs font-medium text-slate-700 dark:text-slate-200">
                      157
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-slate-500 dark:text-slate-400">
                      Total
                    </span>
                    <span className="text-xs font-medium text-slate-700 dark:text-slate-200">
                      {article.views.user + article.views.admin}
                    </span>
                  </div>
                </TabsContent>
                <TabsContent value="feedback" className="pt-3 space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-slate-500 dark:text-slate-400">
                      Helpful
                    </span>
                    <div className="flex items-center">
                      <ThumbsUpIcon className="h-3 w-3 mr-1 text-green-500" />
                      <span className="text-xs font-medium text-slate-700 dark:text-slate-200">
                        {article.helpful_percentage}%
                      </span>
                    </div>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-slate-500 dark:text-slate-400">
                      Not Helpful
                    </span>
                    <div className="flex items-center">
                      <ThumbsDownIcon className="h-3 w-3 mr-1 text-red-500" />
                      <span className="text-xs font-medium text-slate-700 dark:text-slate-200">
                        {100 - article.helpful_percentage}%
                      </span>
                    </div>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-slate-500 dark:text-slate-400">
                      Total Votes
                    </span>
                    <span className="text-xs font-medium text-slate-700 dark:text-slate-200">
                      42
                    </span>
                  </div>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
