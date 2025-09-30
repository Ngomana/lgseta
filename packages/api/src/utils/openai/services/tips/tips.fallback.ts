import { AITipsResponse } from "@athlon/types";

export function getFallbackTips(): AITipsResponse[] {
  return [
    {
      id: "1",
      title: "Clear Browser Cache",
      content: "If websites aren't loading properly, clear your browser cache and cookies. This fixes many web-related issues quickly.",
      category: "software",
      icon: "monitor",
      color: "bg-blue-500"
    },
    {
      id: "2",
      title: "Enable 2FA",
      content: "Protect your accounts by enabling two-factor authentication. It adds an extra security layer against unauthorized access.",
      category: "access",
      icon: "shield",
      color: "bg-green-500"
    },
    {
      id: "3",
      title: "Regular Restarts",
      content: "Restart your computer weekly to install updates and clear memory. This prevents slowdowns and improves performance.",
      category: "hardware",
      icon: "settings",
      color: "bg-purple-500"
    },
    {
      id: "4",
      title: "Screenshot for Support",
      content: "Always include screenshots when submitting IT tickets. Visual context helps technicians diagnose issues much faster.",
      category: "other",
      icon: "check-circle",
      color: "bg-yellow-500"
    },
    {
      id: "5",
      title: "Update Passwords",
      content: "Change default passwords immediately and use unique passwords for each account. Consider using a password manager.",
      category: "access",
      icon: "key",
      color: "bg-pink-500"
    },
    {
      id: "6",
      title: "Check Network First",
      content: "When apps won't connect, test your internet with a browser first. Many connection issues are network-related.",
      category: "network",
      icon: "zap",
      color: "bg-orange-500"
    }
  ];
}