"use client";

import { useEffect, useState, useRef } from "react";
import {
  motion,
  AnimatePresence,
  useAnimation,
  type PanInfo,
} from "framer-motion";
import { X, AlertCircle, Info, CheckCircle } from "lucide-react";
import type { ToastType } from "./toast-provider";

interface ToastComponentProps {
  id: string;
  title: string;
  message: string;
  type: ToastType;
  duration?: number;
  onClose: () => void;
}

export function Toast({
  id,
  title,
  message,
  type,
  duration = 5000,
  onClose,
}: ToastComponentProps) {
  const [isVisible, setIsVisible] = useState(true);
  const [isExpanded, setIsExpanded] = useState(false);
  const progressAnimation = useAnimation();
  const toastAnimation = useAnimation();
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const startTimeRef = useRef<number>(Date.now());
  const remainingTimeRef = useRef<number>(duration);
  const [isPaused, setIsPaused] = useState(false);

  // Handle toast lifecycle
  useEffect(() => {
    // First show the circle
    toastAnimation.start("visible");

    // Then expand after a short delay
    setTimeout(() => {
      setIsExpanded(true);
    }, 300);

    // Start the progress bar animation
    progressAnimation.start({
      scaleX: 0,
      transition: { duration: duration / 1000, ease: [0, 0, 1, 1] }, // linear
    });

    // Set the timer for auto-dismissal
    startTimeRef.current = Date.now();
    remainingTimeRef.current = duration;

    timerRef.current = setTimeout(() => {
      setIsVisible(false);
    }, duration);

    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, [duration, progressAnimation, toastAnimation]);

  // Handle pause/resume of the timer when hovering
  const handleMouseEnter = () => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      remainingTimeRef.current =
        remainingTimeRef.current - (Date.now() - startTimeRef.current);
      progressAnimation.stop();
      setIsPaused(true);
    }
  };

  const handleMouseLeave = () => {
    if (isPaused) {
      startTimeRef.current = Date.now();
      timerRef.current = setTimeout(() => {
        setIsVisible(false);
      }, remainingTimeRef.current);

      progressAnimation.start({
        scaleX: 0,
        transition: {
          duration: remainingTimeRef.current / 1000,
          ease: [0, 0, 1, 1], // linear
        },
      });

      setIsPaused(false);
    }
  };

  const handleClose = () => {
    setIsExpanded(false);
    setTimeout(() => {
      setIsVisible(false);
    }, 300);
  };

  const handleDragEnd = (_: MouseEvent, info: PanInfo) => {
    if (Math.abs(info.offset.x) > 100) {
      setIsVisible(false);
    }
  };

  const onAnimationComplete = (definition: string) => {
    if (definition === "hidden") {
      onClose();
    }
  };

  const getTypeStyles = () => {
    switch (type) {
      case "error":
        return {
          bgColor: "bg-red-500",
          progressColor: "bg-red-300",
          icon: <AlertCircle className="w-5 h-5 text-white" />,
          iconBg: "bg-red-600",
        };
      case "info":
        return {
          bgColor: "bg-blue-500",
          progressColor: "bg-blue-300",
          icon: <Info className="w-5 h-5 text-white" />,
          iconBg: "bg-blue-600",
        };
      case "success":
        return {
          bgColor: "bg-green-500",
          progressColor: "bg-green-300",
          icon: <CheckCircle className="w-5 h-5 text-white" />,
          iconBg: "bg-green-600",
        };
      default:
        return {
          bgColor: "bg-gray-800",
          progressColor: "bg-gray-600",
          icon: <Info className="w-5 h-5 text-white" />,
          iconBg: "bg-gray-900",
        };
    }
  };

  const { bgColor, progressColor, icon, iconBg } = getTypeStyles();

  // Animation variants with cubic-bezier easing arrays
  const containerVariants = {
    hidden: {
      opacity: 0,
      y: -40,
      transition: { duration: 0.3, ease: [0.42, 0, 0.58, 1] }, // easeInOut
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.4, ease: [0, 0, 0.58, 1] }, // easeOut
    },
  };

  const toastVariants = {
    circle: {
      borderRadius: "50%",
      width: 50,
      height: 50,
      transition: { duration: 0.3, ease: [0.4, 0, 0.2, 1] }, // cubic-bezier array
    },
    expanded: {
      borderRadius: "0.75rem",
      width: "auto",
      height: "auto",
      transition: {
        duration: 0.4,
        ease: [0.4, 0, 0.2, 1],
        delayChildren: 0.1,
        staggerChildren: 0.05,
      },
    },
  };

  const contentVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.3 },
    },
  };

  const iconVariants = {
    circle: {
      scale: 1,
      opacity: 1,
      transition: { duration: 0.2 },
    },
    expanded: {
      scale: 0,
      opacity: 0,
      transition: { duration: 0.2 },
    },
  };

  return (
    <AnimatePresence
      mode="wait"
      onExitComplete={() => onAnimationComplete("hidden")}
    >
      {isVisible && (
        <motion.div
          key={`toast-${id}`}
          //@ts-ignore
          variants={containerVariants}
          initial="hidden"
          animate={toastAnimation}
          exit="hidden"
          className="pointer-events-auto flex justify-center"
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          onDragEnd={handleDragEnd}
          whileDrag={{ scale: 0.98 }}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
          role="alert"
          aria-live="assertive"
        >
          <motion.div
            //@ts-ignore
            variants={toastVariants}
            initial="circle"
            animate={isExpanded ? "expanded" : "circle"}
            className={`relative flex items-center ${bgColor} shadow-[0_4px_12px_rgba(0,0,0,0.15)] text-white overflow-hidden`}
          >
            {/* Icon for circle state */}
            <motion.div
              variants={iconVariants}
              initial="circle"
              animate={isExpanded ? "expanded" : "circle"}
              className={`absolute inset-0 flex items-center justify-center ${iconBg}`}
            >
              {icon}
            </motion.div>

            {/* Content for expanded state */}
            <motion.div
              variants={contentVariants}
              initial="hidden"
              animate={isExpanded ? "visible" : "hidden"}
              className="flex items-center px-4 py-3 space-x-3 min-w-[320px]"
            >
              <div className={`p-1.5 rounded-full ${iconBg}`}>{icon}</div>
              <div className="flex flex-col flex-1">
                <h4 className="font-semibold text-sm">{title}</h4>
                <p className="text-xs opacity-90 mt-0.5 line-clamp-2">
                  {message}
                </p>
              </div>
              <button
                onClick={handleClose}
                className="ml-auto hover:bg-white/20 p-1.5 rounded-full transition-colors"
                aria-label="Close notification"
              >
                <X className="w-4 h-4" />
              </button>
            </motion.div>

            {/* Progress bar */}
            <motion.div
              initial={{ scaleX: 1, originX: 0 }}
              animate={progressAnimation}
              className={`absolute bottom-0 left-0 right-0 h-1 ${progressColor} bg-opacity-60`}
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
