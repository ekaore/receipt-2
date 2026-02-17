import { DownloadCard } from "@/components/download-card"

export default function HomePage() {
  return (
    <main
      className="min-h-screen flex items-center justify-center p-6"
      style={{
        background: 'linear-gradient(135deg, #93c5fd 0%, #60a5fa 50%, #2563eb 100%)',
      }}
    >
      <DownloadCard />
    </main>
  )
}
