"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"
import { Slider } from "@/components/ui/slider"
import { MapPin, Bed, Bath, Square, Heart, Filter, Grid, List } from "lucide-react"
import Image from "next/image"
import { usePropertyStore } from "@/lib/store"

export default function PropertiesPage() {
  const { properties, favorites, toggleFavorite } = usePropertyStore()
  const [filteredProperties, setFilteredProperties] = useState(properties)
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")
  const [priceRange, setPriceRange] = useState([0, 3000000])
  const [selectedType, setSelectedType] = useState("all")
  const [selectedStatus, setSelectedStatus] = useState("all")
  const [searchLocation, setSearchLocation] = useState("")

  const formatPrice = (price: number, isRental = false) => {
    if (isRental) {
      return `$${price.toLocaleString()}/month`
    }
    return `$${price.toLocaleString()}`
  }

  const handleToggleFavorite = (propertyId: number) => {
    toggleFavorite(propertyId)
  }

  const handleFilter = () => {
    let filtered = properties

    // Filter by price range
    filtered = filtered.filter((property) => property.price >= priceRange[0] && property.price <= priceRange[1])

    // Filter by type
    if (selectedType !== "all") {
      filtered = filtered.filter((property) => property.type === selectedType)
    }

    // Filter by status
    if (selectedStatus !== "all") {
      filtered = filtered.filter((property) => property.status.toLowerCase().includes(selectedStatus))
    }

    // Filter by location
    if (searchLocation) {
      filtered = filtered.filter((property) => property.location.toLowerCase().includes(searchLocation.toLowerCase()))
    }

    setFilteredProperties(filtered)
  }

  useEffect(() => {
    setFilteredProperties(properties)
  }, [properties])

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
              <Link href="/properties" className="text-sky-500 font-medium">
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
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters Sidebar */}
          <div className="lg:w-1/4">
            <Card className="p-6">
              <h3 className="text-lg font-semibold mb-4 flex items-center">
                <Filter className="h-5 w-5 mr-2" />
                Filters
              </h3>

              {/* Location Search */}
              <div className="mb-6">
                <label className="block text-sm font-medium mb-2">Location</label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <Input
                    placeholder="Enter location"
                    className="pl-10"
                    value={searchLocation}
                    onChange={(e) => setSearchLocation(e.target.value)}
                  />
                </div>
              </div>

              {/* Property Type */}
              <div className="mb-6">
                <label className="block text-sm font-medium mb-2">Property Type</label>
                <Select value={selectedType} onValueChange={setSelectedType}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Types</SelectItem>
                    <SelectItem value="residential">Residential</SelectItem>
                    <SelectItem value="commercial">Commercial</SelectItem>
                    <SelectItem value="rental">Rental</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Status */}
              <div className="mb-6">
                <label className="block text-sm font-medium mb-2">Status</label>
                <Select value={selectedStatus} onValueChange={setSelectedStatus}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="sale">For Sale</SelectItem>
                    <SelectItem value="rent">For Rent</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Price Range */}
              <div className="mb-6">
                <label className="block text-sm font-medium mb-2">
                  Price Range: ${priceRange[0].toLocaleString()} - ${priceRange[1].toLocaleString()}
                </label>
                <Slider
                  value={priceRange}
                  onValueChange={setPriceRange}
                  max={3000000}
                  min={0}
                  step={50000}
                  className="mt-2"
                />
              </div>

              {/* Amenities */}
              <div className="mb-6">
                <label className="block text-sm font-medium mb-2">Amenities</label>
                <div className="space-y-2">
                  {["Pool", "Gym", "Parking", "Garden", "Balcony"].map((amenity) => (
                    <div key={amenity} className="flex items-center space-x-2">
                      <Checkbox id={amenity} />
                      <label htmlFor={amenity} className="text-sm">
                        {amenity}
                      </label>
                    </div>
                  ))}
                </div>
              </div>

              <Button onClick={handleFilter} className="w-full">
                Apply Filters
              </Button>
            </Card>
          </div>

          {/* Properties List */}
          <div className="lg:w-3/4">
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
              <div>
                <h1 className="text-2xl font-bold">Properties</h1>
                <p className="text-gray-600">{filteredProperties.length} properties found</p>
              </div>
              <div className="flex items-center space-x-2">
                <Button
                  variant={viewMode === "grid" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setViewMode("grid")}
                >
                  <Grid className="h-4 w-4" />
                </Button>
                <Button
                  variant={viewMode === "list" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setViewMode("list")}
                >
                  <List className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Properties Grid/List */}
            <div className={viewMode === "grid" ? "grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6" : "space-y-4"}>
              {filteredProperties.map((property) => (
                <Card
                  key={property.id}
                  className={`overflow-hidden hover:shadow-lg transition-shadow ${viewMode === "list" ? "flex" : ""}`}
                >
                  <div className={`relative ${viewMode === "list" ? "w-1/3" : ""}`}>
                    <Image
                      src={property.image || "/placeholder.svg"}
                      alt={property.title}
                      width={400}
                      height={300}
                      className={`object-cover ${viewMode === "list" ? "w-full h-full" : "w-full h-48"}`}
                    />
                    <Badge className="absolute top-4 left-4 bg-sky-500">{property.status}</Badge>
                    <Button
                      size="icon"
                      variant="outline"
                      className={`absolute top-4 right-4 bg-white/90 hover:bg-white ${
                        favorites.includes(property.id) ? "text-red-500 border-red-500" : ""
                      }`}
                      onClick={() => handleToggleFavorite(property.id)}
                    >
                      <Heart className={`h-4 w-4 ${favorites.includes(property.id) ? "fill-current" : ""}`} />
                    </Button>
                  </div>
                  <div className={viewMode === "list" ? "flex-1" : ""}>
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
                      <div className="text-2xl font-bold text-sky-500">
                        {formatPrice(property.price, property.status === "For Rent")}
                      </div>
                      <div className="flex flex-wrap gap-1 mt-2">
                        {property.amenities.slice(0, 3).map((amenity) => (
                          <Badge key={amenity} variant="secondary" className="text-xs">
                            {amenity}
                          </Badge>
                        ))}
                      </div>
                    </CardContent>
                    <CardFooter>
                      <Link href={`/properties/${property.id}`} className="w-full">
                        <Button className="w-full">View Details</Button>
                      </Link>
                    </CardFooter>
                  </div>
                </Card>
              ))}
            </div>

            {filteredProperties.length === 0 && (
              <div className="text-center py-12">
                <p className="text-gray-500 text-lg">No properties found matching your criteria.</p>
                <Button
                  onClick={() => {
                    setFilteredProperties(properties)
                    setPriceRange([0, 3000000])
                    setSelectedType("all")
                    setSelectedStatus("all")
                    setSearchLocation("")
                  }}
                  className="mt-4"
                >
                  Clear Filters
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
