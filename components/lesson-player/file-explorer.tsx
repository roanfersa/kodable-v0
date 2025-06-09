"use client"

import type React from "react"

import { useState } from "react"
import { File, FolderClosed, FolderOpen, Plus, FileText, Folder } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

interface FileExplorerProps {
  files: string[]
  currentFile: string
  onSelectFile: (file: string) => void
  onCreateFile?: (fileName: string, folderPath?: string) => void
  onCreateFolder?: (folderName: string, parentPath?: string) => void
}

export function FileExplorer({ files, currentFile, onSelectFile, onCreateFile, onCreateFolder }: FileExplorerProps) {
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

  // Dialog states
  const [showCreateFileDialog, setShowCreateFileDialog] = useState(false)
  const [showCreateFolderDialog, setShowCreateFolderDialog] = useState(false)
  const [newFileName, setNewFileName] = useState("")
  const [newFolderName, setNewFolderName] = useState("")
  const [selectedFolderForCreation, setSelectedFolderForCreation] = useState<string | undefined>()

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
    if (file.endsWith(".json")) return <div className="h-4 w-4 text-green-400">📋</div>
    if (file.endsWith(".md")) return <div className="h-4 w-4 text-purple-400">📝</div>
    return <File className="h-4 w-4 text-slate-400" />
  }

  // Handle create file
  const handleCreateFile = (folderPath?: string) => {
    setSelectedFolderForCreation(folderPath)
    setNewFileName("")
    setShowCreateFileDialog(true)
  }

  // Handle create folder
  const handleCreateFolder = (parentPath?: string) => {
    setSelectedFolderForCreation(parentPath)
    setNewFolderName("")
    setShowCreateFolderDialog(true)
  }

  // Confirm create file
  const confirmCreateFile = () => {
    if (newFileName.trim() && onCreateFile) {
      // Add default extension if none provided
      let fileName = newFileName.trim()
      if (!fileName.includes(".")) {
        fileName += ".txt"
      }

      onCreateFile(fileName, selectedFolderForCreation)
      setShowCreateFileDialog(false)
      setNewFileName("")
      setSelectedFolderForCreation(undefined)
    }
  }

  // Confirm create folder
  const confirmCreateFolder = () => {
    if (newFolderName.trim() && onCreateFolder) {
      onCreateFolder(newFolderName.trim(), selectedFolderForCreation)
      setShowCreateFolderDialog(false)
      setNewFolderName("")
      setSelectedFolderForCreation(undefined)
    }
  }

  // Handle key press in dialogs
  const handleKeyPress = (e: React.KeyboardEvent, action: () => void) => {
    if (e.key === "Enter") {
      action()
    }
  }

  return (
    <div className="text-sm">
      {/* Root files */}
      {fileStructure["root"]?.map((file) => (
        <div key={file} className="group relative">
          <div
            className={cn(
              "flex cursor-pointer items-center gap-2 rounded px-2 py-1 hover:bg-slate-800",
              currentFile === file && "bg-[#4ade80]/10 text-[#4ade80]",
            )}
            onClick={() => onSelectFile(file)}
          >
            {getFileIcon(file)}
            <span>{file}</span>
          </div>

          {/* Context menu for root level */}
          <div className="absolute right-1 top-1 opacity-0 group-hover:opacity-100">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="h-5 w-5 text-slate-400 hover:text-slate-200">
                  <Plus className="h-3 w-3" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-48 bg-[#1a1a1a] border-slate-800 text-slate-200">
                <DropdownMenuItem className="cursor-pointer hover:bg-slate-800" onClick={() => handleCreateFile()}>
                  <FileText className="mr-2 h-4 w-4" />
                  New File
                </DropdownMenuItem>
                <DropdownMenuItem className="cursor-pointer hover:bg-slate-800" onClick={() => handleCreateFolder()}>
                  <Folder className="mr-2 h-4 w-4" />
                  New Folder
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      ))}

      {/* Folders and their files */}
      {Object.keys(fileStructure)
        .filter((folder) => folder !== "root")
        .map((folder) => (
          <div key={folder} className="group relative">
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

            {/* Context menu for folders */}
            <div className="absolute right-1 top-1 opacity-0 group-hover:opacity-100">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon" className="h-5 w-5 text-slate-400 hover:text-slate-200">
                    <Plus className="h-3 w-3" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-48 bg-[#1a1a1a] border-slate-800 text-slate-200">
                  <DropdownMenuItem
                    className="cursor-pointer hover:bg-slate-800"
                    onClick={() => handleCreateFile(folder)}
                  >
                    <FileText className="mr-2 h-4 w-4" />
                    New File in {folder}
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    className="cursor-pointer hover:bg-slate-800"
                    onClick={() => handleCreateFolder(folder)}
                  >
                    <Folder className="mr-2 h-4 w-4" />
                    New Folder in {folder}
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>

            {openFolders[folder] && (
              <div className="ml-4 border-l border-slate-800 pl-2">
                {fileStructure[folder].map((file) => {
                  const fullPath = `${folder}/${file}`
                  return (
                    <div key={fullPath} className="group relative">
                      <div
                        className={cn(
                          "flex cursor-pointer items-center gap-2 rounded px-2 py-1 hover:bg-slate-800",
                          currentFile === fullPath && "bg-[#4ade80]/10 text-[#4ade80]",
                        )}
                        onClick={() => onSelectFile(fullPath)}
                      >
                        {getFileIcon(file)}
                        <span>{file}</span>
                      </div>
                    </div>
                  )
                })}
              </div>
            )}
          </div>
        ))}

      {/* Create File Dialog */}
      <Dialog open={showCreateFileDialog} onOpenChange={setShowCreateFileDialog}>
        <DialogContent className="sm:max-w-md bg-[#1a1a1a] border-slate-800">
          <DialogHeader>
            <DialogTitle className="text-slate-200">Create New File</DialogTitle>
            <DialogDescription className="text-slate-400">
              {selectedFolderForCreation
                ? `Create a new file in "${selectedFolderForCreation}"`
                : "Create a new file in the root directory"}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label htmlFor="fileName" className="text-slate-200">
                File Name
              </Label>
              <Input
                id="fileName"
                value={newFileName}
                onChange={(e) => setNewFileName(e.target.value)}
                onKeyPress={(e) => handleKeyPress(e, confirmCreateFile)}
                placeholder="example.html"
                className="mt-1 bg-slate-800 border-slate-700 text-slate-200"
                autoFocus
              />
              <p className="text-xs text-slate-500 mt-1">
                If no extension is provided, .txt will be added automatically
              </p>
            </div>
            <div className="flex justify-end gap-2">
              <Button
                variant="outline"
                onClick={() => setShowCreateFileDialog(false)}
                className="border-slate-700 text-slate-300 hover:bg-slate-800"
              >
                Cancel
              </Button>
              <Button
                onClick={confirmCreateFile}
                disabled={!newFileName.trim()}
                className="bg-[#4ade80] text-black hover:bg-[#4ade80]/90"
              >
                Create File
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Create Folder Dialog */}
      <Dialog open={showCreateFolderDialog} onOpenChange={setShowCreateFolderDialog}>
        <DialogContent className="sm:max-w-md bg-[#1a1a1a] border-slate-800">
          <DialogHeader>
            <DialogTitle className="text-slate-200">Create New Folder</DialogTitle>
            <DialogDescription className="text-slate-400">
              {selectedFolderForCreation
                ? `Create a new folder inside "${selectedFolderForCreation}"`
                : "Create a new folder in the root directory"}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label htmlFor="folderName" className="text-slate-200">
                Folder Name
              </Label>
              <Input
                id="folderName"
                value={newFolderName}
                onChange={(e) => setNewFolderName(e.target.value)}
                onKeyPress={(e) => handleKeyPress(e, confirmCreateFolder)}
                placeholder="components"
                className="mt-1 bg-slate-800 border-slate-700 text-slate-200"
                autoFocus
              />
            </div>
            <div className="flex justify-end gap-2">
              <Button
                variant="outline"
                onClick={() => setShowCreateFolderDialog(false)}
                className="border-slate-700 text-slate-300 hover:bg-slate-800"
              >
                Cancel
              </Button>
              <Button
                onClick={confirmCreateFolder}
                disabled={!newFolderName.trim()}
                className="bg-[#4ade80] text-black hover:bg-[#4ade80]/90"
              >
                Create Folder
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
