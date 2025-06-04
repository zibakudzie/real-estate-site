import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Calendar, User, Search, TrendingUp, Home, DollarSign } from "lucide-react"
import Image from "next/image"

const blogPosts = [
  {
    id: 1,
    title: "10 Tips for First-Time Home Buyers in 2024",
    excerpt: "Navigate the real estate market with confidence using these essential tips for first-time buyers.",
    author: "Sarah Johnson",
    date: "March 15, 2024",
    category: "Buying Tips",
    image: "/placeholder.svg?height=300&width=400",
    readTime: "5 min read",
  },
  {
    id: 2,
    title: "Seattle Real Estate Market Trends: Q1 2024 Report",
    excerpt: "Comprehensive analysis of the Seattle real estate market performance and future predictions.",
    author: "Michael Chen",
    date: "March 12, 2024",
    category: "Market Analysis",
    image: "/placeholder.svg?height=300&width=400",
    readTime: "8 min read",
  },
  {
    id: 3,
    title: "How to Stage Your Home for a Quick Sale",
    excerpt: "Professional staging tips that can help you sell your home faster and for a better price.",
    author: "Emily Rodriguez",
    date: "March 10, 2024",
    category: "Selling Tips",
    image: "/placeholder.svg?height=300&width=400",
    readTime: "6 min read",
  },
  {
    id: 4,
    title: "Investment Properties: What You Need to Know",
    excerpt: "A beginner's guide to real estate investment and building wealth through property.",
    author: "David Kim",
    date: "March 8, 2024",
    category: "Investment",
    image: "/placeholder.svg?height=300&width=400",
    readTime: "10 min read",
  },
  {
    id: 5,
    title: "Understanding Mortgage Rates and How They Affect You",
    excerpt: "Everything you need to know about mortgage rates and their impact on your home buying journey.",
    author: "Lisa Thompson",
    date: "March 5, 2024",
    category: "Finance",
    image: "/placeholder.svg?height=300&width=400",
    readTime: "7 min read",
  },
  {
    id: 6,
    title: "Neighborhood Spotlight: Capitol Hill, Seattle",
    excerpt: "Discover what makes Capitol Hill one of Seattle's most desirable neighborhoods.",
    author: "James Wilson",
    date: "March 3, 2024",
    category: "Neighborhoods",
    image: "/placeholder.svg?height=300&width=400",
    readTime: "4 min read",
  },
]

const categories = [
  { name: "All Posts", count: 24, icon: Home },
  { name: "Buying Tips", count: 8, icon: TrendingUp },
  { name: "Selling Tips", count: 6, icon: DollarSign },
  { name: "Market Analysis", count: 5, icon: TrendingUp },
  { name: "Investment", count: 3, icon: DollarSign },
  { name: "Finance", count: 2, icon: DollarSign },
]

export default function BlogPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="border-b bg-white">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center space-x-2">
              <div className="h-8 w-8 bg-sky-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">RE</span>
              </div>
              <span className="text-xl font-bold">RealEstate Pro</span>
            </Link>
            <div className="hidden md:flex items-center space-x-6">
              <Link href="/" className="text-gray-700 hover:text-sky-500">
                Home
              </Link>
              <Link href="/properties" className="text-gray-700 hover:text-sky-500">
                Properties
              </Link>
              <Link href="/blog" className="text-sky-500 font-medium">
                Blog
              </Link>
              <Link href="/about" className="text-gray-700 hover:text-sky-500">
                About
              </Link>
              <Link href="/contact" className="text-gray-700 hover:text-sky-500">
                Contact
              </Link>
            </div>
            <div className="flex items-center space-x-2">
              <Link href="/login">
                <Button variant="outline">Login</Button>
              </Link>
              <Link href="/register">
                <Button>Sign Up</Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="bg-sky-500 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold mb-4">Real Estate Insights & Tips</h1>
          <p className="text-xl text-sky-100 max-w-2xl mx-auto mb-8">
            Stay informed with the latest market trends, expert advice, and insider tips from our real estate
            professionals.
          </p>

          {/* Search Bar */}
          <div className="max-w-md mx-auto">
            <div className="relative">
              <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
              <Input placeholder="Search articles..." className="pl-10 bg-white text-gray-900" />
            </div>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="space-y-6">
              {/* Categories */}
              <Card>
                <CardHeader>
                  <CardTitle>Categories</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {categories.map((category) => (
                      <button
                        key={category.name}
                        className="w-full flex items-center justify-between p-3 text-left hover:bg-gray-50 rounded-lg transition-colors"
                      >
                        <div className="flex items-center space-x-3">
                          <category.icon className="h-4 w-4 text-sky-500" />
                          <span>{category.name}</span>
                        </div>
                        <Badge variant="secondary">{category.count}</Badge>
                      </button>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Recent Posts */}
              <Card>
                <CardHeader>
                  <CardTitle>Recent Posts</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {blogPosts.slice(0, 3).map((post) => (
                      <div key={post.id} className="flex space-x-3">
                        <Image
                          src={post.image || "/placeholder.svg"}
                          alt={post.title}
                          width={60}
                          height={60}
                          className="rounded-lg object-cover flex-shrink-0"
                        />
                        <div>
                          <h4 className="font-medium text-sm leading-tight mb-1">{post.title}</h4>
                          <p className="text-xs text-gray-600">{post.date}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Newsletter Signup */}
              <Card>
                <CardHeader>
                  <CardTitle>Stay Updated</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-gray-600 mb-4">
                    Subscribe to our newsletter for the latest real estate insights and market updates.
                  </p>
                  <div className="space-y-3">
                    <Input placeholder="Your email address" type="email" />
                    <Button className="w-full">Subscribe</Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-2xl font-bold">Latest Articles</h2>
                <p className="text-gray-600">{blogPosts.length} articles found</p>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-sm text-gray-600">Sort by:</span>
                <Button variant="outline" size="sm">
                  Latest
                </Button>
              </div>
            </div>

            {/* Blog Posts Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {blogPosts.map((post) => (
                <Card key={post.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                  <div className="relative">
                    <Image
                      src={post.image || "/placeholder.svg"}
                      alt={post.title}
                      width={400}
                      height={300}
                      className="w-full h-48 object-cover"
                    />
                    <Badge className="absolute top-4 left-4 bg-sky-500">{post.category}</Badge>
                  </div>
                  <CardHeader>
                    <CardTitle className="text-xl leading-tight">
                      <Link href={`/blog/${post.id}`} className="hover:text-sky-500 transition-colors">
                        {post.title}
                      </Link>
                    </CardTitle>
                    <p className="text-gray-600 text-sm leading-relaxed">{post.excerpt}</p>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-between text-sm text-gray-500">
                      <div className="flex items-center space-x-4">
                        <div className="flex items-center space-x-1">
                          <User className="h-4 w-4" />
                          <span>{post.author}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Calendar className="h-4 w-4" />
                          <span>{post.date}</span>
                        </div>
                      </div>
                      <span>{post.readTime}</span>
                    </div>
                  </CardContent>
                  <CardFooter>
                    <Link href={`/blog/${post.id}`} className="w-full">
                      <Button variant="outline" className="w-full">
                        Read More
                      </Button>
                    </Link>
                  </CardFooter>
                </Card>
              ))}
            </div>

            {/* Pagination */}
            <div className="flex items-center justify-center space-x-2 mt-12">
              <Button variant="outline" disabled>
                Previous
              </Button>
              <Button variant="default">1</Button>
              <Button variant="outline">2</Button>
              <Button variant="outline">3</Button>
              <Button variant="outline">Next</Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
