import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
    turbopack: {
        rules: {
            // Any file imported with `?raw` is loaded as a string
            '*': { condition: { query: '?raw' }, type: 'text' },
        },
    },
}

export default nextConfig