"use client"

import { Link, useLocation } from "react-router-dom"
import {
  X,
  LayoutDashboard,
  Ambulance,
  Calendar,
  ClipboardList,
  Pill,
  FileText,
  MessageSquare,
  Settings,
  LogOut,
} from "lucide-react"
import { Button } from "../ui/button"

interface SidebarProps {
  onClose?: () => void
}

export default function Sidebar({ onClose }: SidebarProps) {
  const location = useLocation()
  const pathname = location.pathname

  const navigation = [
    { name: "Dashboard", href: "/", icon: LayoutDashboard },
    { name: "Schedule Appointment", href: "/schedule", icon: Calendar },
    { name: "Appointment History", href: "/history", icon: ClipboardList },
    { name: "Prescription", href: "/prescription", icon: Pill },
    { name: "Test Result", href: "/test-result", icon: FileText },
    { name: "Talk to Doctor (Live/Chat)", href: "/talk", icon: MessageSquare },
  ]

  const bottomNavigation = [
    { name: "Setting", href: "/settings", icon: Settings },
    { name: "Logout", href: "/login", icon: LogOut },
  ]

  return (
    <div className="h-full w-64 border-r bg-white flex flex-col">
      <div className="p-4 border-b flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 text-blue-600 font-semibold">
          <span className="h-8 w-6 bg-blue-600 text-white rounded flex items-center justify-center text-lg">+</span>
          <span>Happycare</span>
        </Link>
        <Button variant="ghost" size="icon" className="lg:hidden" onClick={onClose}>
          <X className="h-5 w-5" />
          <span className="sr-only">Close sidebar</span>
        </Button>
      </div>
      <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
        {navigation.map((item) => (
          <Link
            key={item.name}
            to={item.href}
            className={`flex items-center gap-3 px-3 py-2 rounded-md text-sm ${
              pathname === item.href ? "bg-blue-600 text-white" : "text-gray-600 hover:bg-gray-100"
            }`}
            onClick={onClose}
          >
            <item.icon className="h-5 w-5" />
            {item.name}
          </Link>
        ))}
      </nav>
      <div className="p-4 space-y-1">
        {bottomNavigation.map((item) => (
          <Link
            key={item.name}
            to={item.href}
            className="flex items-center gap-3 px-3 py-2 rounded-md text-sm text-gray-600 hover:bg-gray-100"
            onClick={onClose}
          >
            <item.icon className="h-5 w-5" />
            {item.name}
          </Link>
        ))}
      </div>
    </div>
  )
}
