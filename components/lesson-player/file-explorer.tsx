"use client"

import { useState } from "react"
import { File, FolderClosed, FolderOpen } from "lucide-react"
import { cn } from "@/lib/utils"

interface FileExplorerProps {
  files: string[]
  currentFile: string
  onSelectFile: (file: string) => void
}

export function FileExplorer({ files, currentFile, onSelectFile }: FileExplorerProps) {
  // Group files by folder
  const fileStructure = files.reduce<Record<string, string[]>>((acc, file) => {
    const parts = file.split("/")

    if (parts.length === 1) {
      if (!acc["root"]) acc["root"] = []
      acc["root"].push(file)
    } else {
      const folder = parts.slice(0, -1).join("/")
      const fileName = parts[parts.length - 1]
      if (!acc[folder]) acc[folder] = []
      acc[folder].push(fileName)
    }

    return acc
  }, {})

  // Track open folders
  const [openFolders, setOpenFolders] = useState<Record<string, boolean>>({
    root: true,
  })

  // Toggle folder open/closed
  const toggleFolder = (folder: string) => {
    setOpenFolders((prev) => ({
      ...prev,
      [folder]: !prev[folder],
    }))
  }

  // Get file icon based on extension
  const getFileIcon = (file: string) => {
    if (file.endsWith(".html")) return <div className="h-4 w-4 text-orange-400">🌐</div>
    if (file.endsWith(".css")) return <div className="h-4 w-4 text-blue-400">🎨</div>
    if (file.endsWith(".js")) return <div className="h-4 w-4 text-yellow-400">📜</div>
    return <File className="h-4 w-4 text-slate-400" />
  }

  return (
    <div className="text-sm">
      {/* Root files */}
      {fileStructure["root"]?.map((file) => (
        <div
          key={file}
          className={cn(
            "flex cursor-pointer items-center gap-2 rounded px-2 py-1 hover:bg-slate-800",
            currentFile === file && "bg-[#4ade80]/10 text-[#4ade80]",
          )}
          onClick={() => onSelectFile(file)}
        >
          {getFileIcon(file)}
          <span>{file}</span>
        </div>
      ))}

      {/* Folders and their files */}
      {Object.keys(fileStructure)
        .filter((folder) => folder !== "root")
        .map((folder) => (
          <div key={folder}>
            <div
              className="flex cursor-pointer items-center gap-2 rounded px-2 py-1 hover:bg-slate-800"
              onClick={() => toggleFolder(folder)}
            >
              {openFolders[folder] ? (
                <FolderOpen className="h-4 w-4 text-[#4ade80]" />
              ) : (
                <FolderClosed className="h-4 w-4 text-slate-400" />
              )}
              <span>{folder}</span>
            </div>

            {openFolders[folder] && (
              <div className="ml-4 border-l border-slate-800 pl-2">
                {fileStructure[folder].map((file) => {
                  const fullPath = `${folder}/${file}`
                  return (
                    <div
                      key={fullPath}
                      className={cn(
                        "flex cursor-pointer items-center gap-2 rounded px-2 py-1 hover:bg-slate-800",
                        currentFile === fullPath && "bg-[#4ade80]/10 text-[#4ade80]",
                      )}
                      onClick={() => onSelectFile(fullPath)}
                    >
                      {getFileIcon(file)}
                      <span>{file}</span>
                    </div>
                  )
                })}
              </div>
            )}
          </div>
        ))}
    </div>
  )
}
