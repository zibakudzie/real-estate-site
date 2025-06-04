"use client"

import { create } from "zustand"
import { persist } from "zustand/middleware"

export interface Property {
  id: number
  title: string
  price: number
  location: string
  address: string
  beds: number
  baths: number
  sqft: number
  yearBuilt: number
  propertyType: string
  status: "available" | "pending" | "sold" | "rented"
  description: string
  features: string[]
  amenities: string[]
  images: string[]
  agent: {
    name: string
    phone: string
    email: string
    image: string
  }
  createdAt: string
  updatedAt: string
}

export interface Comment {
  id: number
  propertyId: number
  author: string
  content: string
  rating: number
  createdAt: string
}

interface PropertyStore {
  properties: Property[]
  favorites: number[]
  comments: Comment[]
  addProperty: (property: Omit<Property, "id" | "createdAt" | "updatedAt">) => void
  updateProperty: (id: number, property: Partial<Property>) => void
  deleteProperty: (id: number) => void
  toggleFavorite: (propertyId: number) => void
  addComment: (comment: Omit<Comment, "id" | "createdAt">) => void
  getPropertyComments: (propertyId: number) => Comment[]
}

export const usePropertyStore = create<PropertyStore>()(
  persist(
    (set, get) => ({
      properties: [
        {
          id: 1,
          title: "Modern Downtown Condo",
          price: 750000,
          location: "Downtown, Seattle",
          address: "123 Pine Street, Seattle, WA 98101",
          beds: 2,
          baths: 2,
          sqft: 1200,
          yearBuilt: 2020,
          propertyType: "Condominium",
          status: "available",
          description:
            "This stunning modern condo offers the perfect blend of luxury and convenience in the heart of downtown Seattle.",
          features: ["Floor-to-ceiling windows", "Hardwood floors", "Stainless steel appliances"],
          amenities: ["Gym", "Pool", "Parking"],
          images: ["/placeholder.svg?height=600&width=800"],
          agent: {
            name: "Sarah Johnson",
            phone: "(555) 123-4567",
            email: "sarah@realestatepro.com",
            image: "/placeholder.svg?height=100&width=100",
          },
          createdAt: "2024-03-01",
          updatedAt: "2024-03-01",
        },
        {
          id: 2,
          title: "Family Home with Garden",
          price: 950000,
          location: "Bellevue, WA",
          address: "456 Oak Avenue, Bellevue, WA 98004",
          beds: 4,
          baths: 3,
          sqft: 2400,
          yearBuilt: 2018,
          propertyType: "Single Family",
          status: "available",
          description: "Beautiful family home with spacious garden and modern amenities.",
          features: ["Large garden", "Modern kitchen", "Master suite"],
          amenities: ["Garden", "Garage", "Fireplace"],
          images: ["/placeholder.svg?height=600&width=800"],
          agent: {
            name: "Michael Chen",
            phone: "(555) 234-5678",
            email: "michael@realestatepro.com",
            image: "/placeholder.svg?height=100&width=100",
          },
          createdAt: "2024-03-02",
          updatedAt: "2024-03-02",
        },
      ],
      favorites: [],
      comments: [
        {
          id: 1,
          propertyId: 1,
          author: "John Doe",
          content: "Great location and beautiful views! The building amenities are excellent.",
          rating: 5,
          createdAt: "2024-03-10",
        },
        {
          id: 2,
          propertyId: 1,
          author: "Jane Smith",
          content: "Love the modern finishes and the downtown location is perfect for commuting.",
          rating: 4,
          createdAt: "2024-03-12",
        },
      ],
      addProperty: (property) =>
        set((state) => ({
          properties: [
            ...state.properties,
            {
              ...property,
              id: Math.max(...state.properties.map((p) => p.id), 0) + 1,
              createdAt: new Date().toISOString().split("T")[0],
              updatedAt: new Date().toISOString().split("T")[0],
            },
          ],
        })),
      updateProperty: (id, updates) =>
        set((state) => ({
          properties: state.properties.map((property) =>
            property.id === id
              ? { ...property, ...updates, updatedAt: new Date().toISOString().split("T")[0] }
              : property,
          ),
        })),
      deleteProperty: (id) =>
        set((state) => ({
          properties: state.properties.filter((property) => property.id !== id),
          favorites: state.favorites.filter((fav) => fav !== id),
          comments: state.comments.filter((comment) => comment.propertyId !== id),
        })),
      toggleFavorite: (propertyId) =>
        set((state) => ({
          favorites: state.favorites.includes(propertyId)
            ? state.favorites.filter((id) => id !== propertyId)
            : [...state.favorites, propertyId],
        })),
      addComment: (comment) =>
        set((state) => ({
          comments: [
            ...state.comments,
            {
              ...comment,
              id: Math.max(...state.comments.map((c) => c.id), 0) + 1,
              createdAt: new Date().toISOString().split("T")[0],
            },
          ],
        })),
      getPropertyComments: (propertyId) => {
        return get().comments.filter((comment) => comment.propertyId === propertyId)
      },
    }),
    {
      name: "property-store",
    },
  ),
)
