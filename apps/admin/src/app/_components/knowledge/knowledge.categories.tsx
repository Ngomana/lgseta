"use client";

import React, { useState } from 'react'
import { Button } from '@athlon/ui'
import { Input } from '@athlon/ui'
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@athlon/ui'
import {
  AlertCircleIcon,
  CheckIcon,
  EditIcon,
  FolderIcon,
  MoreHorizontalIcon,
  PlusIcon,
  SaveIcon,
  TrashIcon,
  XIcon,
} from 'lucide-react'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@athlon/ui'
import { Badge } from '@athlon/ui'
import { mockKnowledgeArticles } from '../../lib/mock-data'
// Mock categories data with more details
const mockCategories = [
  {
    id: 'cat-1',
    name: 'Access Management',
    description: 'Account access, permissions, and authentication',
    count: 12,
    slug: 'access-management',
  },
  {
    id: 'cat-2',
    name: 'Network',
    description: 'Network connectivity, VPN, and internet issues',
    count: 8,
    slug: 'network',
  },
  {
    id: 'cat-3',
    name: 'Procurement',
    description: 'Hardware and software procurement processes',
    count: 5,
    slug: 'procurement',
  },
  {
    id: 'cat-4',
    name: 'Software',
    description: 'Software applications and licensing',
    count: 15,
    slug: 'software',
  },
  {
    id: 'cat-5',
    name: 'Hardware',
    description: 'Physical equipment and devices',
    count: 10,
    slug: 'hardware',
  },
  {
    id: 'cat-6',
    name: 'Security',
    description: 'Security policies, best practices, and procedures',
    count: 7,
    slug: 'security',
  },
]
export function KnowledgeCategories() {
  const [categories, setCategories] = useState(mockCategories)
  const [editingCategory, setEditingCategory] = useState<string | null>(null)
  const [isAddingCategory, setIsAddingCategory] = useState(false)
  const [newCategoryName, setNewCategoryName] = useState('')
  const [newCategoryDescription, setNewCategoryDescription] = useState('')
  // Get article counts per category
  const articleCounts = mockKnowledgeArticles.reduce(
    (acc, article) => {
      acc[article.category] = (acc[article.category] || 0) + 1
      return acc
    },
    {} as Record<string, number>,
  )
  const handleSaveCategory = (
    id: string,
    name: string,
    description: string,
  ) => {
    setCategories(
      categories.map((cat) =>
        cat.id === id
          ? {
              ...cat,
              name,
              description,
            }
          : cat,
      ),
    )
    setEditingCategory(null)
  }
  const handleAddCategory = () => {
    if (newCategoryName.trim()) {
      const newId = `cat-${categories.length + 1}`
      const newSlug = newCategoryName.toLowerCase().replace(/\s+/g, '-')
      setCategories([
        ...categories,
        {
          id: newId,
          name: newCategoryName,
          description: newCategoryDescription,
          count: 0,
          slug: newSlug,
        },
      ])
      setIsAddingCategory(false)
      setNewCategoryName('')
      setNewCategoryDescription('')
    }
  }
  const handleDeleteCategory = (id: string) => {
    setCategories(categories.filter((cat) => cat.id !== id))
  }
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
            Categories
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Manage knowledge base categories and organization
          </p>
        </div>
        <Button onClick={() => setIsAddingCategory(true)}>
          <PlusIcon className="mr-2 h-4 w-4" />
          New Category
        </Button>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {isAddingCategory && (
          <Card className="border-2 border-dashed border-slate-200 dark:border-slate-700">
            <CardHeader>
              <CardTitle className="text-lg">
                <Input
                  value={newCategoryName}
                  onChange={(e) => setNewCategoryName(e.target.value)}
                  placeholder="Category Name"
                  className="text-lg font-semibold p-0 h-auto border-0 focus-visible:ring-0 focus-visible:ring-offset-0"
                />
              </CardTitle>
              <CardDescription>
                <Input
                  value={newCategoryDescription}
                  onChange={(e) => setNewCategoryDescription(e.target.value)}
                  placeholder="Category Description"
                  className="text-sm p-0 h-auto border-0 focus-visible:ring-0 focus-visible:ring-offset-0 text-slate-500 dark:text-slate-400"
                />
              </CardDescription>
            </CardHeader>
            <CardFooter className="flex justify-between pt-0">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsAddingCategory(false)}
              >
                <XIcon className="h-4 w-4 mr-1" />
                Cancel
              </Button>
              <Button size="sm" onClick={handleAddCategory}>
                <SaveIcon className="h-4 w-4 mr-1" />
                Save
              </Button>
            </CardFooter>
          </Card>
        )}
        {categories.map((category) => (
          <Card key={category.id}>
            <CardHeader className="pb-2">
              <div className="flex justify-between items-start">
                {editingCategory === category.id ? (
                  <Input
                    defaultValue={category.name}
                    id={`edit-name-${category.id}`}
                    className="text-lg font-semibold p-0 h-auto border-0 focus-visible:ring-0 focus-visible:ring-offset-0"
                  />
                ) : (
                  <CardTitle className="text-lg flex items-center text-slate-900 dark:text-white">
                    <FolderIcon className="h-5 w-5 mr-2 text-slate-400" />
                    {category.name}
                  </CardTitle>
                )}
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                      <MoreHorizontalIcon className="h-4 w-4 text-slate-500 dark:text-slate-400" />
                      <span className="sr-only">Menu</span>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="dark:text-white">
                    {editingCategory === category.id ? (
                      <DropdownMenuItem
                        onClick={() =>
                          handleSaveCategory(
                            category.id,
                            (
                              document.getElementById(
                                `edit-name-${category.id}`,
                              ) as HTMLInputElement
                            ).value,
                            (
                              document.getElementById(
                                `edit-description-${category.id}`,
                              ) as HTMLInputElement
                            ).value,
                          )
                        }
                      >
                        <SaveIcon className="h-4 w-4 mr-2" />
                        Save Changes
                      </DropdownMenuItem>
                    ) : (
                      <DropdownMenuItem
                        onClick={() => setEditingCategory(category.id)}
                      >
                        <EditIcon className="h-4 w-4 mr-2" />
                        Edit Category
                      </DropdownMenuItem>
                    )}
                    <DropdownMenuItem
                      className="text-red-600 dark:text-red-400"
                      onClick={() => handleDeleteCategory(category.id)}
                    >
                      <TrashIcon className="h-4 w-4 mr-2" />
                      Delete Category
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
              {editingCategory === category.id ? (
                <Input
                  defaultValue={category.description}
                  id={`edit-description-${category.id}`}
                  className="text-sm p-0 h-auto border-0 focus-visible:ring-0 focus-visible:ring-offset-0 text-slate-500 dark:text-slate-400"
                />
              ) : (
                <CardDescription>{category.description}</CardDescription>
              )}
            </CardHeader>
            <CardContent className="pb-2">
              <div className="flex justify-between items-center">
                <Badge variant="outline" className="text-xs">
                  {category.count} articles
                </Badge>
                <span className="text-xs text-slate-500 dark:text-slate-400">
                  Slug: {category.slug}
                </span>
              </div>
            </CardContent>
            <CardFooter className="pt-0">
              <Button variant="outline" size="sm" className="w-full">
                View Articles
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  )
}
