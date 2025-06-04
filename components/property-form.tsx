"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { usePropertyStore, type Property } from "@/lib/store"

interface PropertyFormProps {
  property?: Property
  onSuccess: () => void
}

export default function PropertyForm({ property, onSuccess }: PropertyFormProps) {
  const { addProperty, updateProperty } = usePropertyStore()
  const [formData, setFormData] = useState({
    title: property?.title || "",
    price: property?.price || 0,
    location: property?.location || "",
    address: property?.address || "",
    beds: property?.beds || 1,
    baths: property?.baths || 1,
    sqft: property?.sqft || 500,
    yearBuilt: property?.yearBuilt || new Date().getFullYear(),
    propertyType: property?.propertyType || "",
    status: property?.status || ("available" as Property["status"]),
    description: property?.description || "",
    features: property?.features?.join(", ") || "",
    amenities: property?.amenities?.join(", ") || "",
    agentName: property?.agent?.name || "",
    agentPhone: property?.agent?.phone || "",
    agentEmail: property?.agent?.email || "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    const propertyData = {
      title: formData.title,
      price: formData.price,
      location: formData.location,
      address: formData.address,
      beds: formData.beds,
      baths: formData.baths,
      sqft: formData.sqft,
      yearBuilt: formData.yearBuilt,
      propertyType: formData.propertyType,
      status: formData.status,
      description: formData.description,
      features: formData.features
        .split(",")
        .map((f) => f.trim())
        .filter((f) => f),
      amenities: formData.amenities
        .split(",")
        .map((a) => a.trim())
        .filter((a) => a),
      images: property?.images || ["/placeholder.svg?height=600&width=800"],
      agent: {
        name: formData.agentName,
        phone: formData.agentPhone,
        email: formData.agentEmail,
        image: property?.agent?.image || "/placeholder.svg?height=100&width=100",
      },
    }

    if (property) {
      updateProperty(property.id, propertyData)
    } else {
      addProperty(propertyData)
    }

    onSuccess()
  }

  const handleInputChange = (field: string, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="title">Property Title *</Label>
          <Input
            id="title"
            value={formData.title}
            onChange={(e) => handleInputChange("title", e.target.value)}
            required
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="price">Price *</Label>
          <Input
            id="price"
            type="number"
            value={formData.price}
            onChange={(e) => handleInputChange("price", Number(e.target.value))}
            required
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="location">Location *</Label>
          <Input
            id="location"
            value={formData.location}
            onChange={(e) => handleInputChange("location", e.target.value)}
            required
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="address">Full Address *</Label>
          <Input
            id="address"
            value={formData.address}
            onChange={(e) => handleInputChange("address", e.target.value)}
            required
          />
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="space-y-2">
          <Label htmlFor="beds">Bedrooms</Label>
          <Input
            id="beds"
            type="number"
            min="0"
            value={formData.beds}
            onChange={(e) => handleInputChange("beds", Number(e.target.value))}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="baths">Bathrooms</Label>
          <Input
            id="baths"
            type="number"
            min="1"
            step="0.5"
            value={formData.baths}
            onChange={(e) => handleInputChange("baths", Number(e.target.value))}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="sqft">Square Feet</Label>
          <Input
            id="sqft"
            type="number"
            value={formData.sqft}
            onChange={(e) => handleInputChange("sqft", Number(e.target.value))}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="yearBuilt">Year Built</Label>
          <Input
            id="yearBuilt"
            type="number"
            value={formData.yearBuilt}
            onChange={(e) => handleInputChange("yearBuilt", Number(e.target.value))}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="propertyType">Property Type *</Label>
          <Select value={formData.propertyType} onValueChange={(value) => handleInputChange("propertyType", value)}>
            <SelectTrigger>
              <SelectValue placeholder="Select property type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Single Family">Single Family</SelectItem>
              <SelectItem value="Condominium">Condominium</SelectItem>
              <SelectItem value="Townhouse">Townhouse</SelectItem>
              <SelectItem value="Apartment">Apartment</SelectItem>
              <SelectItem value="Commercial">Commercial</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <Label htmlFor="status">Status</Label>
          <Select
            value={formData.status}
            onValueChange={(value: Property["status"]) => handleInputChange("status", value)}
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="available">Available</SelectItem>
              <SelectItem value="pending">Pending</SelectItem>
              <SelectItem value="sold">Sold</SelectItem>
              <SelectItem value="rented">Rented</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="description">Description *</Label>
        <Textarea
          id="description"
          rows={4}
          value={formData.description}
          onChange={(e) => handleInputChange("description", e.target.value)}
          required
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="features">Features (comma-separated)</Label>
          <Textarea
            id="features"
            rows={3}
            placeholder="e.g., Hardwood floors, Modern kitchen, Walk-in closet"
            value={formData.features}
            onChange={(e) => handleInputChange("features", e.target.value)}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="amenities">Amenities (comma-separated)</Label>
          <Textarea
            id="amenities"
            rows={3}
            placeholder="e.g., Pool, Gym, Parking"
            value={formData.amenities}
            onChange={(e) => handleInputChange("amenities", e.target.value)}
          />
        </div>
      </div>

      <div className="border-t pt-6">
        <h3 className="text-lg font-semibold mb-4">Agent Information</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="space-y-2">
            <Label htmlFor="agentName">Agent Name *</Label>
            <Input
              id="agentName"
              value={formData.agentName}
              onChange={(e) => handleInputChange("agentName", e.target.value)}
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="agentPhone">Agent Phone *</Label>
            <Input
              id="agentPhone"
              type="tel"
              value={formData.agentPhone}
              onChange={(e) => handleInputChange("agentPhone", e.target.value)}
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="agentEmail">Agent Email *</Label>
            <Input
              id="agentEmail"
              type="email"
              value={formData.agentEmail}
              onChange={(e) => handleInputChange("agentEmail", e.target.value)}
              required
            />
          </div>
        </div>
      </div>

      <div className="flex justify-end space-x-4">
        <Button type="button" variant="outline" onClick={onSuccess}>
          Cancel
        </Button>
        <Button type="submit" className="bg-sky-500 hover:bg-sky-600">
          {property ? "Update Property" : "Add Property"}
        </Button>
      </div>
    </form>
  )
}
