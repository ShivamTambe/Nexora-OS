import { SectionLayout } from "../shared/SectionLayout";
import { Card } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Progress } from "../ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { 
  LayoutDashboard, FolderKanban, CheckSquare, FileText, MessageSquare,
  CreditCard, Bell, Settings, LogOut, ArrowRight, Download, Upload,
  Clock, User, Calendar, DollarSign, TrendingUp, AlertCircle
} from "lucide-react";
import { FlowArrow } from "../shared/FlowArrow";

export function ClientPortal() {
  return (
    <SectionLayout 
      title="Section 4: Client Portal (Connected Flow)"
      subtitle="Complete client dashboard with interconnected screens"
    >
      <div className="space-y-12">
        {/* Flow Navigation */}
        <div className="bg-white rounded-xl p-6 border-2">
          <h3 className="text-lg mb-4">Client Portal Navigation Flow</h3>
          <div className="flex items-center gap-3 overflow-x-auto pb-2">
            <Card className="p-3 border-2 min-w-[140px] bg-green-50 border-green-300">
              <LayoutDashboard className="size-6 text-green-600 mb-1" />
              <div className="text-sm">Dashboard</div>
            </Card>
            <FlowArrow />
            <Card className="p-3 border-2 min-w-[140px] bg-green-50 border-green-300">
              <FolderKanban className="size-6 text-green-600 mb-1" />
              <div className="text-sm">Project</div>
            </Card>
            <FlowArrow />
            <Card className="p-3 border-2 min-w-[140px] bg-green-50 border-green-300">
              <CheckSquare className="size-6 text-green-600 mb-1" />
              <div className="text-sm">Task Detail</div>
            </Card>
            <FlowArrow />
            <Card className="p-3 border-2 min-w-[140px] bg-green-50 border-green-300">
              <CheckSquare className="size-6 text-green-600 mb-1" />
              <div className="text-sm">Completion</div>
            </Card>
          </div>
        </div>

        {/* Dashboard Screen */}
        <div className="bg-white rounded-xl border-2 overflow-hidden">
          <div className="bg-slate-100 px-6 py-3 border-b flex items-center justify-between">
            <h3 className="text-lg">Client Dashboard</h3>
            <Badge>Main Screen</Badge>
          </div>
          
          <div className="flex">
            {/* Sidebar */}
            <div className="w-64 bg-slate-900 text-white p-6 min-h-[600px]">
              <div className="flex items-center gap-2 mb-8">
                <div className="w-8 h-8 bg-indigo-600 rounded-lg" />
                <span className="text-lg">Nexora OS</span>
              </div>
              
              <nav className="space-y-2">
                {[
                  { icon: LayoutDashboard, label: "Dashboard", active: true },
                  { icon: FolderKanban, label: "Projects", active: false },
                  { icon: CheckSquare, label: "Tasks", active: false },
                  { icon: FileText, label: "Documents", active: false },
                  { icon: MessageSquare, label: "Messages", active: false },
                  { icon: CreditCard, label: "Billing", active: false },
                  { icon: Bell, label: "Notifications", active: false },
                  { icon: Settings, label: "Settings", active: false },
                ].map((item) => (
                  <div
                    key={item.label}
                    className={`flex items-center gap-3 px-3 py-2 rounded-lg cursor-pointer ${
                      item.active ? "bg-indigo-600" : "hover:bg-slate-800"
                    }`}
                  >
                    <item.icon className="size-5" />
                    <span className="text-sm">{item.label}</span>
                  </div>
                ))}
              </nav>

              <div className="absolute bottom-6 left-6 right-6">
                <div className="flex items-center gap-3 p-3 bg-slate-800 rounded-lg">
                  <div className="w-8 h-8 bg-slate-600 rounded-full" />
                  <div className="flex-1">
                    <div className="text-sm">John Doe</div>
                    <div className="text-xs text-slate-400">john@startup.com</div>
                  </div>
                  <LogOut className="size-4 text-slate-400" />
                </div>
              </div>
            </div>

            {/* Main Content */}
            <div className="flex-1 p-8">
              {/* Header */}
              <div className="mb-8">
                <h1 className="text-3xl mb-2">Welcome back, John 👋</h1>
                <p className="text-slate-600">Here's what's happening with your projects</p>
              </div>

              {/* Stats Cards */}
              <div className="grid grid-cols-4 gap-6 mb-8">
                {[
                  { label: "Active Projects", value: "3", icon: FolderKanban, color: "bg-blue-500" },
                  { label: "Tasks in Progress", value: "12", icon: CheckSquare, color: "bg-orange-500" },
                  { label: "Completed Tasks", value: "28", icon: TrendingUp, color: "bg-green-500" },
                  { label: "Pending Invoices", value: "2", icon: DollarSign, color: "bg-purple-500" },
                ].map((stat) => (
                  <Card key={stat.label} className="p-6">
                    <div className={`${stat.color} w-12 h-12 rounded-lg mb-4 flex items-center justify-center`}>
                      <stat.icon className="size-6 text-white" />
                    </div>
                    <div className="text-3xl mb-1">{stat.value}</div>
                    <div className="text-sm text-slate-600">{stat.label}</div>
                  </Card>
                ))}
              </div>

              {/* Active Projects */}
              <div className="mb-8">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-xl">Active Projects</h2>
                  <Button variant="outline" size="sm">View All</Button>
                </div>
                <div className="space-y-4">
                  {[
                    { name: "Company Launch Package", progress: 75, status: "In Progress", tasks: "8/12 tasks" },
                    { name: "Monthly Accounting - March", progress: 40, status: "In Progress", tasks: "4/10 tasks" },
                    { name: "Fundraising Preparation", progress: 20, status: "Just Started", tasks: "2/15 tasks" },
                  ].map((project) => (
                    <Card key={project.name} className="p-6 hover:shadow-lg transition-shadow cursor-pointer">
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <h3 className="text-lg mb-1">{project.name}</h3>
                          <div className="text-sm text-slate-600">{project.tasks} complete</div>
                        </div>
                        <Badge variant={project.progress > 50 ? "default" : "secondary"}>{project.status}</Badge>
                      </div>
                      <Progress value={project.progress} className="mb-2" />
                      <div className="flex items-center justify-between text-sm text-slate-600">
                        <span>{project.progress}% Complete</span>
                        <ArrowRight className="size-4" />
                      </div>
                    </Card>
                  ))}
                </div>
              </div>

              {/* Recent Activity */}
              <div>
                <h2 className="text-xl mb-4">Recent Activity</h2>
                <Card className="p-6">
                  <div className="space-y-4">
                    {[
                      { action: "Task completed", detail: "Operating Agreement Signed", time: "2 hours ago" },
                      { action: "Document uploaded", detail: "Financial Model v2.xlsx", time: "5 hours ago" },
                      { action: "Message received", detail: "Update from your account manager", time: "1 day ago" },
                      { action: "Invoice paid", detail: "Monthly subscription - $499", time: "2 days ago" },
                    ].map((activity, i) => (
                      <div key={i} className="flex items-start gap-4 pb-4 border-b last:border-0 last:pb-0">
                        <div className="bg-indigo-100 p-2 rounded-lg">
                          <Clock className="size-4 text-indigo-600" />
                        </div>
                        <div className="flex-1">
                          <div className="text-sm">{activity.action}</div>
                          <div className="text-sm text-slate-600">{activity.detail}</div>
                        </div>
                        <div className="text-xs text-slate-500">{activity.time}</div>
                      </div>
                    ))}
                  </div>
                </Card>
              </div>
            </div>
          </div>
        </div>

        {/* Project Detail Screen */}
        <div className="bg-white rounded-xl border-2 overflow-hidden">
          <div className="bg-slate-100 px-6 py-3 border-b flex items-center justify-between">
            <h3 className="text-lg">Project Detail Screen</h3>
            <Badge>Connected from Dashboard</Badge>
          </div>
          
          <div className="p-8">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h1 className="text-3xl mb-2">Company Launch Package</h1>
                <div className="flex items-center gap-4 text-sm text-slate-600">
                  <div className="flex items-center gap-1">
                    <Calendar className="size-4" />
                    Started: Mar 1, 2026
                  </div>
                  <div className="flex items-center gap-1">
                    <User className="size-4" />
                    Manager: Sarah Chen
                  </div>
                  <Badge>In Progress</Badge>
                </div>
              </div>
              <div className="flex gap-2">
                <Button variant="outline">
                  <Download className="size-4 mr-2" />
                  Export
                </Button>
                <Button>
                  <MessageSquare className="size-4 mr-2" />
                  Contact Manager
                </Button>
              </div>
            </div>

            <Tabs defaultValue="tasks" className="w-full">
              <TabsList>
                <TabsTrigger value="tasks">Tasks</TabsTrigger>
                <TabsTrigger value="documents">Documents</TabsTrigger>
                <TabsTrigger value="messages">Messages</TabsTrigger>
                <TabsTrigger value="activity">Activity</TabsTrigger>
              </TabsList>

              <TabsContent value="tasks" className="mt-6">
                <div className="space-y-3">
                  {[
                    { title: "Complete incorporation forms", status: "Completed", assignee: "Legal Team" },
                    { title: "Setup business bank account", status: "In Progress", assignee: "Finance Team" },
                    { title: "Obtain EIN from IRS", status: "Completed", assignee: "Tax Team" },
                    { title: "Draft operating agreement", status: "In Progress", assignee: "Legal Team" },
                    { title: "Register for state taxes", status: "Pending", assignee: "Compliance Team" },
                  ].map((task, i) => (
                    <Card key={i} className="p-4 flex items-center justify-between hover:shadow-md transition-shadow">
                      <div className="flex items-center gap-4">
                        <div className={`w-6 h-6 rounded border-2 flex items-center justify-center ${
                          task.status === "Completed" ? "bg-green-500 border-green-500" : "border-slate-300"
                        }`}>
                          {task.status === "Completed" && <CheckSquare className="size-4 text-white" />}
                        </div>
                        <div>
                          <div className="text-sm">{task.title}</div>
                          <div className="text-xs text-slate-500">{task.assignee}</div>
                        </div>
                      </div>
                      <Badge variant={task.status === "Completed" ? "default" : task.status === "In Progress" ? "secondary" : "outline"}>
                        {task.status}
                      </Badge>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="documents" className="mt-6">
                <div className="grid grid-cols-3 gap-4">
                  {[
                    "Operating Agreement.pdf",
                    "Articles of Incorporation.pdf",
                    "EIN Letter.pdf",
                    "Banking Documents.zip",
                    "Tax Registration.pdf",
                    "Compliance Checklist.xlsx",
                  ].map((doc) => (
                    <Card key={doc} className="p-4 hover:shadow-md transition-shadow cursor-pointer">
                      <FileText className="size-8 text-indigo-600 mb-2" />
                      <div className="text-sm mb-2">{doc}</div>
                      <Button variant="outline" size="sm" className="w-full">
                        <Download className="size-3 mr-1" /> Download
                      </Button>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="messages" className="mt-6">
                <Card className="p-6">
                  <div className="space-y-4 mb-4 max-h-96 overflow-y-auto">
                    {[
                      { sender: "Sarah Chen", message: "Your incorporation documents are ready for review", time: "10:30 AM" },
                      { sender: "You", message: "Thanks! I'll review them today", time: "11:15 AM" },
                      { sender: "Sarah Chen", message: "Great! Let me know if you have any questions", time: "11:20 AM" },
                    ].map((msg, i) => (
                      <div key={i} className={`flex gap-3 ${msg.sender === "You" ? "flex-row-reverse" : ""}`}>
                        <div className="w-8 h-8 bg-slate-200 rounded-full flex-shrink-0" />
                        <div className={`flex-1 ${msg.sender === "You" ? "text-right" : ""}`}>
                          <div className="text-xs text-slate-500 mb-1">{msg.sender} · {msg.time}</div>
                          <div className={`inline-block p-3 rounded-lg ${
                            msg.sender === "You" ? "bg-indigo-600 text-white" : "bg-slate-100"
                          }`}>
                            <p className="text-sm">{msg.message}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder="Type your message..."
                      className="flex-1 px-4 py-2 border rounded-lg"
                    />
                    <Button>Send</Button>
                  </div>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </div>

        {/* Tasks Board (Kanban) */}
        <div className="bg-white rounded-xl border-2 overflow-hidden">
          <div className="bg-slate-100 px-6 py-3 border-b flex items-center justify-between">
            <h3 className="text-lg">Tasks Board (Kanban View)</h3>
            <Badge>Connected</Badge>
          </div>
          
          <div className="p-8">
            <div className="grid grid-cols-3 gap-6">
              {[
                { title: "To Do", count: 5, color: "slate" },
                { title: "In Progress", count: 3, color: "blue" },
                { title: "Completed", count: 8, color: "green" },
              ].map((column) => (
                <div key={column.title}>
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-sm">{column.title}</h3>
                    <Badge variant="secondary">{column.count}</Badge>
                  </div>
                  <div className="space-y-3">
                    {Array.from({ length: column.count > 3 ? 3 : column.count }).map((_, i) => (
                      <Card key={i} className="p-4 cursor-pointer hover:shadow-md transition-shadow">
                        <div className="text-sm mb-2">Task name here</div>
                        <div className="flex items-center justify-between text-xs text-slate-500">
                          <span>Due in 3 days</span>
                          <div className="w-6 h-6 bg-slate-200 rounded-full" />
                        </div>
                      </Card>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Billing Screen */}
        <div className="bg-white rounded-xl border-2 overflow-hidden">
          <div className="bg-slate-100 px-6 py-3 border-b">
            <h3 className="text-lg">Billing & Invoices</h3>
          </div>
          
          <div className="p-8">
            <div className="grid grid-cols-3 gap-6 mb-8">
              <Card className="p-6">
                <div className="text-sm text-slate-600 mb-2">Current Plan</div>
                <div className="text-2xl mb-1">Pro Plan</div>
                <div className="text-sm text-slate-600">$499/month</div>
              </Card>
              <Card className="p-6">
                <div className="text-sm text-slate-600 mb-2">Next Payment</div>
                <div className="text-2xl mb-1">Apr 1, 2026</div>
                <div className="text-sm text-slate-600">In 14 days</div>
              </Card>
              <Card className="p-6">
                <div className="text-sm text-slate-600 mb-2">Payment Method</div>
                <div className="text-2xl mb-1">•••• 4242</div>
                <div className="text-sm text-slate-600">Visa</div>
              </Card>
            </div>

            <h3 className="text-lg mb-4">Invoice History</h3>
            <div className="space-y-3">
              {[
                { id: "INV-001", date: "Mar 1, 2026", amount: "$499", status: "Paid" },
                { id: "INV-002", date: "Feb 1, 2026", amount: "$499", status: "Paid" },
                { id: "INV-003", date: "Jan 1, 2026", amount: "$499", status: "Paid" },
              ].map((invoice) => (
                <Card key={invoice.id} className="p-4 flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="bg-green-100 p-2 rounded-lg">
                      <CreditCard className="size-5 text-green-600" />
                    </div>
                    <div>
                      <div className="text-sm">{invoice.id}</div>
                      <div className="text-xs text-slate-500">{invoice.date}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-lg">{invoice.amount}</div>
                    <Badge variant="default">{invoice.status}</Badge>
                    <Button variant="ghost" size="sm">
                      <Download className="size-4" />
                    </Button>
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
