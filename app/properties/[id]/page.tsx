"use client"

import type React from "react"

import { usePropertyStore } from "@/lib/store"
import { useState, useEffect } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { MapPin, Bed, Bath, Square, Heart, Share2, Calendar, Phone, Mail, Star } from "lucide-react"
import Image from "next/image"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export default function PropertyDetailPage({ params }: { params: { id: string } }) {
  const { properties, favorites, toggleFavorite, addComment, getPropertyComments } = usePropertyStore()
  const [property, setProperty] = useState(properties.find((p) => p.id === Number.parseInt(params.id)))
  const [comments, setComments] = useState(getPropertyComments(Number.parseInt(params.id)))
  const [newComment, setNewComment] = useState({ author: "", content: "", rating: 5 })
  const [isFavorited, setIsFavorited] = useState(favorites.includes(Number.parseInt(params.id)))
  const [selectedImage, setSelectedImage] = useState(0)

  useEffect(() => {
    const foundProperty = properties.find((p) => p.id === Number.parseInt(params.id))
    setProperty(foundProperty)
    setComments(getPropertyComments(Number.parseInt(params.id)))
    setIsFavorited(favorites.includes(Number.parseInt(params.id)))
  }, [properties, favorites, params.id])

  const handleToggleFavorite = () => {
    toggleFavorite(Number.parseInt(params.id))
    setIsFavorited(!isFavorited)
  }

  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault()
    if (newComment.author && newComment.content) {
      addComment({
        propertyId: Number.parseInt(params.id),
        author: newComment.author,
        content: newComment.content,
        rating: newComment.rating,
      })
      setComments(getPropertyComments(Number.parseInt(params.id)))
      setNewComment({ author: "", content: "", rating: 5 })
    }
  }

  if (!property) {
    return <div>Property not found</div>
  }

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
              <Link href="/blog" className="text-gray-700 hover:text-sky-500">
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

      <div className="container mx-auto px-4 py-8">
        {/* Breadcrumb */}
        <div className="flex items-center space-x-2 text-sm text-gray-600 mb-6">
          <Link href="/" className="hover:text-sky-500">
            Home
          </Link>
          <span>/</span>
          <Link href="/properties" className="hover:text-sky-500">
            Properties
          </Link>
          <span>/</span>
          <span className="text-gray-900">{property.title}</span>
        </div>

        {/* Property Header */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold mb-2">{property.title}</h1>
            <div className="flex items-center text-gray-600 mb-4">
              <MapPin className="h-5 w-5 mr-2" />
              {property.address}
            </div>
            <div className="flex items-center space-x-4 text-sm">
              <Badge className="bg-sky-500">{property.status}</Badge>
              <span className="text-gray-600">Listed 5 days ago</span>
            </div>
          </div>
          <div className="mt-4 lg:mt-0 lg:text-right">
            <div className="text-3xl font-bold text-sky-500 mb-2">${property.price.toLocaleString()}</div>
            <div className="flex items-center space-x-2">
              <Button
                variant="outline"
                size="sm"
                onClick={handleToggleFavorite}
                className={isFavorited ? "text-red-600 border-red-600" : ""}
              >
                <Heart className={`h-4 w-4 mr-2 ${isFavorited ? "fill-current" : ""}`} />
                Save
              </Button>
              <Button variant="outline" size="sm">
                <Share2 className="h-4 w-4 mr-2" />
                Share
              </Button>
              <Button size="sm">
                <Calendar className="h-4 w-4 mr-2" />
                Schedule Tour
              </Button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Image Gallery */}
            <div className="mb-8">
              <div className="relative mb-4">
                <Image
                  src={property.images[selectedImage] || "/placeholder.svg"}
                  alt={property.title}
                  width={800}
                  height={600}
                  className="w-full h-96 object-cover rounded-lg"
                />
              </div>
              <div className="grid grid-cols-5 gap-2">
                {property.images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`relative rounded-lg overflow-hidden ${
                      selectedImage === index ? "ring-2 ring-sky-500" : ""
                    }`}
                  >
                    <Image
                      src={image || "/placeholder.svg"}
                      alt={`Property image ${index + 1}`}
                      width={200}
                      height={150}
                      className="w-full h-20 object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Property Details Tabs */}
            <Tabs defaultValue="overview" className="mb-8">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="overview">Overview</TabsTrigger>
                <TabsTrigger value="features">Features</TabsTrigger>
                <TabsTrigger value="neighborhood">Neighborhood</TabsTrigger>
                <TabsTrigger value="schools">Schools</TabsTrigger>
              </TabsList>

              <TabsContent value="overview" className="mt-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Property Overview</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                      <div className="text-center p-4 bg-gray-50 rounded-lg">
                        <Bed className="h-8 w-8 mx-auto mb-2 text-sky-500" />
                        <div className="font-semibold">{property.beds}</div>
                        <div className="text-sm text-gray-600">Bedrooms</div>
                      </div>
                      <div className="text-center p-4 bg-gray-50 rounded-lg">
                        <Bath className="h-8 w-8 mx-auto mb-2 text-sky-500" />
                        <div className="font-semibold">{property.baths}</div>
                        <div className="text-sm text-gray-600">Bathrooms</div>
                      </div>
                      <div className="text-center p-4 bg-gray-50 rounded-lg">
                        <Square className="h-8 w-8 mx-auto mb-2 text-sky-500" />
                        <div className="font-semibold">{property.sqft}</div>
                        <div className="text-sm text-gray-600">Sq Ft</div>
                      </div>
                      <div className="text-center p-4 bg-gray-50 rounded-lg">
                        <Calendar className="h-8 w-8 mx-auto mb-2 text-sky-500" />
                        <div className="font-semibold">{property.yearBuilt}</div>
                        <div className="text-sm text-gray-600">Year Built</div>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <div>
                        <h3 className="font-semibold mb-2">Description</h3>
                        <p className="text-gray-700 leading-relaxed">{property.description}</p>
                      </div>

                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <span className="font-medium">Property Type:</span>
                          <span className="ml-2 text-gray-600">{property.propertyType}</span>
                        </div>
                        <div>
                          <span className="font-medium">Lot Size:</span>
                          <span className="ml-2 text-gray-600">{property.lotSize}</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="features" className="mt-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Property Features</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {property.features.map((feature, index) => (
                        <div key={index} className="flex items-center space-x-2">
                          <div className="w-2 h-2 bg-sky-500 rounded-full"></div>
                          <span>{feature}</span>
                        </div>
                      ))}
                    </div>

                    <div className="mt-8">
                      <h3 className="font-semibold mb-4">Building Amenities</h3>
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                        {property.amenities.map((amenity, index) => (
                          <div key={index} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                            <amenity.icon className="h-6 w-6 text-sky-500" />
                            <span className="text-sm">{amenity.name}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="neighborhood" className="mt-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Neighborhood Information</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-3 gap-4 mb-6">
                      <div className="text-center p-4 bg-gray-50 rounded-lg">
                        <div className="text-2xl font-bold text-green-600">{property.neighborhood.walkScore}</div>
                        <div className="text-sm text-gray-600">Walk Score</div>
                      </div>
                      <div className="text-center p-4 bg-gray-50 rounded-lg">
                        <div className="text-2xl font-bold text-sky-500">{property.neighborhood.transitScore}</div>
                        <div className="text-sm text-gray-600">Transit Score</div>
                      </div>
                      <div className="text-center p-4 bg-gray-50 rounded-lg">
                        <div className="text-2xl font-bold text-purple-600">{property.neighborhood.bikeScore}</div>
                        <div className="text-sm text-gray-600">Bike Score</div>
                      </div>
                    </div>

                    <div>
                      <h3 className="font-semibold mb-4">Nearby Attractions</h3>
                      <div className="space-y-2">
                        {property.neighborhood.nearby.map((place, index) => (
                          <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                            <span>{place.name}</span>
                            <span className="text-sm text-gray-600">{place.distance}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="schools" className="mt-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Nearby Schools</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {property.neighborhood.schools.map((school, index) => (
                        <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                          <div>
                            <div className="font-medium">{school.name}</div>
                            <div className="text-sm text-gray-600">{school.distance}</div>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                            <span className="font-medium">{school.rating}/10</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Agent Card */}
            <Card>
              <CardHeader>
                <CardTitle>Contact Agent</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center space-x-4 mb-4">
                  <Image
                    src={property.agent.image || "/placeholder.svg"}
                    alt={property.agent.name}
                    width={60}
                    height={60}
                    className="rounded-full"
                  />
                  <div>
                    <div className="font-semibold">{property.agent.name}</div>
                    <div className="text-sm text-gray-600">{property.agent.title}</div>
                    <div className="flex items-center space-x-1 text-sm">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      <span>{property.agent.rating}</span>
                      <span className="text-gray-600">({property.agent.reviews} reviews)</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <Button className="w-full">
                    <Phone className="h-4 w-4 mr-2" />
                    {property.agent.phone}
                  </Button>
                  <Button variant="outline" className="w-full">
                    <Mail className="h-4 w-4 mr-2" />
                    Email Agent
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Contact Form */}
            <Card>
              <CardHeader>
                <CardTitle>Request Information</CardTitle>
              </CardHeader>
              <CardContent>
                <form className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <Input placeholder="First Name" />
                    <Input placeholder="Last Name" />
                  </div>
                  <Input placeholder="Email" type="email" />
                  <Input placeholder="Phone" type="tel" />
                  <Textarea placeholder="I'm interested in this property. Please send me more information." rows={4} />
                  <Button className="w-full">Send Message</Button>
                </form>
              </CardContent>
            </Card>

            {/* Mortgage Calculator */}
            <Card>
              <CardHeader>
                <CardTitle>Mortgage Calculator</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-1">Home Price</label>
                    <Input value={`$${property.price.toLocaleString()}`} readOnly />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Down Payment</label>
                    <Input placeholder="$150,000" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Interest Rate (%)</label>
                    <Input placeholder="6.5" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Loan Term (years)</label>
                    <Input placeholder="30" />
                  </div>
                  <Button className="w-full">Calculate Payment</Button>
                  <div className="text-center p-4 bg-sky-50 rounded-lg">
                    <div className="text-sm text-gray-600">Estimated Monthly Payment</div>
                    <div className="text-2xl font-bold text-sky-500">$3,247</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Comments Section */}
        <div className="mt-16">
          <Card>
            <CardHeader>
              <CardTitle>Property Reviews & Comments</CardTitle>
              <p className="text-gray-600">Share your thoughts about this property</p>
            </CardHeader>
            <CardContent>
              {/* Add Comment Form */}
              <form onSubmit={handleAddComment} className="mb-8 p-6 bg-gray-50 rounded-lg">
                <h3 className="text-lg font-semibold mb-4">Leave a Review</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                  <div>
                    <Label htmlFor="author">Your Name</Label>
                    <Input
                      id="author"
                      value={newComment.author}
                      onChange={(e) => setNewComment((prev) => ({ ...prev, author: e.target.value }))}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="rating">Rating</Label>
                    <Select
                      value={newComment.rating.toString()}
                      onValueChange={(value) => setNewComment((prev) => ({ ...prev, rating: Number.parseInt(value) }))}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="5">5 Stars - Excellent</SelectItem>
                        <SelectItem value="4">4 Stars - Very Good</SelectItem>
                        <SelectItem value="3">3 Stars - Good</SelectItem>
                        <SelectItem value="2">2 Stars - Fair</SelectItem>
                        <SelectItem value="1">1 Star - Poor</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="mb-4">
                  <Label htmlFor="comment">Your Review</Label>
                  <Textarea
                    id="comment"
                    rows={4}
                    placeholder="Share your experience with this property..."
                    value={newComment.content}
                    onChange={(e) => setNewComment((prev) => ({ ...prev, content: e.target.value }))}
                    required
                  />
                </div>
                <Button type="submit" className="bg-sky-500 hover:bg-sky-600">
                  Submit Review
                </Button>
              </form>

              {/* Comments List */}
              <div className="space-y-6">
                {comments.length === 0 ? (
                  <p className="text-gray-500 text-center py-8">
                    No reviews yet. Be the first to review this property!
                  </p>
                ) : (
                  comments.map((comment) => (
                    <div key={comment.id} className="border-b pb-6">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center space-x-2">
                          <div className="w-10 h-10 bg-sky-100 rounded-full flex items-center justify-center">
                            <span className="text-sky-600 font-semibold">{comment.author.charAt(0).toUpperCase()}</span>
                          </div>
                          <div>
                            <div className="font-semibold">{comment.author}</div>
                            <div className="text-sm text-gray-600">{comment.createdAt}</div>
                          </div>
                        </div>
                        <div className="flex items-center space-x-1">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={`h-4 w-4 ${
                                i < comment.rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"
                              }`}
                            />
                          ))}
                        </div>
                      </div>
                      <p className="text-gray-700 leading-relaxed">{comment.content}</p>
                    </div>
                  ))
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
