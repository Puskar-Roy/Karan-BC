"use client"

import { Menu, User, Bell, Search } from "lucide-react"
import { Button } from "../ui/button"
import { Link } from "react-router-dom"
import { useState } from "react"

interface NavbarProps {
  onSidebarToggle: () => void
  onPatientInfoToggle: () => void
}

export default function Navbar({ onSidebarToggle, onPatientInfoToggle }: NavbarProps) {
  const [searchQuery, setSearchQuery] = useState("")

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b bg-white px-4 lg:px-6">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={onSidebarToggle} className="lg:hidden">
          <Menu className="h-6 w-6" />
          <span className="sr-only">Toggle sidebar</span>
        </Button>

        {/* <Link to="/" className="flex items-center gap-2 text-blue-600 font-semibold">
          <span className="h-6 w-6 bg-blue-600 text-white rounded flex items-center justify-center text-lg">+</span>
          <span>Happycare</span>
        </Link> */}
      </div>

      <div className="hidden md:flex items-center relative">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
        <input
          type="text"
          placeholder="Search type of keywords"
          className="rounded-md border border-gray-200 pl-10 pr-4 py-2 w-64 focus:outline-none focus:ring-2 focus:ring-blue-500"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      <div className="flex items-center gap-2">
        <Button variant="ghost" size="icon" className="relative">
          <Bell className="h-5 w-5" />
          <span className="absolute top-0 right-0 h-2 w-2 rounded-full bg-red-500"></span>
        </Button>
        <Button variant="ghost" size="icon" onClick={onPatientInfoToggle} className="lg:hidden">
          <User className="h-6 w-6" />
          <span className="sr-only">Toggle patient info</span>
        </Button>
      </div>
    </header>
  )
}
