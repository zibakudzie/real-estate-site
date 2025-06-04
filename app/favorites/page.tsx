"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { MapPin, Bed, Bath, Square, Heart, Trash2 } from "lucide-react"
import { usePropertyStore } from "@/lib/store"
import Image from "next/image"

export default function FavoritesPage() {
  const { properties, favorites, toggleFavorite } = usePropertyStore()
  const favoriteProperties = properties.filter((property) => favorites.includes(property.id))

  const handleRemoveFavorite = (propertyId: number) => {
    toggleFavorite(propertyId)
  }

  const formatPrice = (price: number, status: string) => {
    if (status === "For Rent") {
      return `$${price.toLocaleString()}/month`
    }
    return `$${price.toLocaleString()}`
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "available":
        return "bg-green-500"
      case "pending":
        return "bg-yellow-500"
      case "sold":
        return "bg-red-500"
      case "rented":
        return "bg-sky-500"
      default:
        return "bg-gray-500"
    }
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
              <Link href="/favorites" className="text-sky-500 font-medium">
                Favorites
              </Link>
              <Link href="/blog" className="text-gray-700 hover:text-sky-500">
                Blog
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
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">My Favorite Properties</h1>
          <p className="text-gray-600">
            {favoriteProperties.length} {favoriteProperties.length === 1 ? "property" : "properties"} saved
          </p>
        </div>

        {favoriteProperties.length === 0 ? (
          <div className="text-center py-16">
            <Heart className="h-16 w-16 text-gray-300 mx-auto mb-4" />
            <h2 className="text-2xl font-semibold text-gray-600 mb-2">No favorites yet</h2>
            <p className="text-gray-500 mb-6">Start browsing properties and save your favorites to see them here.</p>
            <Link href="/properties">
              <Button className="bg-sky-500 hover:bg-sky-600">Browse Properties</Button>
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {favoriteProperties.map((property) => (
              <Card key={property.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                <div className="relative">
                  <Image
                    src={property.images[0] || "/placeholder.svg"}
                    alt={property.title}
                    width={400}
                    height={300}
                    className="w-full h-48 object-cover"
                  />
                  <Badge className={`absolute top-4 left-4 ${getStatusColor(property.status)} text-white`}>
                    {property.status}
                  </Badge>
                  <Button
                    size="icon"
                    variant="outline"
                    className="absolute top-4 right-4 bg-white/90 hover:bg-white text-red-500 border-red-500"
                    onClick={() => handleRemoveFavorite(property.id)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
                <CardHeader>
                  <CardTitle className="text-xl">{property.title}</CardTitle>
                  <div className="flex items-center text-gray-600">
                    <MapPin className="h-4 w-4 mr-1" />
                    {property.location}
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between text-sm text-gray-600 mb-4">
                    {property.beds > 0 && (
                      <div className="flex items-center">
                        <Bed className="h-4 w-4 mr-1" />
                        {property.beds} beds
                      </div>
                    )}
                    <div className="flex items-center">
                      <Bath className="h-4 w-4 mr-1" />
                      {property.baths} baths
                    </div>
                    <div className="flex items-center">
                      <Square className="h-4 w-4 mr-1" />
                      {property.sqft} sqft
                    </div>
                  </div>
                  <div className="text-2xl font-bold text-sky-500">{formatPrice(property.price, property.status)}</div>
                  <div className="flex flex-wrap gap-1 mt-2">
                    {property.amenities.slice(0, 3).map((amenity) => (
                      <Badge key={amenity} variant="secondary" className="text-xs">
                        {amenity}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
                <CardFooter className="flex space-x-2">
                  <Link href={`/properties/${property.id}`} className="flex-1">
                    <Button className="w-full bg-sky-500 hover:bg-sky-600">View Details</Button>
                  </Link>
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => handleRemoveFavorite(property.id)}
                    className="text-red-500 hover:text-red-600"
                  >
                    <Heart className="h-4 w-4 fill-current" />
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
