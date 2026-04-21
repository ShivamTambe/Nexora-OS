import { SectionLayout } from "../shared/SectionLayout";
import { Card } from "../ui/card";
import { Badge } from "../ui/badge";
import { 
  Shield, Users, Network, User, ArrowRight, ArrowDown,
  CheckCircle, Settings, Eye, Edit, Trash2, UserPlus
} from "lucide-react";

export function RoleBasedSystem() {
  return (
    <SectionLayout 
      title="Section 7: Role-Based System Diagram"
      subtitle="User roles, permissions, and hierarchical relationships"
    >
      <div className="space-y-12">
        {/* Role Hierarchy */}
        <div className="bg-white rounded-xl p-8 border-2">
          <h2 className="text-2xl text-slate-900 mb-8 text-center">Role Hierarchy & Permissions</h2>
          
          <div className="flex flex-col items-center gap-6">
            {/* Super Admin */}
            <Card className="p-8 border-2 border-red-300 bg-red-50 w-full max-w-2xl">
              <div className="flex items-center gap-4 mb-4">
                <div className="bg-red-600 w-16 h-16 rounded-xl flex items-center justify-center">
                  <Shield className="size-8 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl mb-1">Super Admin</h3>
                  <p className="text-sm text-slate-600">Full system access and control</p>
                </div>
                <Badge variant="destructive">Highest Access</Badge>
              </div>
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div className="flex items-center gap-2">
                  <CheckCircle className="size-4 text-green-600" />
                  Manage all users & roles
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="size-4 text-green-600" />
                  System configuration
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="size-4 text-green-600" />
                  Access all data
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="size-4 text-green-600" />
                  Billing & subscriptions
                </div>
              </div>
            </Card>

            <ArrowDown className="size-8 text-slate-400" />

            {/* Service Admins */}
            <div className="grid grid-cols-3 gap-6 w-full max-w-6xl">
              {[
                { title: "Launch Admin", color: "indigo", service: "Launch Package" },
                { title: "Run Admin", color: "green", service: "Operations" },
                { title: "Build Admin", color: "purple", service: "Growth Services" },
              ].map((admin) => (
                <Card key={admin.title} className={`p-6 border-2 border-${admin.color}-300 bg-${admin.color}-50`} 
                  style={{ 
                    backgroundColor: admin.color === 'indigo' ? '#eef2ff' : admin.color === 'green' ? '#f0fdf4' : '#faf5ff',
                    borderColor: admin.color === 'indigo' ? '#c7d2fe' : admin.color === 'green' ? '#bbf7d0' : '#e9d5ff'
                  }}>
                  <div className={`bg-${admin.color}-600 w-12 h-12 rounded-lg mb-4 flex items-center justify-center`}
                    style={{ backgroundColor: admin.color === 'indigo' ? '#4f46e5' : admin.color === 'green' ? '#16a34a' : '#9333ea' }}>
                    <Settings className="size-6 text-white" />
                  </div>
                  <h3 className="text-lg mb-2">{admin.title}</h3>
                  <p className="text-xs text-slate-600 mb-4">{admin.service}</p>
                  <div className="space-y-2 text-xs">
                    <div className="flex items-center gap-2">
                      <CheckCircle className="size-3 text-green-600" />
                      Manage service projects
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="size-3 text-green-600" />
                      Assign tasks to vendors
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="size-3 text-green-600" />
                      Client communication
                    </div>
                  </div>
                </Card>
              ))}
            </div>

            <ArrowDown className="size-8 text-slate-400" />

            {/* Vendors */}
            <div className="grid grid-cols-4 gap-4 w-full max-w-6xl">
              {[
                { title: "Legal Team", type: "Corporate Attorney" },
                { title: "Tax Advisors", type: "CPA / Tax Specialist" },
                { title: "Tech Dev", type: "Web Developer" },
                { title: "Marketing", type: "Growth Specialist" },
              ].map((vendor) => (
                <Card key={vendor.title} className="p-4 border-2 border-orange-300 bg-orange-50">
                  <div className="bg-orange-600 w-10 h-10 rounded-lg mb-3 flex items-center justify-center">
                    <Network className="size-5 text-white" />
                  </div>
                  <h3 className="text-sm mb-1">{vendor.title}</h3>
                  <p className="text-xs text-slate-600 mb-3">{vendor.type}</p>
                  <div className="space-y-1 text-xs">
                    <div className="flex items-center gap-1">
                      <CheckCircle className="size-3 text-green-600" />
                      View assigned tasks
                    </div>
                    <div className="flex items-center gap-1">
                      <CheckCircle className="size-3 text-green-600" />
                      Upload deliverables
                    </div>
                  </div>
                </Card>
              ))}
            </div>

            <ArrowDown className="size-8 text-slate-400" />

            {/* Clients */}
            <Card className="p-8 border-2 border-blue-300 bg-blue-50 w-full max-w-2xl">
              <div className="flex items-center gap-4 mb-4">
                <div className="bg-blue-600 w-16 h-16 rounded-xl flex items-center justify-center">
                  <Users className="size-8 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl mb-1">Client</h3>
                  <p className="text-sm text-slate-600">End users / Customers</p>
                </div>
                <Badge>Standard Access</Badge>
              </div>
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div className="flex items-center gap-2">
                  <CheckCircle className="size-4 text-green-600" />
                  View own projects
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="size-4 text-green-600" />
                  Track task progress
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="size-4 text-green-600" />
                  Download documents
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="size-4 text-green-600" />
                  Manage billing
                </div>
              </div>
            </Card>
          </div>
        </div>

        {/* Permission Matrix */}
        <div className="bg-white rounded-xl p-8 border-2">
          <h2 className="text-2xl text-slate-900 mb-6">Permission Matrix</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="border-b-2">
                  <th className="text-left p-4 bg-slate-50">Feature / Action</th>
                  <th className="text-center p-4 bg-red-50">Super Admin</th>
                  <th className="text-center p-4 bg-indigo-50">Service Admin</th>
                  <th className="text-center p-4 bg-orange-50">Vendor</th>
                  <th className="text-center p-4 bg-blue-50">Client</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { feature: "View All Clients", super: true, service: false, vendor: false, client: false },
                  { feature: "Create Projects", super: true, service: true, vendor: false, client: false },
                  { feature: "Assign Tasks to Vendors", super: true, service: true, vendor: false, client: false },
                  { feature: "View Assigned Tasks", super: true, service: true, vendor: true, client: false },
                  { feature: "Upload Deliverables", super: true, service: true, vendor: true, client: false },
                  { feature: "View Own Projects", super: true, service: true, vendor: false, client: true },
                  { feature: "Manage Billing", super: true, service: false, vendor: false, client: true },
                  { feature: "System Configuration", super: true, service: false, vendor: false, client: false },
                  { feature: "Analytics & Reports", super: true, service: true, vendor: false, client: false },
                  { feature: "User Management", super: true, service: false, vendor: false, client: false },
                ].map((row, i) => (
                  <tr key={i} className="border-b hover:bg-slate-50">
                    <td className="p-4">{row.feature}</td>
                    <td className="p-4 text-center">
                      {row.super ? <CheckCircle className="size-5 text-green-600 mx-auto" /> : <span className="text-slate-300">—</span>}
                    </td>
                    <td className="p-4 text-center">
                      {row.service ? <CheckCircle className="size-5 text-green-600 mx-auto" /> : <span className="text-slate-300">—</span>}
                    </td>
                    <td className="p-4 text-center">
                      {row.vendor ? <CheckCircle className="size-5 text-green-600 mx-auto" /> : <span className="text-slate-300">—</span>}
                    </td>
                    <td className="p-4 text-center">
                      {row.client ? <CheckCircle className="size-5 text-green-600 mx-auto" /> : <span className="text-slate-300">—</span>}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Data Flow Between Roles */}
        <div className="bg-white rounded-xl p-8 border-2">
          <h2 className="text-2xl text-slate-900 mb-8 text-center">Data Flow Between Roles</h2>
          
          <div className="grid grid-cols-4 gap-6 mb-8">
            <Card className="p-6 border-2 bg-blue-50">
              <User className="size-8 text-blue-600 mb-3" />
              <h3 className="text-lg mb-2">Client</h3>
              <p className="text-xs text-slate-600">Submits requests & views progress</p>
            </Card>

            <Card className="p-6 border-2 bg-indigo-50">
              <Settings className="size-8 text-indigo-600 mb-3" />
              <h3 className="text-lg mb-2">Service Admin</h3>
              <p className="text-xs text-slate-600">Creates projects & assigns work</p>
            </Card>

            <Card className="p-6 border-2 bg-orange-50">
              <Network className="size-8 text-orange-600 mb-3" />
              <h3 className="text-lg mb-2">Vendor</h3>
              <p className="text-xs text-slate-600">Executes tasks & delivers work</p>
            </Card>

            <Card className="p-6 border-2 bg-red-50">
              <Shield className="size-8 text-red-600 mb-3" />
              <h3 className="text-lg mb-2">Super Admin</h3>
              <p className="text-xs text-slate-600">Oversees entire system</p>
            </Card>
          </div>

          {/* Flow Arrows */}
          <div className="space-y-6">
            {/* Client to Service Admin */}
            <div className="flex items-center gap-4">
              <div className="flex-1 bg-blue-100 p-4 rounded-lg text-center text-sm">
                Client requests service
              </div>
              <ArrowRight className="size-6 text-indigo-500 flex-shrink-0" />
              <div className="flex-1 bg-indigo-100 p-4 rounded-lg text-center text-sm">
                Service Admin creates project
              </div>
            </div>

            {/* Service Admin to Vendor */}
            <div className="flex items-center gap-4">
              <div className="flex-1 bg-indigo-100 p-4 rounded-lg text-center text-sm">
                Service Admin assigns tasks
              </div>
              <ArrowRight className="size-6 text-orange-500 flex-shrink-0" />
              <div className="flex-1 bg-orange-100 p-4 rounded-lg text-center text-sm">
                Vendor receives & executes
              </div>
            </div>

            {/* Vendor to Service Admin */}
            <div className="flex items-center gap-4">
              <div className="flex-1 bg-orange-100 p-4 rounded-lg text-center text-sm">
                Vendor uploads deliverables
              </div>
              <ArrowRight className="size-6 text-indigo-500 flex-shrink-0" />
              <div className="flex-1 bg-indigo-100 p-4 rounded-lg text-center text-sm">
                Service Admin reviews work
              </div>
            </div>

            {/* Service Admin to Client */}
            <div className="flex items-center gap-4">
              <div className="flex-1 bg-indigo-100 p-4 rounded-lg text-center text-sm">
                Service Admin marks complete
              </div>
              <ArrowRight className="size-6 text-blue-500 flex-shrink-0" />
              <div className="flex-1 bg-blue-100 p-4 rounded-lg text-center text-sm">
                Client receives notification
              </div>
            </div>

            {/* Super Admin Oversight */}
            <div className="border-2 border-red-300 rounded-lg p-4 bg-red-50 text-center">
              <Shield className="size-6 text-red-600 mx-auto mb-2" />
              <div className="text-sm">
                <strong>Super Admin</strong> monitors all activities and can intervene at any stage
              </div>
            </div>
          </div>
        </div>

        {/* Access Control Examples */}
        <div className="bg-white rounded-xl p-8 border-2">
          <h2 className="text-2xl text-slate-900 mb-6">Access Control Examples</h2>
          
          <div className="grid grid-cols-2 gap-6">
            {/* What Clients Can Do */}
            <Card className="p-6 border-2">
              <div className="flex items-center gap-3 mb-4">
                <div className="bg-blue-600 w-10 h-10 rounded-lg flex items-center justify-center">
                  <Users className="size-5 text-white" />
                </div>
                <h3 className="text-lg">Client Permissions</h3>
              </div>
              <div className="space-y-3">
                <div className="flex items-start gap-3 p-3 bg-green-50 rounded-lg">
                  <Eye className="size-4 text-green-600 mt-0.5" />
                  <div className="text-sm">
                    <div className="font-medium">Can View</div>
                    <div className="text-slate-600">Own projects, tasks, documents, invoices</div>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-3 bg-green-50 rounded-lg">
                  <Edit className="size-4 text-green-600 mt-0.5" />
                  <div className="text-sm">
                    <div className="font-medium">Can Edit</div>
                    <div className="text-slate-600">Profile settings, payment methods</div>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-3 bg-red-50 rounded-lg">
                  <Trash2 className="size-4 text-red-600 mt-0.5" />
                  <div className="text-sm">
                    <div className="font-medium">Cannot Delete</div>
                    <div className="text-slate-600">Projects, tasks, or system data</div>
                  </div>
                </div>
              </div>
            </Card>

            {/* What Vendors Can Do */}
            <Card className="p-6 border-2">
              <div className="flex items-center gap-3 mb-4">
                <div className="bg-orange-600 w-10 h-10 rounded-lg flex items-center justify-center">
                  <Network className="size-5 text-white" />
                </div>
                <h3 className="text-lg">Vendor Permissions</h3>
              </div>
              <div className="space-y-3">
                <div className="flex items-start gap-3 p-3 bg-green-50 rounded-lg">
                  <Eye className="size-4 text-green-600 mt-0.5" />
                  <div className="text-sm">
                    <div className="font-medium">Can View</div>
                    <div className="text-slate-600">Only assigned tasks and related client info</div>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-3 bg-green-50 rounded-lg">
                  <Edit className="size-4 text-green-600 mt-0.5" />
                  <div className="text-sm">
                    <div className="font-medium">Can Edit</div>
                    <div className="text-slate-600">Task status, upload files, add comments</div>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-3 bg-red-50 rounded-lg">
                  <UserPlus className="size-4 text-red-600 mt-0.5" />
                  <div className="text-sm">
                    <div className="font-medium">Cannot Create</div>
                    <div className="text-slate-600">New projects or assign tasks to others</div>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </SectionLayout>
  );
}
