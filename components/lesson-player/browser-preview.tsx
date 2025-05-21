"use client"

import { useRef, useEffect } from "react"

interface BrowserPreviewProps {
  html: string
  css: string
  js: string
}

export function BrowserPreview({ html, css, js }: BrowserPreviewProps) {
  const iframeRef = useRef<HTMLIFrameElement>(null)

  // Update iframe content when props change
  useEffect(() => {
    if (iframeRef.current) {
      const iframe = iframeRef.current
      const doc = iframe.contentDocument || iframe.contentWindow?.document

      if (doc) {
        doc.open()

        // Extract body content from HTML if it's a full HTML document
        let bodyContent = html
        if (html.includes("<body>")) {
          const bodyMatch = html.match(/<body>([\s\S]*)<\/body>/i)
          if (bodyMatch && bodyMatch[1]) {
            bodyContent = bodyMatch[1]
          }
        }

        doc.write(`
          <!DOCTYPE html>
          <html>
            <head>
              <style>${css || ""}</style>
            </head>
            <body>
              ${bodyContent}
              <script>${js || ""}</script>
            </body>
          </html>
        `)
        doc.close()
      }
    }
  }, [html, css, js])

  return (
    <iframe ref={iframeRef} className="h-full w-full border-none bg-white" sandbox="allow-scripts" title="Preview" />
  )
}
