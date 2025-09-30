"use client";

import React, { useState, useMemo } from 'react';
import { GetTicketDetails, GetCommentDetails } from '@athlon/types';
import { Card, Sheet, SheetContent, SheetHeader, SheetTitle } from '@athlon/ui';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@athlon/ui';
import { Badge } from '@athlon/ui';
import { Button } from '@athlon/ui';
import { Avatar, AvatarFallback, AvatarImage } from '@athlon/ui';
import { Progress } from '@athlon/ui';
import { Checkbox } from '@athlon/ui';
import { Input } from '@athlon/ui';
import { Textarea } from '@athlon/ui';
import { useToast } from '@athlon/ui';
import { apiClient } from '../../providers.tanstack';
import {
  CalendarIcon,
  ClockIcon,
  MessageSquareIcon,
  CheckSquareIcon,
  FileIcon,
  HistoryIcon,
  AlertCircleIcon,
  PaperclipIcon,
  PlusIcon,
  XIcon,
  LinkIcon,
  DownloadIcon,
  TrashIcon,
  UserIcon,
  FolderIcon,
  TagIcon,
  InfoIcon,
  ArrowRightIcon,
  FlagIcon,
  BellIcon,
  ShieldIcon,
  TimerIcon,
  ListIcon,
  CheckIcon,
  TicketIcon,
  SendIcon,
} from 'lucide-react';

interface TicketDetailsProps {
  ticketId: string | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  comments: GetCommentDetails[];
}

export function TicketDetails({
  ticketId,
  open,
  onOpenChange,
  comments,
}: TicketDetailsProps) {
  const [activeTab, setActiveTab] = useState('overview');
  const [newSubtask, setNewSubtask] = useState('');
  const [newComment, setNewComment] = useState('');
  const [isInternalComment, setIsInternalComment] = useState(false);
  const { success, error } = useToast();

  // Get ticket details
  const { data: ticketData, isLoading } = apiClient.ticket.fetchAlltickets.useQuery(
    undefined,
    { enabled: !!ticketId }
  );

  // Add comment mutation
  const addCommentMutation = apiClient.comment.addComment.useMutation({
    onSuccess: () => {
      success('Comment added successfully');
      setNewComment('');
      setIsInternalComment(false);
    },
    onError: (e) => {
      error(e.message || 'Failed to add comment');
    }
  });

  const ticket = Array.isArray(ticketData?.data) 
    ? ticketData?.data.find((t: any) => t.id?.toString() === ticketId) 
    : ticketData?.data;


  // Filter comments for this ticket
  const ticketComments = useMemo(() => {
    return comments.filter(comment => 
      comment.ticket_id === parseInt(ticketId || '0')
    ).sort((a, b) => 
      new Date(a.created_at || 0).getTime() - new Date(b.created_at || 0).getTime()
    );
  }, [comments, ticketId]);

  // Mock subtasks for now (as requested)
  const subtasks = [
    {
      id: 1,
      title: 'Check system requirements',
      completed: true,
    },
    {
      id: 2,
      title: 'Verify user permissions',
      completed: false,
    },
    {
      id: 3,
      title: 'Test solution implementation',
      completed: false,
    },
  ];

  const completedSubtasks = subtasks.filter((st) => st.completed).length;
  const subtaskProgress = (completedSubtasks / subtasks.length) * 100;

  // Priority badge variant
  const getPriorityVariant = (priority: string) => {
    switch (priority) {
      case 'Urgent':
      case 'High':
        return 'destructive';
      case 'Medium':
        return 'secondary';
      case 'Low':
      default:
        return 'default';
    }
  };

  // Status badge variant
  const getStatusVariant = (status: string) => {
    switch (status) {
      case 'Open':
        return 'default';
      case 'In Progress':
        return 'destructive';
      case 'Pending':
        return 'secondary';
      case 'Resolved':
        return 'default';
      case 'Closed':
        return 'secondary';
      default:
        return 'secondary';
    }
  };

  // Calculate SLA status
  const getSLAStatus = (ticket: GetTicketDetails) => {
    const createdAt = new Date(ticket.created_at);
    const now = new Date();
    const hoursElapsed = (now.getTime() - createdAt.getTime()) / (1000 * 60 * 60);
    
    const slaHours = ticket.priority === 'Urgent' ? 1 : 
                    ticket.priority === 'High' ? 4 : 
                    ticket.priority === 'Medium' ? 8 : 24;
    
    if (hoursElapsed > slaHours) {
      return { status: 'breached', display: 'Overdue' };
    }
    
    const timeLeft = Math.ceil(slaHours - hoursElapsed);
    return { status: 'ok', display: `${timeLeft}h left` };
  };

  // Format date helper
  const formatDateTime = (dateString: string) => {
    return new Date(dateString).toLocaleString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  const handleAddComment = async () => {
    if (!newComment.trim() || !ticketId) return;

    try {
      await addCommentMutation.mutateAsync({
        ticketId: parseInt(ticketId),
        content: newComment.trim(),
      });
    } catch (error) {
      // Error handled by mutation
    }
  };

  const handleAddSubtask = () => {
    if (newSubtask.trim()) {
      // For now, just clear the input as requested
      setNewSubtask('');
      success('Subtask feature coming soon');
    }
  };

  if (!ticket) {
    return null;
  }

  const slaStatus = getSLAStatus(ticket as unknown as GetTicketDetails);

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="sm:max-w-xl w-full p-0 py-4">
        <div className="flex flex-col h-full">
          <div className="p-6 border-b border-muted">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center space-x-2">
                <div className="h-8 w-8 rounded-full bg-teal-100/50 flex items-center justify-center text-teal-600">
                  <TicketIcon className="h-4 w-4" />
                </div>
                <div className="text-sm text-muted-foreground">
                  #{ticket.ticketNumber || ticket.id}
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Badge
                  variant="default"
                  className="flex items-center"
                >
                  <FlagIcon className="h-3 w-3 mr-1" />
                  {ticket.priority || 'Low'}
                </Badge>
                <Badge
                  variant="default"
                  className="flex items-center"
                >
                  {ticket.status === 'Open' ? (
                    <InfoIcon className="h-3 w-3 mr-1" />
                  ) : ticket.status === 'In Progress' ? (
                    <TimerIcon className="h-3 w-3 mr-1" />
                  ) : ticket.status === 'Resolved' ? (
                    <CheckIcon className="h-3 w-3 mr-1" />
                  ) : (
                    <ListIcon className="h-3 w-3 mr-1" />
                  )}
                  {ticket.status || 'Open'}
                </Badge>
              </div>
            </div>
            <SheetHeader className="space-y-1 items-start text-left">
              <SheetTitle className="text-xl">
                {ticket.title}
              </SheetTitle>
            </SheetHeader>
            <div className="grid grid-cols-2 gap-4 mt-4">
              <div className="flex items-center text-sm text-muted-foreground">
                <CalendarIcon className="h-4 w-4 mr-1" />
                Created {formatDateTime(ticket.created_at)}
              </div>
              <div className="flex items-center text-sm text-muted-foreground">
                <HistoryIcon className="h-4 w-4 mr-1" />
                Updated {formatDateTime(ticket.updated_at)}
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-2 mt-3">
              <div className="flex items-center text-sm text-muted-foreground mr-3">
                <FolderIcon className="h-4 w-4 mr-1" />
                {ticket.category || 'Uncategorized'}
              </div>
              <div className="flex items-center text-sm text-muted-foreground">
                <TagIcon className="h-4 w-4 mr-1" />
                <span className="bg-muted/50 rounded-full px-2 py-0.5 text-xs">
                  support
                </span>
              </div>
            </div>
          </div>

          <Tabs
            value={activeTab}
            onValueChange={setActiveTab}
            className="flex-1 overflow-auto"
          >
            <div className="border-b border-muted">
              <div className="px-6">
                <TabsList className="h-10 w-full justify-start rounded-none border-b-0 bg-transparent p-0">
                  <TabsTrigger value="overview" className="rounded-none border-b-2 border-transparent px-4 py-2">
                    Overview
                  </TabsTrigger>
                  <TabsTrigger value="activity" className="rounded-none border-b-2 border-transparent px-4 py-2">
                    Activity
                  </TabsTrigger>
                  <TabsTrigger value="comments" className="rounded-none border-b-2 border-transparent px-4 py-2">
                    Comments
                  </TabsTrigger>
                  <TabsTrigger value="subtasks" className="rounded-none border-b-2 border-transparent px-4 py-2">
                    Subtasks
                  </TabsTrigger>
                </TabsList>
              </div>
            </div>

            <div className="p-6 overflow-auto">
              <TabsContent value="overview" className="mt-0 space-y-6">
                <div>
                  <h3 className="text-lg font-medium mb-2 flex items-center">
                    <InfoIcon className="h-4 w-4 mr-2 text-muted-foreground" />
                    Description
                  </h3>
                  <div className="text-sm text-muted-foreground bg-muted/30 p-4 rounded-lg border border-muted">
                    {ticket.description}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <h3 className="text-lg font-medium mb-2 flex items-center">
                      <TimerIcon className="h-4 w-4 mr-2 text-muted-foreground" />
                      SLA Information
                    </h3>
                    <Card className="bg-muted/30 p-4 rounded-lg border border-muted">
                      <div className="flex items-center gap-5 mb-2">
                        <span className="text-sm font-medium flex items-center">
                          <BellIcon className="h-4 w-4 mr-1 text-muted-foreground" />
                          Response Time
                        </span>
                        <div className="flex items-center">
                          <ClockIcon className="h-4 w-4 mr-1 text-green-500" />
                          <span className="text-sm text-green-500">Met</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <span className="text-sm font-medium flex items-center">
                          <ShieldIcon className="h-4 w-4 mr-1 text-muted-foreground" />
                          Resolution Time
                        </span>
                        <div className="flex items-center">
                          {slaStatus.status === 'breached' ? (
                            <>
                              <AlertCircleIcon className="h-4 w-4 mr-1 text-red-500" />
                              <span className="text-sm text-red-500">{slaStatus.display}</span>
                            </>
                          ) : (
                            <>
                              <ClockIcon className="h-4 w-4 mr-1 text-green-500" />
                              <span className="text-sm text-green-500">{slaStatus.display}</span>
                            </>
                          )}
                        </div>
                      </div>
                    </Card>
                  </div>

                  <div>
                    <h3 className="text-sm font-medium mb-2 flex items-center">
                      <ListIcon className="h-4 w-4 mr-2 text-muted-foreground" />
                      Details
                    </h3>
                    <Card className="bg-muted/30 p-4 rounded-lg border border-muted space-y-4">
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-muted-foreground flex items-center">
                          <FolderIcon className="h-3.5 w-3.5 mr-1.5" />
                          Category
                        </span>
                        <span className="text-sm font-medium">
                          {ticket.category || 'Uncategorized'}
                        </span>
                      </div>
                      <div className="flex gap-4 items-center">
                        <span className="text-sm text-muted-foreground flex items-center">
                          <UserIcon className="h-3.5 w-3.5 mr-1.5" />
                          Requester
                        </span>
                        <div className="flex items-center gap-2">
                          <Avatar className="h-5 w-5">
                            <AvatarFallback>U</AvatarFallback>
                          </Avatar>
                          <span className="text-sm font-medium">
                            {ticket.requestor_name || 'Unknown'}
                          </span>
                        </div>
                      </div>
                      <div className="flex gap-6 items-center">
                        <span className="text-sm text-muted-foreground flex items-center">
                          <UserIcon className="h-3.5 w-3.5 mr-1.5" />
                          Assignee
                        </span>
                        {ticket.assigned_to ? (
                          <div className="flex items-center gap-2">
                            <Avatar className="h-5 w-5">
                              <AvatarFallback>
                                {ticket.assigned_to.charAt(0).toUpperCase()}
                              </AvatarFallback>
                            </Avatar>
                            <span className="text-sm font-medium">
                              {ticket.assigned_to}
                            </span>
                          </div>
                        ) : (
                          <span className="text-sm text-muted-foreground">
                            Unassigned
                          </span>
                        )}
                      </div>
                    </Card>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="activity" className="mt-0 space-y-4">
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <Avatar className="h-8 w-8 mt-1">
                      <AvatarFallback>U</AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="text-sm font-medium">
                        User #{ticket.user_id}
                      </div>
                      <div className="text-sm text-muted-foreground mb-2 flex items-center">
                        <PlusIcon className="h-3 w-3 mr-1" />
                        Created the ticket
                      </div>
                      <div className="text-xs text-muted-foreground flex items-center">
                        <CalendarIcon className="h-3 w-3 mr-1" />
                        {formatDateTime(ticket.created_at)}
                      </div>
                    </div>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="comments" className="mt-0 space-y-4">
                <div className="space-y-4">
                  {ticketComments.length > 0 ? (
                    ticketComments.map((comment, index) => (
                      <div key={comment.id || index} className="flex items-start gap-3 pb-4 border-b border-muted">
                        <Avatar className="h-8 w-8 mt-1">
                          <AvatarFallback>
                            {comment.author_name?.charAt(0).toUpperCase() || 'U'}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-1">
                            <div className="text-sm font-medium">
                              {comment.author_name || 'Unknown User'}
                            </div>
                            <Badge variant="default" className="flex items-center">
                              <UserIcon className="h-3 w-3 mr-1" />
                              Public
                            </Badge>
                          </div>
                          <div className="text-sm text-muted-foreground mb-2">
                            {comment.content}
                          </div>
                          <div className="text-xs text-muted-foreground flex items-center">
                            <CalendarIcon className="h-3 w-3 mr-1" />
                            {formatDateTime(comment.created_at || new Date().toISOString())}
                          </div>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="text-center py-8">
                      <MessageSquareIcon className="h-12 w-12 text-muted-foreground mx-auto mb-2" />
                      <p className="text-muted-foreground">No comments yet</p>
                    </div>
                  )}
                </div>

                <div className="mt-6">
                  <Textarea
                    placeholder="Add a comment..."
                    value={newComment}
                    onChange={(e) => setNewComment(e.target.value)}
                    className="min-h-[100px] resize-none"
                  />
                  <div className="flex justify-between mt-2">
                    <div className="flex items-center">
                      <Checkbox 
                        id="internal-comment" 
                        checked={isInternalComment}
                        onCheckedChange={(checked) => setIsInternalComment(!!checked)}
                        className="mr-2" 
                      />
                      <label
                        htmlFor="internal-comment"
                        className="text-xs text-muted-foreground"
                      >
                        Internal comment
                      </label>
                    </div>
                    <Button 
                      onClick={handleAddComment}
                      disabled={!newComment.trim() || addCommentMutation.isPending}
                    >
                      <SendIcon className="mr-2 h-4 w-4" />
                      Add Comment
                    </Button>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="subtasks" className="mt-0 space-y-6">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-medium flex items-center">
                      <CheckSquareIcon className="h-4 w-4 mr-2 text-muted-foreground" />
                      Subtasks
                    </h3>
                    <div className="text-sm text-muted-foreground">
                      {completedSubtasks} of {subtasks.length} completed
                    </div>
                  </div>
                  <div className="mb-4">
                    <Progress value={subtaskProgress} className="h-2" />
                  </div>
                  <div className="space-y-3 mb-6">
                    {subtasks.map((subtask) => (
                      <div
                        key={subtask.id}
                        className="flex items-start gap-3 p-3 rounded-md border border-muted bg-muted/20"
                      >
                        <Checkbox
                          id={`subtask-${subtask.id}`}
                          checked={subtask.completed}
                        />
                        <div className="flex-1">
                          <label
                            htmlFor={`subtask-${subtask.id}`}
                            className={`text-sm ${
                              subtask.completed 
                                ? 'line-through text-muted-foreground' 
                                : ''
                            }`}
                          >
                            {subtask.title}
                          </label>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="flex gap-2">
                    <Input
                      placeholder="Add a new subtask..."
                      value={newSubtask}
                      onChange={(e) => setNewSubtask(e.target.value)}
                    />
                    <Button onClick={handleAddSubtask}>
                      <PlusIcon className="h-4 w-4 mr-1" />
                      Add
                    </Button>
                  </div>
                </div>
              </TabsContent>
            </div>
          </Tabs>
        </div>
      </SheetContent>
    </Sheet>
  );
}