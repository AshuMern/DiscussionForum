"use client";

import { ReactNode } from "react";
import { X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { IconButton } from "./IconButton";

export function Modal({
  open,
  onClose,
  title,
  children,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
}) {
  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.18 }}
            className="relative z-10 w-full max-w-lg rounded-lg bg-surface shadow-lg border border-border"
          >
            <div className="flex items-center justify-between border-b border-border px-5 py-4">
              <h3 className="text-h3 text-text">{title}</h3>
              <IconButton size="sm" onClick={onClose}>
                <X size={18} />
              </IconButton>
            </div>
            <div className="p-5">{children}</div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

export function Drawer({
  open,
  onClose,
  title,
  children,
  side = "left",
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
  side?: "left" | "right";
}) {
  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 flex">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/40"
          />
          <motion.div
            initial={{ x: side === "left" ? -320 : 320 }}
            animate={{ x: 0 }}
            exit={{ x: side === "left" ? -320 : 320 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className={`relative z-10 h-full w-80 max-w-[85vw] bg-surface shadow-lg border-border ${
              side === "left" ? "mr-auto border-r" : "ml-auto border-l"
            }`}
          >
            <div className="flex items-center justify-between border-b border-border px-5 py-4">
              <h3 className="text-h3 text-text">{title}</h3>
              <IconButton size="sm" onClick={onClose}>
                <X size={18} />
              </IconButton>
            </div>
            <div className="p-5 overflow-y-auto h-[calc(100%-65px)]">{children}</div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
