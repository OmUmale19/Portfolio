"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Editor } from "@/components/editor";
import { Sidebar } from "@/components/sidebar";
import { StatusBar } from "@/components/status-bar";
import { Tabs } from "@/components/tabs";
import { Topbar } from "@/components/topbar";
import { FileId } from "@/data/content";

const defaultFile: FileId = "home.tsx";

export function PortfolioShell() {
  const [activeFile, setActiveFile] = useState<FileId>(defaultFile);
  const [openFiles, setOpenFiles] = useState<FileId[]>([defaultFile]);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  const openFile = (file: FileId) => {
    setActiveFile(file);
    setOpenFiles((current) => (current.includes(file) ? current : [...current, file]));
    setMobileSidebarOpen(false);
  };

  const closeFile = (file: FileId) => {
    setOpenFiles((current) => {
      const next = current.filter((item) => item !== file);

      if (next.length === 0) {
        setActiveFile(defaultFile);
        return [defaultFile];
      }

      if (activeFile === file) {
        setActiveFile(next[next.length - 1]);
      }

      return next;
    });
  };

  return (
    <main className="h-screen w-screen overflow-hidden p-0 bg-[#0a0e14]">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="h-full w-full flex flex-col"
      >
        <div className="flex flex-1 flex-col overflow-hidden bg-[#0b1017]/95 shadow-2xl backdrop-blur">
          <Topbar />
          <div className="flex flex-1 min-h-0 flex-col lg:flex-row">
            <Sidebar
              activeFile={activeFile}
              onOpenFile={openFile}
              mobileOpen={mobileSidebarOpen}
              onCloseMobile={() => setMobileSidebarOpen(false)}
            />
            <section className="flex min-h-0 flex-1 flex-col overflow-hidden">
              <Tabs activeFile={activeFile} openFiles={openFiles} onSelect={openFile} onClose={closeFile} />
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeFile}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2, ease: "easeOut" }}
                  className="flex min-h-0 flex-1 flex-col"
                >
                  <Editor activeFile={activeFile} onOpenFile={openFile} />
                </motion.div>
              </AnimatePresence>
              <StatusBar />
            </section>
          </div>
        </div>
      </motion.div>
    </main>
  );
}
