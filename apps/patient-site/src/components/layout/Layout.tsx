"use client"

import { Outlet, useLocation } from "react-router-dom"
import { useState, useEffect } from "react"
import Sidebar from "../sidebar/Sidebar"
import Navbar from "../navbar/Navbar"
import PatientInfo from "../patient-info/PatientInfo"
import { useMediaQuery } from "../hooks/use-media-query"

export default function Layout() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [patientInfoOpen, setPatientInfoOpen] = useState(false)
  const isDesktop = useMediaQuery("(min-width: 1024px)")
  const location = useLocation()

  // Reset mobile states when switching to desktop or changing routes
  useEffect(() => {
    if (isDesktop) {
      setSidebarOpen(false)
      setPatientInfoOpen(false)
    }
  }, [isDesktop, location.pathname])

  return (
    <div className="flex h-screen overflow-hidden bg-gray-50">
      {/* Sidebar - always visible on desktop, conditionally on mobile */}
      <div
        className={`${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        } fixed inset-y-0 left-0 z-50 w-64 transform transition-transform duration-300 ease-in-out lg:relative lg:translate-x-0`}
      >
        <Sidebar onClose={() => setSidebarOpen(false)} />
      </div>

      {/* Main content area */}
      <div className="flex flex-1 flex-col overflow-hidden">
        {/* Mobile header - only visible on small screens */}
        <Navbar
          onSidebarToggle={() => setSidebarOpen(!sidebarOpen)}
          onPatientInfoToggle={() => setPatientInfoOpen(!patientInfoOpen)}
        />

        <div className="flex flex-1 overflow-hidden">
          <main className="flex-1 overflow-auto">
            <Outlet />
          </main>

          {/* Patient info sidebar - always visible on desktop, conditionally on mobile */}
          <div
            className={`${
              patientInfoOpen ? "translate-x-0" : "translate-x-full"
            } fixed inset-y-0 right-0 z-50 w-80 transform transition-transform duration-300 ease-in-out lg:relative lg:translate-x-0`}
          >
            <PatientInfo onClose={() => setPatientInfoOpen(false)} />
          </div>
        </div>
      </div>

      {/* Backdrop for mobile - only visible when sidebar or patient info is open */}
      {(sidebarOpen || patientInfoOpen) && !isDesktop && (
        <div
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          onClick={() => {
            setSidebarOpen(false)
            setPatientInfoOpen(false)
          }}
        />
      )}
    </div>
  )
}
