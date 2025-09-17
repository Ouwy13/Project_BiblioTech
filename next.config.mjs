/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    // Permite ESLint durante builds para manter qualidade do código
    ignoreDuringBuilds: false,
  },
  typescript: {
    // Permite verificação de tipos durante builds para evitar erros em produção
    ignoreBuildErrors: false,
  },
  images: {
    unoptimized: false,
    // Configurações otimizadas para Vercel
    formats: ['image/webp', 'image/avif'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
  },
  experimental: {
    optimizePackageImports: ['lucide-react', '@radix-ui/react-icons'],
  },
  // Headers de segurança
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'Referrer-Policy',
            value: 'origin-when-cross-origin',
          },
        ],
      },
    ]
  },
}

export default nextConfig
