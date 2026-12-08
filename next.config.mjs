import { dirname } from "node:path"
import { fileURLToPath } from "node:url"

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  turbopack: {
    // Evita que o Next procure lockfiles em pastas acima do projeto.
    root: dirname(fileURLToPath(import.meta.url)),
  },
}

export default nextConfig
