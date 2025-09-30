"use client";

import { ScrollArea, Separator, Textarea } from "@athlon/ui";
import { Bot, MicOff, Mic, Paperclip, Send, AlertCircle } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { apiClient } from "../providers.tanstack";

interface Message {
  id: number;
  type: "user" | "bot";
  content: string;
  timestamp: string;
  isITRelated?: boolean;
  category?: string;
  error?: boolean;
}

export default function AIChatUI() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      type: "bot",
      content: "Hi! I'm your IT support assistant. Please describe any IT issues you're experiencing and I'll help you resolve them.",
      timestamp: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    },
  ]);
  const [inputMessage, setInputMessage] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  const aiResponse  = apiClient.openai.analyzeMessage.useMutation();

  const scrollToBottom = () => {
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTop = scrollAreaRef.current.scrollHeight;
    }
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async () => {
    if (inputMessage.trim() === "") return;

    // Clear any previous errors
    setError(null);

    const newMessage: Message = {
      id: messages.length + 1,
      type: "user",
      content: inputMessage,
      timestamp: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    setMessages(prev => [...prev, newMessage]);
    const currentInput = inputMessage;
    setInputMessage("");
    setIsTyping(true);

    try {
      // Call the AI service
      const AiResults = await aiResponse.mutateAsync({ message: currentInput });

      if (!AiResults?.success || !AiResults.data) {
        throw new Error("AI failed to analyze the message");
      }

      const botResponse: Message = {
        id: messages.length + 2,
        type: "bot",
        content: AiResults.data.response,
        timestamp: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
        isITRelated: AiResults.data.isITRelated,
        category: AiResults.data.category,
      };

      setMessages(prev => [...prev, botResponse]);
    } catch (error) {
      console.error("Error getting AI response:", error);
      
      let errorMessage = "I'm experiencing technical difficulties. Please try again or contact IT support directly.";
      
      if (error instanceof Error) {
        if (error.message.includes("too long")) {
          errorMessage = "Your message is too long. Please keep it under 2000 characters.";
        } else if (error.message.includes("empty")) {
          errorMessage = "Please enter a message describing your IT issue.";
        }
      }

      const errorResponse: Message = {
        id: messages.length + 2,
        type: "bot",
        content: errorMessage,
        timestamp: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
        error: true,
      };

      setMessages(prev => [...prev, errorResponse]);
      setError("Failed to process your message. Please try again.");
    } finally {
      setIsTyping(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const resetChat = () => {
    setMessages([
      {
        id: 1,
        type: "bot",
        content: "Hi! I'm your IT support assistant. Please describe any IT issues you're experiencing and I'll help you resolve them.",
        timestamp: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
      },
    ]);
    setError(null);
  };

  const toggleRecording = () => {
    setIsRecording(!isRecording);
    // TODO: Implement voice recording functionality
  };

  return (
    <div className="p-6">
      <div className="">
        <h2 className="text-md font-semibold">IT Support Assistant</h2>
        <p className="text-xs pt-1">Helping you resolve IT issues quickly!</p>
      </div>
      <Separator className="my-4" />

      {/* Error Banner */}
      {error && (
        <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg flex items-center space-x-2 text-red-700">
          <AlertCircle className="w-4 h-4 flex-shrink-0" />
          <span className="text-sm">{error}</span>
          <button 
            onClick={() => setError(null)}
            className="ml-auto text-red-500 hover:text-red-700"
          >
            ×
          </button>
        </div>
      )}

      <ScrollArea className="h-[520px] w-full shadow-sm" ref={scrollAreaRef}>
        <div className="">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${message.type === "user" ? "justify-end" : "justify-start"} mb-4`}
            >
              <div
                className={`${
                  message.type === "user"
                    ? "bg-gradient-to-r from-blue-600 to-purple-600 dark:bg-none dark:border text-white rounded-2xl rounded-br-md mr-4"
                    : `${
                        message.error 
                          ? "bg-red-50 border-red-200 text-red-800" 
                          : "bg-white/80 text-gray-800 border-gray-200/50"
                      } rounded-2xl dark:bg-white/20 dark:text-white rounded-bl-md border backdrop-blur-sm`
                } px-4 py-3 shadow-sm max-w-[80%]`}
              >
                <div className="flex items-start space-x-2">
                  {message.type === "bot" && (
                    <Bot className={`w-4 h-4 mt-0.5 flex-shrink-0 ${
                      message.error ? "text-red-600" : "text-blue-600 dark:text-white"
                    }`} />
                  )}
                  <div className="flex-1">
                    <p className="text-sm leading-relaxed whitespace-pre-wrap">
                      {message.content}
                    </p>
                    
                    {/* Show category and IT-related status for bot messages (dev info) */}
                    {message.type === "bot" && message.category && process.env.NODE_ENV === 'development' && (
                      <div className="mt-2 text-xs opacity-60">
                        <span className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded text-xs">
                          {message.category} • {message.isITRelated ? "IT Related" : "Non-IT"}
                        </span>
                      </div>
                    )}
                    
                    <p
                      className={`text-xs mt-1 ${
                        message.type === "user"
                          ? "text-blue-100 dark:text-white"
                          : message.error
                          ? "text-red-500"
                          : "text-gray-500 dark:text-white"
                      }`}
                    >
                      {message.timestamp}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
          
          {/* Typing Indicator */}
          {isTyping && (
            <div className="flex justify-start mb-4">
              <div className="bg-white/80 dark:bg-white/20 text-gray-800 dark:text-white rounded-2xl rounded-bl-md border border-gray-200/50 px-4 py-3 shadow-sm backdrop-blur-sm">
                <div className="flex items-center space-x-2">
                  <Bot className="w-4 h-4 text-blue-600 dark:text-white" />
                  <div className="flex space-x-1">
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                    <div
                      className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                      style={{ animationDelay: "0.1s" }}
                    ></div>
                    <div
                      className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                      style={{ animationDelay: "0.2s" }}
                    ></div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </ScrollArea>
      
      {/* Input */}
      <div className="p-4 backdrop-blur-sm">
        <div className="flex items-end space-x-2">
          <div className="flex-1 relative">
            <Textarea
              ref={inputRef}
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Describe your IT issue..."
              className="w-full resize-none bg-white/80 border border-gray-200/50 rounded-xl px-4 py-3 pr-12 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-transparent text-sm backdrop-blur-sm dark:bg-gray-800/80 dark:border-gray-600/50 dark:text-white"
              rows={1}
              style={{ minHeight: "44px", maxHeight: "120px" }}
              maxLength={2000}
              disabled={isTyping}
            />
            
            {/* Character Counter */}
            <div className="absolute bottom-12 right-2 text-xs text-gray-400">
              {inputMessage.length}/2000
            </div>
            
            <div className="absolute right-2 bottom-2 flex items-center space-x-1">
              <button
                onClick={toggleRecording}
                disabled={isTyping}
                className={`p-1.5 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed ${
                  isRecording
                    ? "bg-red-500 text-white hover:bg-red-600"
                    : "text-gray-400 hover:text-gray-600 hover:bg-gray-100 dark:hover:bg-gray-700"
                }`}
                title={isRecording ? "Stop recording" : "Start voice recording"}
              >
                {isRecording ? (
                  <MicOff className="w-4 h-4" />
                ) : (
                  <Mic className="w-4 h-4" />
                )}
              </button>
              <button
                disabled={isTyping}
                className="p-1.5 text-gray-400 hover:text-gray-600 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                title="Attach file"
              >
                <Paperclip className="w-4 h-4" />
              </button>
            </div>
          </div>
          <button
            onClick={handleSendMessage}
            disabled={!inputMessage.trim() || isTyping}
            className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 disabled:from-gray-300 disabled:to-gray-400 text-white p-3 rounded-xl transition-all duration-200 disabled:cursor-not-allowed shadow-lg hover:shadow-xl"
            title="Send message"
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
        
        {/* Reset Chat Button */}
        <div className="mt-2 flex justify-center">
          <button
            onClick={resetChat}
            className="text-xs text-gray-400 hover:text-gray-600 transition-colors"
          >
            Reset Conversation
          </button>
        </div>
      </div>
    </div>
  );
}