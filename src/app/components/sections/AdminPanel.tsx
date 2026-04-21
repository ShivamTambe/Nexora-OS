import { SectionLayout } from "../shared/SectionLayout";
import { Card } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Input } from "../ui/input";
import { 
  Shield, Users, FolderKanban, Network, BarChart3, Settings,
  UserPlus, Plus, Search, Filter, MoreVertical, ArrowRight,
  CheckCircle, Clock, AlertCircle, DollarSign, TrendingUp,
  Zap, Mail, Calendar
} from "lucide-react";
import { FlowArrow } from "../shared/FlowArrow";

export function AdminPanel() {
  return (
    <SectionLayout 
      title="Section 5: Admin Panel (Core System)"
      subtitle="Complete administrative interface for managing the entire platform"
    >
      <div className="space-y-12">
        {/* Admin Flow */}
        <div className="bg-white rounded-xl p-6 border-2">
          <h3 className="text-lg mb-4">Admin Workflow Flow</h3>
          <div className="flex items-center gap-3 overflow-x-auto pb-2">
            <Card className="p-3 border-2 min-w-[140px] bg-purple-50 border-purple-300">
              <UserPlus className="size-6 text-purple-600 mb-1" />
              <div className="text-sm">Client Created</div>
            </Card>
            <FlowArrow />
            <Card className="p-3 border-2 min-w-[140px] bg-purple-50 border-purple-300">
              <FolderKanban className="size-6 text-purple-600 mb-1" />
              <div className="text-sm">Project Created</div>
            </Card>
            <FlowArrow />
            <Card className="p-3 border-2 min-w-[140px] bg-purple-50 border-purple-300">
              <CheckCircle className="size-6 text-purple-600 mb-1" />
              <div className="text-sm">Tasks Generated</div>
            </Card>
            <FlowArrow />
            <Card className="p-3 border-2 min-w-[140px] bg-purple-50 border-purple-300">
              <Network className="size-6 text-purple-600 mb-1" />
              <div className="text-sm">Vendor Assigned</div>
            </Card>
          </div>
        </div>

        {/* Admin Dashboard */}
        <div className="bg-white rounded-xl border-2 overflow-hidden">
          <div className="bg-slate-100 px-6 py-3 border-b">
            <h3 className="text-lg">Admin Dashboard</h3>
          </div>
          
          <div className="p-8">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h1 className="text-3xl mb-2">Admin Dashboard</h1>
                <p className="text-slate-600">Platform overview and key metrics</p>
              </div>
              <div className="flex gap-2">
                <Button variant="outline">
                  <Filter className="size-4 mr-2" />
                  Filter
                </Button>
                <Button variant="outline">
                  Export Report
                </Button>
              </div>
            </div>

            {/* Metrics Grid */}
            <div className="grid grid-cols-4 gap-6 mb-8">
              {[
                { label: "Total Clients", value: "127", change: "+12%", icon: Users, color: "bg-blue-500" },
                { label: "Active Projects", value: "45", change: "+8%", icon: FolderKanban, color: "bg-green-500" },
                { label: "Active Vendors", value: "23", change: "+5%", icon: Network, color: "bg-orange-500" },
                { label: "Monthly Revenue", value: "$63,420", change: "+18%", icon: DollarSign, color: "bg-purple-500" },
              ].map((metric) => (
                <Card key={metric.label} className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className={`${metric.color} w-12 h-12 rounded-lg flex items-center justify-center`}>
                      <metric.icon className="size-6 text-white" />
                    </div>
                    <Badge variant="secondary" className="text-green-600 bg-green-50">
                      {metric.change}
                    </Badge>
                  </div>
                  <div className="text-3xl mb-1">{metric.value}</div>
                  <div className="text-sm text-slate-600">{metric.label}</div>
                </Card>
              ))}
            </div>

            {/* Charts Row */}
            <div className="grid grid-cols-2 gap-6 mb-8">
              <Card className="p-6">
                <h3 className="text-lg mb-4">Revenue Trend</h3>
                <div className="h-48 bg-slate-50 rounded-lg flex items-center justify-center">
                  <BarChart3 className="size-16 text-slate-300" />
                </div>
              </Card>
              <Card className="p-6">
                <h3 className="text-lg mb-4">Project Status Distribution</h3>
                <div className="h-48 bg-slate-50 rounded-lg flex items-center justify-center">
                  <BarChart3 className="size-16 text-slate-300" />
                </div>
              </Card>
            </div>

            {/* Recent Activity */}
            <Card className="p-6">
              <h3 className="text-lg mb-4">Recent Activity</h3>
              <div className="space-y-3">
                {[
                  { action: "New client onboarded", client: "TechStart Inc.", time: "5 min ago", type: "success" },
                  { action: "Project completed", client: "BuildCo", time: "1 hour ago", type: "success" },
                  { action: "Invoice overdue", client: "StartupX", time: "2 hours ago", type: "warning" },
                  { action: "Vendor assigned", client: "GrowthCo", time: "3 hours ago", type: "info" },
                ].map((activity, i) => (
                  <div key={i} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className={`w-2 h-2 rounded-full ${
                        activity.type === 'success' ? 'bg-green-500' : 
                        activity.type === 'warning' ? 'bg-orange-500' : 'bg-blue-500'
                      }`} />
                      <div>
                        <div className="text-sm">{activity.action}</div>
                        <div className="text-xs text-slate-500">{activity.client}</div>
                      </div>
                    </div>
                    <div className="text-xs text-slate-500">{activity.time}</div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>

        {/* Clients Management */}
        <div className="bg-white rounded-xl border-2 overflow-hidden">
          <div className="bg-slate-100 px-6 py-3 border-b flex items-center justify-between">
            <h3 className="text-lg">Clients Management</h3>
            <Badge>Connected Flow</Badge>
          </div>
          
          <div className="p-8">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3 flex-1 max-w-md">
                <div className="relative flex-1">
                  <Search className="size-4 absolute left-3 top-3 text-slate-400" />
                  <Input placeholder="Search clients..." className="pl-10" />
                </div>
                <Button variant="outline">
                  <Filter className="size-4" />
                </Button>
              </div>
              <Button>
                <Plus className="size-4 mr-2" />
                Add Client
              </Button>
            </div>

            {/* Clients Table */}
            <div className="border rounded-lg overflow-hidden">
              <table className="w-full text-sm">
                <thead className="bg-slate-50 border-b">
                  <tr>
                    <th className="text-left p-4">Client</th>
                    <th className="text-left p-4">Status</th>
                    <th className="text-left p-4">Projects</th>
                    <th className="text-left p-4">Revenue</th>
                    <th className="text-left p-4">Last Activity</th>
                    <th className="text-left p-4">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { name: "TechStart Inc.", email: "john@techstart.com", status: "Active", projects: 3, revenue: "$2,400", activity: "2 hours ago" },
                    { name: "BuildCo", email: "sarah@buildco.com", status: "Active", projects: 2, revenue: "$1,800", activity: "1 day ago" },
                    { name: "GrowthCo", email: "mike@growthco.com", status: "Active", projects: 5, revenue: "$4,200", activity: "3 hours ago" },
                    { name: "StartupX", email: "lisa@startupx.com", status: "Pending", projects: 1, revenue: "$600", activity: "5 days ago" },
                  ].map((client, i) => (
                    <tr key={i} className="border-b hover:bg-slate-50">
                      <td className="p-4">
                        <div>
                          <div className="font-medium">{client.name}</div>
                          <div className="text-xs text-slate-500">{client.email}</div>
                        </div>
                      </td>
                      <td className="p-4">
                        <Badge variant={client.status === "Active" ? "default" : "secondary"}>
                          {client.status}
                        </Badge>
                      </td>
                      <td className="p-4">{client.projects}</td>
                      <td className="p-4">{client.revenue}</td>
                      <td className="p-4 text-slate-600">{client.activity}</td>
                      <td className="p-4">
                        <Button variant="ghost" size="sm">
                          <MoreVertical className="size-4" />
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Create Project Modal */}
        <div className="bg-white rounded-xl border-2 overflow-hidden">
          <div className="bg-slate-100 px-6 py-3 border-b">
            <h3 className="text-lg">Create Project Flow</h3>
          </div>
          
          <div className="p-8">
            <Card className="max-w-2xl mx-auto p-8 border-2">
              <h2 className="text-2xl mb-6">Create New Project</h2>
              <form className="space-y-6">
                <div>
                  <label className="block text-sm mb-2">Client</label>
                  <select className="w-full px-4 py-2 border rounded-lg">
                    <option>Select client...</option>
                    <option>TechStart Inc.</option>
                    <option>BuildCo</option>
                    <option>GrowthCo</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm mb-2">Project Type</label>
                  <div className="grid grid-cols-3 gap-3">
                    {["Launch", "Run", "Build"].map((type) => (
                      <Card key={type} className="p-4 text-center cursor-pointer hover:border-indigo-500 border-2">
                        <div className="text-sm">{type}</div>
                      </Card>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm mb-2">Project Name</label>
                  <Input placeholder="e.g., Company Launch Package" />
                </div>

                <div>
                  <label className="block text-sm mb-2">Timeline</label>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs text-slate-600 mb-1">Start Date</label>
                      <Input type="date" />
                    </div>
                    <div>
                      <label className="block text-xs text-slate-600 mb-1">End Date</label>
                      <Input type="date" />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-sm mb-2">Budget</label>
                  <Input type="number" placeholder="$0.00" />
                </div>

                <div className="flex gap-3 pt-4">
                  <Button variant="outline" className="flex-1">Cancel</Button>
                  <Button className="flex-1">Create Project</Button>
                </div>
              </form>
            </Card>
          </div>
        </div>

        {/* Task Assignment */}
        <div className="bg-white rounded-xl border-2 overflow-hidden">
          <div className="bg-slate-100 px-6 py-3 border-b">
            <h3 className="text-lg">Task Assignment & Vendor Delegation</h3>
          </div>
          
          <div className="p-8">
            <div className="grid grid-cols-2 gap-8">
              {/* Tasks List */}
              <div>
                <h3 className="text-lg mb-4">Project Tasks</h3>
                <div className="space-y-3">
                  {[
                    { task: "Incorporation filing", vendor: "Not Assigned", status: "pending" },
                    { task: "Operating Agreement", vendor: "Legal Team", status: "assigned" },
                    { task: "EIN Registration", vendor: "Tax Advisors", status: "assigned" },
                    { task: "Bank Account Setup", vendor: "Not Assigned", status: "pending" },
                  ].map((item, i) => (
                    <Card key={i} className="p-4">
                      <div className="flex items-center justify-between mb-3">
                        <div className="text-sm">{item.task}</div>
                        <Badge variant={item.status === "assigned" ? "default" : "secondary"}>
                          {item.status}
                        </Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="text-xs text-slate-600">{item.vendor}</div>
                        <Button variant="outline" size="sm">
                          {item.status === "assigned" ? "Reassign" : "Assign Vendor"}
                        </Button>
                      </div>
                    </Card>
                  ))}
                </div>
              </div>

              {/* Available Vendors */}
              <div>
                <h3 className="text-lg mb-4">Available Vendors</h3>
                <div className="space-y-3">
                  {[
                    { name: "Legal Team", specialty: "Corporate Law", availability: "Available", tasks: 3 },
                    { name: "Tax Advisors", specialty: "Tax & Compliance", availability: "Available", tasks: 2 },
                    { name: "Finance Partners", specialty: "Accounting", availability: "Busy", tasks: 8 },
                    { name: "Tech Developers", specialty: "Web Development", availability: "Available", tasks: 1 },
                  ].map((vendor, i) => (
                    <Card key={i} className="p-4 hover:shadow-md transition-shadow cursor-pointer">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <div className="font-medium text-sm">{vendor.name}</div>
                          <div className="text-xs text-slate-600">{vendor.specialty}</div>
                        </div>
                        <Badge variant={vendor.availability === "Available" ? "default" : "secondary"}>
                          {vendor.availability}
                        </Badge>
                      </div>
                      <div className="text-xs text-slate-600">Current tasks: {vendor.tasks}</div>
                    </Card>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Workflow Automation */}
        <div className="bg-white rounded-xl border-2 overflow-hidden">
          <div className="bg-slate-100 px-6 py-3 border-b">
            <h3 className="text-lg">Workflow Automation (Visual Flow Builder)</h3>
          </div>
          
          <div className="p-8">
            <div className="bg-slate-50 rounded-lg p-8 min-h-96">
              <div className="flex items-start gap-6">
                {/* Trigger */}
                <Card className="p-6 border-2 border-indigo-300 bg-indigo-50 w-64">
                  <div className="bg-indigo-600 w-12 h-12 rounded-lg mb-4 flex items-center justify-center">
                    <Zap className="size-6 text-white" />
                  </div>
                  <h3 className="text-sm mb-2">Trigger</h3>
                  <div className="text-xs text-slate-600">When: New client created</div>
                </Card>

                <div className="flex flex-col items-center justify-center">
                  <ArrowRight className="size-6 text-indigo-500" />
                </div>

                {/* Action 1 */}
                <Card className="p-6 border-2 w-64">
                  <div className="bg-green-600 w-12 h-12 rounded-lg mb-4 flex items-center justify-center">
                    <Mail className="size-6 text-white" />
                  </div>
                  <h3 className="text-sm mb-2">Action 1</h3>
                  <div className="text-xs text-slate-600">Send welcome email</div>
                </Card>

                <div className="flex flex-col items-center justify-center">
                  <ArrowRight className="size-6 text-indigo-500" />
                </div>

                {/* Action 2 */}
                <Card className="p-6 border-2 w-64">
                  <div className="bg-purple-600 w-12 h-12 rounded-lg mb-4 flex items-center justify-center">
                    <FolderKanban className="size-6 text-white" />
                  </div>
                  <h3 className="text-sm mb-2">Action 2</h3>
                  <div className="text-xs text-slate-600">Create onboarding project</div>
                </Card>
              </div>

              <div className="mt-8 flex items-center gap-3">
                <Button variant="outline">
                  <Plus className="size-4 mr-2" />
                  Add Action
                </Button>
                <Button>Save Workflow</Button>
              </div>
            </div>
          </div>
        </div>

        {/* Analytics Dashboard */}
        <div className="bg-white rounded-xl border-2 overflow-hidden">
          <div className="bg-slate-100 px-6 py-3 border-b">
            <h3 className="text-lg">Analytics & Reporting</h3>
          </div>
          
          <div className="p-8">
            <div className="grid grid-cols-3 gap-6 mb-8">
              {[
                { label: "Avg Project Duration", value: "28 days", trend: "-12%" },
                { label: "Client Retention", value: "94%", trend: "+5%" },
                { label: "Vendor Utilization", value: "76%", trend: "+8%" },
              ].map((stat) => (
                <Card key={stat.label} className="p-6">
                  <div className="text-sm text-slate-600 mb-2">{stat.label}</div>
                  <div className="flex items-end justify-between">
                    <div className="text-3xl">{stat.value}</div>
                    <Badge variant="secondary" className={stat.trend.startsWith('+') ? "text-green-600 bg-green-50" : "text-red-600 bg-red-50"}>
                      {stat.trend}
                    </Badge>
                  </div>
                </Card>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-6">
              {["Revenue by Service Type", "Client Acquisition Trend"].map((title) => (
                <Card key={title} className="p-6">
                  <h3 className="text-lg mb-4">{title}</h3>
                  <div className="h-64 bg-slate-50 rounded-lg flex items-center justify-center">
                    <BarChart3 className="size-20 text-slate-300" />
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </SectionLayout>
  );
}
