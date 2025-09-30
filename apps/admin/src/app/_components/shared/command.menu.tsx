"use client";

import React, { useEffect, useState, createContext, useContext } from 'react'
import {
  CommandIcon,
  SearchIcon,
  TicketIcon,
  ServerIcon,
  HelpCircleIcon,
  UsersIcon,
} from 'lucide-react'
import { useNavigate } from 'react-router-dom'
// Mock data for command menu
const commandItems = [
  {
    id: 'ticket-123',
    title: 'Hardware request for new laptop',
    type: 'ticket',
    icon: TicketIcon,
    url: '/admin/tickets',
    shortcut: ['t', '123'],
  },
  {
    id: 'asset-456',
    title: 'Dell XPS 15 - Asset #A789',
    type: 'asset',
    icon: ServerIcon,
    url: '/admin/assets',
    shortcut: ['a', '789'],
  },
  {
    id: 'kb-789',
    title: 'How to reset your password',
    type: 'knowledge',
    icon: HelpCircleIcon,
    url: '/admin/knowledge',
    shortcut: ['k', 'password'],
  },
  {
    id: 'user-101',
    title: 'John Smith - Marketing',
    type: 'user',
    icon: UsersIcon,
    url: '/admin/users',
    shortcut: ['u', 'john'],
  },
]
// Context for command menu
type CommandMenuContextType = {
  isOpen: boolean
  setIsOpen: (isOpen: boolean) => void
}
const CommandMenuContext = createContext<CommandMenuContextType>({
  isOpen: false,
  setIsOpen: () => {},
})
export const CommandMenuProvider = ({
  children,
}: {
  children: React.ReactNode
}) => {
  const [isOpen, setIsOpen] = useState(false)
  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === 'k' && (e.metaKey || e.ctrlKey)) {
        e.preventDefault()
        setIsOpen((open) => !open)
      }
    }
    document.addEventListener('keydown', down)
    return () => document.removeEventListener('keydown', down)
  }, [])
  return (
    <CommandMenuContext.Provider
      value={{
        isOpen,
        setIsOpen,
      }}
    >
      {children}
    </CommandMenuContext.Provider>
  )
}
export const useCommandMenu = () => useContext(CommandMenuContext)
export function CommandMenu() {
  const { isOpen, setIsOpen } = useCommandMenu()
  const navigate = useNavigate()
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedIndex, setSelectedIndex] = useState(0)
  const filteredItems = searchQuery
    ? commandItems.filter(
        (item) =>
          item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          item.type.toLowerCase().includes(searchQuery.toLowerCase()) ||
          (item.shortcut &&
            item.shortcut.some((s) => s.includes(searchQuery.toLowerCase()))),
      )
    : commandItems
  useEffect(() => {
    setSelectedIndex(0)
  }, [searchQuery])
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return
      switch (e.key) {
        case 'ArrowDown':
          e.preventDefault()
          setSelectedIndex((prev) => (prev + 1) % filteredItems.length)
          break
        case 'ArrowUp':
          e.preventDefault()
          setSelectedIndex(
            (prev) => (prev - 1 + filteredItems.length) % filteredItems.length,
          )
          break
        case 'Enter':
          e.preventDefault()
          if (filteredItems[selectedIndex]) {
            navigate(filteredItems[selectedIndex].url)
            setIsOpen(false)
            setSearchQuery('')
          }
          break
        case 'Escape':
          e.preventDefault()
          setIsOpen(false)
          setSearchQuery('')
          break
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, filteredItems, selectedIndex, navigate, setIsOpen])
  if (!isOpen) return null
  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24"
      onClick={() => setIsOpen(false)}
    >
      <div className="fixed inset-0 bg-slate-950/50" aria-hidden="true" />
      <div
        className="relative w-full max-w-lg overflow-hidden rounded-lg bg-white shadow-xl animate-in fade-in zoom-in-95 dark:bg-slate-900"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center border-b px-3 dark:border-slate-700">
          <SearchIcon className="mr-2 h-4 w-4 shrink-0 opacity-50" />
          <input
            type="text"
            className="flex h-12 w-full bg-transparent py-3 text-sm outline-none placeholder:text-slate-500 disabled:cursor-not-allowed disabled:opacity-50 dark:text-slate-50"
            placeholder="Search for anything..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            autoFocus
          />
          <kbd className="pointer-events-none inline-flex h-5 select-none items-center gap-1 rounded border bg-slate-100 px-1.5 font-mono text-[10px] font-medium text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-400">
            <span className="text-xs">⌘</span>K
          </kbd>
        </div>
        <div className="max-h-[300px] overflow-y-auto py-2">
          {filteredItems.length > 0 ? (
            filteredItems.map((item, index) => {
              const Icon = item.icon
              return (
                <div
                  key={item.id}
                  className={`px-3 py-2 cursor-pointer flex items-center gap-3 text-sm ${index === selectedIndex ? 'bg-slate-100 dark:bg-slate-800' : ''}`}
                  onClick={() => {
                    navigate(item.url)
                    setIsOpen(false)
                    setSearchQuery('')
                  }}
                >
                  <div className="flex h-8 w-8 items-center justify-center rounded-md border border-slate-200 dark:border-slate-700">
                    <Icon className="h-4 w-4" />
                  </div>
                  <div className="flex-1">
                    <div className="font-medium">{item.title}</div>
                    <div className="text-xs text-slate-500 dark:text-slate-400 capitalize">
                      {item.type}
                    </div>
                  </div>
                </div>
              )
            })
          ) : (
            <div className="px-3 py-8 text-center text-sm text-slate-500 dark:text-slate-400">
              No results found.
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
