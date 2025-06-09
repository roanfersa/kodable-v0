"use client"

import { useEffect, useState } from "react"

interface BrowserPreviewProps {
  html: string
  css: string
  js: string
}

export function BrowserPreview({ html, css, js }: BrowserPreviewProps) {
  const [content, setContent] = useState("")
  const [key, setKey] = useState(0)

  // Prepare the full HTML content whenever props change
  useEffect(() => {
    // Create a complete HTML document with the provided HTML, CSS, and JS
    const fullHtml = `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="UTF-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <style>${css || ""}</style>
        </head>
        <body>
          ${extractBodyContent(html)}
          <script>
            try {
              ${js || ""}
            } catch (error) {
              console.error('JavaScript Error:', error);
            }
          </script>
        </body>
      </html>
    `
    setContent(fullHtml)
    // Force re-render by changing key
    setKey((prev) => prev + 1)
  }, [html, css, js])

  // Helper function to extract body content from HTML
  function extractBodyContent(htmlContent: string) {
    // If the HTML includes a body tag, extract its content
    if (htmlContent.includes("<body>")) {
      const bodyMatch = htmlContent.match(/<body[^>]*>([\s\S]*)<\/body>/i)
      if (bodyMatch && bodyMatch[1]) {
        return bodyMatch[1]
      }
    }
    // If it's a complete HTML document, return as is
    if (htmlContent.includes("<!DOCTYPE") || htmlContent.includes("<html")) {
      return htmlContent.replace(/<style[\s\S]*?<\/style>/gi, "").replace(/<script[\s\S]*?<\/script>/gi, "")
    }
    // Otherwise, return the HTML as body content
    return htmlContent
  }

  return (
    <iframe
      key={key}
      srcDoc={content}
      className="h-full w-full border-none bg-white"
      sandbox="allow-scripts allow-same-origin"
      title="Preview"
    />
  )
}
