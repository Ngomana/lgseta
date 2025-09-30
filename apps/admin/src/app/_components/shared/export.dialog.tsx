"use client";

import React, { useEffect, useState } from 'react'
import { Button } from '@athlon/ui'
import { Progress } from '@athlon/ui'
import { DownloadIcon, CheckIcon, XIcon } from 'lucide-react'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@athlon/ui'
interface ExportDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  reportName: string
  reportType: string
}
export function ExportDialog({
  open,
  onOpenChange,
  reportName,
  reportType,
}: ExportDialogProps) {
  const [downloading, setDownloading] = useState(false)
  const [progress, setProgress] = useState(0)
  const [completed, setCompleted] = useState(false)
  useEffect(() => {
    if (!open) {
      // Reset state when dialog closes
      setDownloading(false)
      setProgress(0)
      setCompleted(false)
    }
  }, [open])
  useEffect(() => {
    if (downloading && progress < 100) {
      const timer = setTimeout(() => {
        // Simulate variable download speed
        const increment = Math.floor(Math.random() * 10) + 5
        setProgress((prevProgress) => {
          const newProgress = Math.min(prevProgress + increment, 100)
          if (newProgress === 100) {
            setTimeout(() => setCompleted(true), 500)
          }
          return newProgress
        })
      }, 200)
      return () => clearTimeout(timer)
    }
  }, [downloading, progress])
  const handleDownload = () => {
    setDownloading(true)
  }
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-slate-900 dark:text-white">
            Export {reportName}
          </DialogTitle>
          <DialogDescription>
            {downloading
              ? 'Preparing your export. Please wait...'
              : `You are about to export the ${reportName} as a ${reportType} file.`}
          </DialogDescription>
        </DialogHeader>
        {downloading && (
          <div className="py-6 space-y-4">
            <Progress value={progress} className="h-2 w-full" />
            <div className="flex justify-between text-sm text-slate-500 dark:text-slate-400">
              <span>
                {completed ? 'Download complete' : `${progress}% complete`}
              </span>
              <span>{reportType.toUpperCase()}</span>
            </div>
          </div>
        )}
        <DialogFooter className="flex items-center justify-between sm:justify-between">
          {!downloading && (
            <Button variant="outline" onClick={() => onOpenChange(false)}>
              <XIcon className="mr-2 h-4 w-4" />
              Cancel
            </Button>
          )}
          {completed ? (
            <Button
              onClick={() => onOpenChange(false)}
              className="bg-green-600 hover:bg-green-700"
            >
              <CheckIcon className="mr-2 h-4 w-4" />
              Done
            </Button>
          ) : (
            <Button onClick={handleDownload} disabled={downloading}>
              <DownloadIcon className="mr-2 h-4 w-4" />
              {downloading ? 'Downloading...' : 'Download'}
            </Button>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
