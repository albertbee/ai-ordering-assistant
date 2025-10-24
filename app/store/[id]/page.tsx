"use client"

import { useEffect, useState } from "react"
import { useRouter, useParams } from "next/navigation"
import { AppHeader } from "@/components/app-header"
import {
  MapPin,
  Clock,
  DollarSign,
  Star,
  Navigation,
  Phone,
  ArrowLeft,
  Heart,
  Share2,
  Calendar,
  Users,
} from "lucide-react"
import Link from "next/link"
import Image from "next/image"

interface StoreDetail {
  id: number
  name: string
  category: string
  rating: number
  reviewCount: number
  priceLevel: string
  distance: string
  address: string
  hours: string
  phone: string
  description: string
  tags: string[]
  images: string[]
  features: string[]
  menu: { name: string; price: string }[]
}

export default function StorePage() {
  const params = useParams()
  const router = useRouter()
  const [store, setStore] = useState<StoreDetail | null>(null)
  const [isFavorite, setIsFavorite] = useState(false)

  useEffect(() => {
    // Mock store data - in a real app, this would fetch from an API
    const mockStoreData: Record<string, StoreDetail> = {
      "1": {
        id: 1,
        name: "浪漫西餐厅",
        category: "西餐 · 约会",
        rating: 4.8,
        reviewCount: 1234,
        priceLevel: "¥¥",
        distance: "1.2km",
        address: "朝阳区三里屯太古里南区 L312",
        hours: "11:00 - 22:00",
        phone: "010-12345678",
        description:
          "浪漫西餐厅位于三里屯核心地段，拥有优雅的用餐环境和柔和的灯光设计。餐厅主打法式和意大利料理，所有食材均从原产地空运而来，确保最佳品质。特别推荐我们的招牌菜品：松露意面和法式鹅肝。餐厅还提供私密包间，非常适合情侣约会和商务宴请。",
        tags: ["环境好", "适合约会", "价格适中", "服务好", "停车方便", "有包间"],
        images: ["/romantic-restaurant-interior.jpg", "/fine-dining-table-setting.jpg", "/elegant-restaurant-ambiance.jpg"],
        features: ["免费WiFi", "可预订", "接受信用卡", "有停车位", "无障碍设施", "儿童座椅"],
        menu: [
          { name: "松露意面", price: "¥128" },
          { name: "法式鹅肝", price: "¥168" },
          { name: "牛排套餐", price: "¥298" },
          { name: "海鲜拼盘", price: "¥388" },
        ],
      },
      "2": {
        id: 2,
        name: "花园餐厅",
        category: "融合菜 · 约会",
        rating: 4.6,
        reviewCount: 856,
        priceLevel: "¥¥",
        distance: "2.5km",
        address: "朝阳区工体北路 88号",
        hours: "10:30 - 23:00",
        phone: "010-87654321",
        description:
          "花园餐厅以其独特的室外花园露台而闻名，四季鲜花盛开，环境清新自然。餐厅菜品融合中西风味，创意十足，每季度更新菜单。特别推荐我们的花园下午茶和创意融合菜。露台区域可容纳50人，适合举办各类聚会活动。",
        tags: ["有露台", "环境好", "创意菜", "拍照好看", "下午茶", "适合聚会"],
        images: ["/garden-restaurant-outdoor-terrace.jpg", "/fusion-cuisine-plating.jpg", "/restaurant-garden-flowers.jpg"],
        features: ["室外座位", "宠物友好", "免费WiFi", "可预订", "接受信用卡", "有停车位"],
        menu: [
          { name: "花园沙拉", price: "¥68" },
          { name: "创意融合主菜", price: "¥158" },
          { name: "下午茶套餐", price: "¥198" },
          { name: "特色甜品", price: "¥58" },
        ],
      },
      "3": {
        id: 3,
        name: "湖畔咖啡厅",
        category: "咖啡厅 · 约会",
        rating: 4.7,
        reviewCount: 2103,
        priceLevel: "¥¥",
        distance: "3.8km",
        address: "朝阳公园西门内 200米",
        hours: "09:00 - 21:00",
        phone: "010-11223344",
        description:
          "湖畔咖啡厅临湖而建，拥有270度的湖景视野。店内采用北欧简约风格装修，大面积落地窗让自然光线充分洒入。我们提供精品手冲咖啡和各类轻食，所有咖啡豆均为自家烘焙。这里氛围轻松惬意，是阅读、工作和约会的理想场所。",
        tags: ["景色好", "安静", "咖啡好", "适合聊天", "适合工作", "有插座"],
        images: ["/lakeside-cafe-with-view.jpg", "/specialty-coffee-brewing.png", "/cozy-cafe-interior.png"],
        features: ["湖景", "免费WiFi", "充电插座", "可预订", "接受信用卡", "外卖服务"],
        menu: [
          { name: "手冲咖啡", price: "¥38" },
          { name: "拿铁", price: "¥32" },
          { name: "轻食套餐", price: "¥68" },
          { name: "特色甜品", price: "¥45" },
        ],
      },
    }

    const storeId = params.id as string
    const storeData = mockStoreData[storeId]

    if (storeData) {
      setStore(storeData)
    } else {
      router.push("/results")
    }
  }, [params.id, router])

  if (!store) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="animate-pulse text-muted-foreground">加载中...</div>
      </div>
    )
  }

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <AppHeader />

      <main className="flex flex-1 flex-col">
        {/* Image Gallery */}
        <div className="relative h-64 w-full overflow-hidden bg-muted">
          <Image src={store.images[0] || "/placeholder.svg"} alt={store.name} fill className="object-cover" priority />
          <Link
            href="/results"
            className="absolute left-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-background/80 backdrop-blur-sm transition-colors hover:bg-background"
          >
            <ArrowLeft className="h-5 w-5 text-foreground" strokeWidth={1.5} />
          </Link>
          <div className="absolute right-4 top-4 flex gap-2">
            <button
              onClick={() => setIsFavorite(!isFavorite)}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-background/80 backdrop-blur-sm transition-colors hover:bg-background"
            >
              <Heart
                className={`h-5 w-5 ${isFavorite ? "fill-red-500 text-red-500" : "text-foreground"}`}
                strokeWidth={1.5}
              />
            </button>
            <button className="flex h-10 w-10 items-center justify-center rounded-full bg-background/80 backdrop-blur-sm transition-colors hover:bg-background">
              <Share2 className="h-5 w-5 text-foreground" strokeWidth={1.5} />
            </button>
          </div>
        </div>

        <div className="flex flex-1 flex-col px-6 pb-8 pt-6">
          {/* Store Header */}
          <div className="mb-6">
            <h1 className="text-balance text-3xl font-medium leading-relaxed text-foreground">{store.name}</h1>
            <p className="mt-1 text-muted-foreground">{store.category}</p>
          </div>

          {/* Rating and Stats */}
          <div className="mb-6 flex items-center gap-4">
            <div className="flex items-center gap-1">
              <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" strokeWidth={1.5} />
              <span className="text-lg font-medium text-foreground">{store.rating}</span>
              <span className="text-sm text-muted-foreground">({store.reviewCount}条评价)</span>
            </div>
            <div className="flex items-center gap-1">
              <DollarSign className="h-5 w-5 text-muted-foreground" strokeWidth={1.5} />
              <span className="text-muted-foreground">{store.priceLevel}</span>
            </div>
            <div className="flex items-center gap-1">
              <Navigation className="h-5 w-5 text-muted-foreground" strokeWidth={1.5} />
              <span className="text-muted-foreground">{store.distance}</span>
            </div>
          </div>

          {/* Tags */}
          <div className="mb-6 flex flex-wrap gap-2">
            {store.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-secondary px-3 py-1.5 text-sm font-medium text-secondary-foreground"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Description */}
          <div className="mb-6">
            <h2 className="mb-3 text-lg font-medium text-foreground">餐厅介绍</h2>
            <p className="leading-relaxed text-muted-foreground">{store.description}</p>
          </div>

          {/* Features */}
          <div className="mb-6">
            <h2 className="mb-3 text-lg font-medium text-foreground">设施服务</h2>
            <div className="grid grid-cols-2 gap-2">
              {store.features.map((feature) => (
                <div key={feature} className="flex items-center gap-2 rounded-lg bg-muted/50 px-3 py-2">
                  <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                  <span className="text-sm text-foreground">{feature}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Menu Highlights */}
          <div className="mb-6">
            <h2 className="mb-3 text-lg font-medium text-foreground">推荐菜品</h2>
            <div className="space-y-2">
              {store.menu.map((item) => (
                <div key={item.name} className="flex items-center justify-between rounded-lg bg-muted/50 px-4 py-3">
                  <span className="text-foreground">{item.name}</span>
                  <span className="font-medium text-primary">{item.price}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Contact Info */}
          <div className="mb-6 space-y-3 rounded-2xl border-2 border-border bg-card p-4">
            <div className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-5 w-5 flex-shrink-0 text-primary" strokeWidth={1.5} />
              <div>
                <p className="text-sm font-medium text-foreground">地址</p>
                <p className="mt-1 text-sm text-muted-foreground">{store.address}</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Clock className="mt-0.5 h-5 w-5 flex-shrink-0 text-primary" strokeWidth={1.5} />
              <div>
                <p className="text-sm font-medium text-foreground">营业时间</p>
                <p className="mt-1 text-sm text-muted-foreground">{store.hours}</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Phone className="mt-0.5 h-5 w-5 flex-shrink-0 text-primary" strokeWidth={1.5} />
              <div>
                <p className="text-sm font-medium text-foreground">电话</p>
                <p className="mt-1 text-sm text-muted-foreground">{store.phone}</p>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3">
            <button className="flex flex-1 items-center justify-center gap-2 rounded-full border-2 border-border bg-background px-6 py-4 text-sm font-medium text-foreground transition-all hover:bg-muted active:scale-95">
              <Users className="h-5 w-5" strokeWidth={1.5} />
              <span>邀请朋友</span>
            </button>
            <button className="flex flex-1 items-center justify-center gap-2 rounded-full bg-primary px-6 py-4 text-sm font-medium text-primary-foreground shadow-lg transition-all hover:bg-primary/90 hover:shadow-xl active:scale-95">
              <Calendar className="h-5 w-5" strokeWidth={1.5} />
              <span>立即预订</span>
            </button>
          </div>
        </div>
      </main>
    </div>
  )
}
