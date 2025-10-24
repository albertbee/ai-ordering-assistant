"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { AppHeader } from "@/components/app-header"
import { MapPin, Clock, DollarSign, Star, Navigation, Phone, ArrowLeft } from "lucide-react"
import Link from "next/link"

interface Store {
  id: number
  name: string
  category: string
  rating: number
  priceLevel: string
  distance: string
  address: string
  hours: string
  phone: string
  description: string
  tags: string[]
}

export default function ResultsPage() {
  const [userInput, setUserInput] = useState("")
  const [stores, setStores] = useState<Store[]>([])
  const router = useRouter()

  useEffect(() => {
    // Get user input from sessionStorage
    const input = sessionStorage.getItem("userInput")
    if (!input) {
      router.push("/input")
      return
    }
    setUserInput(input)

    // Mock AI-generated store recommendations
    const mockStores: Store[] = [
      {
        id: 1,
        name: "浪漫西餐厅",
        category: "西餐 · 约会",
        rating: 4.8,
        priceLevel: "¥¥",
        distance: "1.2km",
        address: "朝阳区三里屯太古里南区",
        hours: "11:00 - 22:00",
        phone: "010-12345678",
        description: "环境优雅，灯光柔和，适合情侣约会。提供精致的法式料理和意大利菜品。",
        tags: ["环境好", "适合约会", "价格适中", "服务好"],
      },
      {
        id: 2,
        name: "花园餐厅",
        category: "融合菜 · 约会",
        rating: 4.6,
        priceLevel: "¥¥",
        distance: "2.5km",
        address: "朝阳区工体北路",
        hours: "10:30 - 23:00",
        phone: "010-87654321",
        description: "拥有室外花园露台，环境清新自然。菜品融合中西风味，创意十足。",
        tags: ["有露台", "环境好", "创意菜", "拍照好看"],
      },
      {
        id: 3,
        name: "湖畔咖啡厅",
        category: "咖啡厅 · 约会",
        rating: 4.7,
        priceLevel: "¥¥",
        distance: "3.8km",
        address: "朝阳公园西门",
        hours: "09:00 - 21:00",
        phone: "010-11223344",
        description: "临湖而建，景色优美。提供精品咖啡和轻食，氛围轻松惬意。",
        tags: ["景色好", "安静", "咖啡好", "适合聊天"],
      },
    ]

    setStores(mockStores)
  }, [router])

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <AppHeader />

      <main className="flex flex-1 flex-col px-6 pb-8 pt-4">
        <Link
          href="/input"
          className="mb-6 flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          重新输入
        </Link>

        <div className="mb-6">
          <h1 className="text-balance text-2xl font-medium leading-relaxed text-foreground">为你推荐这些地方</h1>
          <p className="mt-2 text-balance text-sm text-muted-foreground">根据你的需求：{userInput}</p>
        </div>

        <div className="space-y-4">
          {stores.map((store, index) => (
            <div
              key={store.id}
              className="group relative overflow-hidden rounded-2xl border-2 border-border bg-card p-6 shadow-sm transition-all hover:border-primary/50 hover:shadow-md"
            >
              {/* Ranking Badge */}
              <div className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full bg-primary text-sm font-medium text-primary-foreground">
                {index + 1}
              </div>

              {/* Store Info */}
              <div className="mb-4">
                <h2 className="text-balance text-xl font-medium leading-relaxed text-foreground">{store.name}</h2>
                <p className="mt-1 text-sm text-muted-foreground">{store.category}</p>
              </div>

              {/* Rating and Price */}
              <div className="mb-4 flex items-center gap-4">
                <div className="flex items-center gap-1">
                  <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" strokeWidth={1.5} />
                  <span className="text-sm font-medium text-foreground">{store.rating}</span>
                </div>
                <div className="flex items-center gap-1">
                  <DollarSign className="h-4 w-4 text-muted-foreground" strokeWidth={1.5} />
                  <span className="text-sm text-muted-foreground">{store.priceLevel}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Navigation className="h-4 w-4 text-muted-foreground" strokeWidth={1.5} />
                  <span className="text-sm text-muted-foreground">{store.distance}</span>
                </div>
              </div>

              {/* Description */}
              <p className="mb-4 text-sm leading-relaxed text-foreground">{store.description}</p>

              {/* Tags */}
              <div className="mb-4 flex flex-wrap gap-2">
                {store.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Details */}
              <div className="space-y-2 border-t border-border pt-4">
                <div className="flex items-start gap-2">
                  <MapPin className="mt-0.5 h-4 w-4 flex-shrink-0 text-muted-foreground" strokeWidth={1.5} />
                  <span className="text-sm text-muted-foreground">{store.address}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 flex-shrink-0 text-muted-foreground" strokeWidth={1.5} />
                  <span className="text-sm text-muted-foreground">{store.hours}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="h-4 w-4 flex-shrink-0 text-muted-foreground" strokeWidth={1.5} />
                  <span className="text-sm text-muted-foreground">{store.phone}</span>
                </div>
              </div>

              <Link
                href={`/store/${store.id}`}
                className="mt-4 block w-full rounded-full bg-primary px-6 py-3 text-center text-sm font-medium text-primary-foreground transition-all hover:bg-primary/90 active:scale-95"
              >
                查看详情
              </Link>
            </div>
          ))}
        </div>

        {/* Try Again Button */}
        <Link
          href="/input"
          className="mt-6 w-full rounded-full border-2 border-border bg-background px-6 py-3 text-center text-sm font-medium text-foreground transition-all hover:bg-muted active:scale-95"
        >
          换个需求试试
        </Link>
      </main>
    </div>
  )
}
