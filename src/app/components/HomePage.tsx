import { Link } from "react-router";
import { ArrowRight, Layout, Users, Globe, Shield, Network, GitBranch, Workflow } from "lucide-react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";

export function HomePage() {
  const sections = [
    {
      title: "Section 1: System Overview Diagram",
      path: "/system-overview",
      icon: Layout,
      description: "High-level architecture showing Marketing, Client, Admin, and Vendor portals",
    },
    {
      title: "Section 2: User Role Flows",
      path: "/user-flows",
      icon: GitBranch,
      description: "Flow diagrams for Visitor, Client, Admin, and Vendor journeys",
    },
    {
      title: "Section 3: Marketing Website",
      path: "/marketing",
      icon: Globe,
      description: "Complete marketing site screens with pages and components",
    },
    {
      title: "Section 4: Client Portal",
      path: "/client-portal",
      icon: Users,
      description: "Connected client dashboard, projects, tasks, and billing screens",
    },
    {
      title: "Section 5: Admin Panel",
      path: "/admin-panel",
      icon: Shield,
      description: "Core system management with clients, projects, and workflow automation",
    },
    {
      title: "Section 6: Vendor Panel",
      path: "/vendor-panel",
      icon: Network,
      description: "Vendor task management and execution workflow",
    },
    {
      title: "Section 7: Role-Based System",
      path: "/role-system",
      icon: Users,
      description: "Role hierarchy and permission flows across the system",
    },
    {
      title: "Section 8: End-to-End Flow",
      path: "/end-to-end",
      icon: Workflow,
      description: "Complete customer journey from visitor to ongoing support",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-indigo-100 text-indigo-700 px-4 py-2 rounded-full mb-6">
            <Layout className="size-4" />
            <span className="text-sm">Complete Product System Design</span>
          </div>
          <h1 className="text-5xl mb-4 text-slate-900">
            Nexora OS
          </h1>
          <p className="text-xl text-slate-600 mb-2">Startup Operating System</p>
          <p className="text-slate-500 max-w-2xl mx-auto">
            A comprehensive SaaS platform design featuring multiple interconnected flows, 
            role-based journeys, and complete UI screens across 4 major portals.
          </p>
        </div>

        {/* System Overview Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {[
            { name: "Marketing Website", count: "8 Screens", color: "bg-blue-500" },
            { name: "Client Portal", count: "10 Screens", color: "bg-green-500" },
            { name: "Admin Panel", count: "12 Screens", color: "bg-purple-500" },
            { name: "Vendor Panel", count: "4 Screens", color: "bg-orange-500" },
          ].map((portal) => (
            <Card key={portal.name} className="p-6 border-2 hover:shadow-lg transition-shadow">
              <div className={`${portal.color} w-12 h-12 rounded-lg mb-4 flex items-center justify-center`}>
                <Layout className="size-6 text-white" />
              </div>
              <div className="text-sm text-slate-500">{portal.count}</div>
              <h3 className="text-lg text-slate-900">{portal.name}</h3>
            </Card>
          ))}
        </div>

        {/* Section Navigation */}
        <div className="space-y-4">
          <h2 className="text-2xl text-slate-900 mb-6">Explore System Design Sections</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {sections.map((section) => {
              const Icon = section.icon;
              return (
                <Link key={section.path} to={section.path}>
                  <Card className="p-6 hover:shadow-xl transition-all hover:scale-[1.02] cursor-pointer border-2 hover:border-indigo-300 group">
                    <div className="flex items-start gap-4">
                      <div className="bg-indigo-100 p-3 rounded-lg group-hover:bg-indigo-200 transition-colors">
                        <Icon className="size-6 text-indigo-600" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-lg text-slate-900 mb-2 group-hover:text-indigo-600 transition-colors">
                          {section.title}
                        </h3>
                        <p className="text-sm text-slate-600 mb-3">{section.description}</p>
                        <div className="flex items-center gap-2 text-indigo-600 group-hover:gap-3 transition-all">
                          <span className="text-sm">View Section</span>
                          <ArrowRight className="size-4" />
                        </div>
                      </div>
                    </div>
                  </Card>
                </Link>
              );
            })}
          </div>
        </div>

        {/* Quick Stats */}
        <div className="mt-12 bg-white rounded-2xl p-8 border-2">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-8 text-center">
            <div>
              <div className="text-3xl text-indigo-600 mb-2">34+</div>
              <div className="text-sm text-slate-600">UI Screens</div>
            </div>
            <div>
              <div className="text-3xl text-indigo-600 mb-2">8</div>
              <div className="text-sm text-slate-600">Flow Diagrams</div>
            </div>
            <div>
              <div className="text-3xl text-indigo-600 mb-2">4</div>
              <div className="text-sm text-slate-600">User Roles</div>
            </div>
            <div>
              <div className="text-3xl text-indigo-600 mb-2">4</div>
              <div className="text-sm text-slate-600">Portals</div>
            </div>
            <div>
              <div className="text-3xl text-indigo-600 mb-2">1</div>
              <div className="text-sm text-slate-600">Unified System</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
