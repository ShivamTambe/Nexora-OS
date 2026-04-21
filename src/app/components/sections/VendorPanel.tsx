import { SectionLayout } from "../shared/SectionLayout";
import { Card } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Progress } from "../ui/progress";
import { Textarea } from "../ui/textarea";
import { 
  Network, ClipboardList, Upload, CheckCircle, Clock, FileText,
  Bell, AlertCircle, Calendar, User, MessageSquare, Download
} from "lucide-react";
import { FlowArrow } from "../shared/FlowArrow";

export function VendorPanel() {
  return (
    <SectionLayout 
      title="Section 6: Vendor Panel"
      subtitle="Task execution interface for external service providers"
    >
      <div className="space-y-12">
        {/* Vendor Flow */}
        <div className="bg-white rounded-xl p-6 border-2">
          <h3 className="text-lg mb-4">Vendor Execution Flow</h3>
          <div className="flex items-center gap-3 overflow-x-auto pb-2">
            <Card className="p-3 border-2 min-w-[140px] bg-orange-50 border-orange-300">
              <ClipboardList className="size-6 text-orange-600 mb-1" />
              <div className="text-sm">Task Assigned</div>
            </Card>
            <FlowArrow />
            <Card className="p-3 border-2 min-w-[140px] bg-orange-50 border-orange-300">
              <Upload className="size-6 text-orange-600 mb-1" />
              <div className="text-sm">Work Upload</div>
            </Card>
            <FlowArrow />
            <Card className="p-3 border-2 min-w-[140px] bg-orange-50 border-orange-300">
              <CheckCircle className="size-6 text-orange-600 mb-1" />
              <div className="text-sm">Status Update</div>
            </Card>
            <FlowArrow />
            <Card className="p-3 border-2 min-w-[140px] bg-purple-50 border-purple-300">
              <Bell className="size-6 text-purple-600 mb-1" />
              <div className="text-sm">Admin Notified</div>
            </Card>
          </div>
        </div>

        {/* Vendor Dashboard */}
        <div className="bg-white rounded-xl border-2 overflow-hidden">
          <div className="bg-slate-100 px-6 py-3 border-b">
            <h3 className="text-lg">Vendor Dashboard</h3>
          </div>
          
          <div className="p-8">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h1 className="text-3xl mb-2">Welcome, Legal Team 👋</h1>
                <p className="text-slate-600">You have 5 active tasks to complete</p>
              </div>
              <div className="flex items-center gap-3">
                <Button variant="outline">
                  <Bell className="size-4 mr-2" />
                  Notifications
                  <Badge variant="destructive" className="ml-2">3</Badge>
                </Button>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-4 gap-6 mb-8">
              {[
                { label: "Active Tasks", value: "5", icon: ClipboardList, color: "bg-orange-500" },
                { label: "Pending Review", value: "2", icon: Clock, color: "bg-blue-500" },
                { label: "Completed", value: "23", icon: CheckCircle, color: "bg-green-500" },
                { label: "Overdue", value: "1", icon: AlertCircle, color: "bg-red-500" },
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

            {/* Quick Actions */}
            <div className="grid grid-cols-3 gap-4 mb-8">
              <Button variant="outline" className="h-auto py-4">
                <Upload className="size-4 mr-2" />
                Upload Deliverable
              </Button>
              <Button variant="outline" className="h-auto py-4">
                <MessageSquare className="size-4 mr-2" />
                Message Admin
              </Button>
              <Button variant="outline" className="h-auto py-4">
                <FileText className="size-4 mr-2" />
                View Guidelines
              </Button>
            </div>

            {/* Recent Activity */}
            <Card className="p-6">
              <h3 className="text-lg mb-4">Recent Activity</h3>
              <div className="space-y-3">
                {[
                  { event: "Task completed", detail: "Operating Agreement for TechStart Inc.", time: "1 hour ago" },
                  { event: "File uploaded", detail: "incorporation-docs.pdf", time: "3 hours ago" },
                  { event: "New task assigned", detail: "EIN Registration for BuildCo", time: "5 hours ago" },
                ].map((activity, i) => (
                  <div key={i} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-2 h-2 rounded-full bg-orange-500" />
                      <div>
                        <div className="text-sm">{activity.event}</div>
                        <div className="text-xs text-slate-500">{activity.detail}</div>
                      </div>
                    </div>
                    <div className="text-xs text-slate-500">{activity.time}</div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>

        {/* Task List */}
        <div className="bg-white rounded-xl border-2 overflow-hidden">
          <div className="bg-slate-100 px-6 py-3 border-b flex items-center justify-between">
            <h3 className="text-lg">Assigned Tasks</h3>
            <Badge>Connected to Task Detail</Badge>
          </div>
          
          <div className="p-8">
            <div className="space-y-4">
              {[
                { 
                  id: "TASK-001",
                  title: "Incorporation Filing - TechStart Inc.", 
                  client: "TechStart Inc.",
                  priority: "High",
                  status: "In Progress",
                  dueDate: "Apr 20, 2026",
                  progress: 60
                },
                { 
                  id: "TASK-002",
                  title: "Operating Agreement Review - BuildCo", 
                  client: "BuildCo",
                  priority: "Medium",
                  status: "Not Started",
                  dueDate: "Apr 22, 2026",
                  progress: 0
                },
                { 
                  id: "TASK-003",
                  title: "EIN Registration - GrowthCo", 
                  client: "GrowthCo",
                  priority: "High",
                  status: "In Progress",
                  dueDate: "Apr 19, 2026",
                  progress: 80
                },
                { 
                  id: "TASK-004",
                  title: "Compliance Review - StartupX", 
                  client: "StartupX",
                  priority: "Low",
                  status: "Pending Review",
                  dueDate: "Apr 25, 2026",
                  progress: 100
                },
              ].map((task) => (
                <Card key={task.id} className="p-6 hover:shadow-lg transition-shadow cursor-pointer border-2">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-lg">{task.title}</h3>
                        <Badge variant={
                          task.priority === "High" ? "destructive" : 
                          task.priority === "Medium" ? "default" : "secondary"
                        }>
                          {task.priority}
                        </Badge>
                      </div>
                      <div className="flex items-center gap-4 text-sm text-slate-600">
                        <div className="flex items-center gap-1">
                          <User className="size-4" />
                          {task.client}
                        </div>
                        <div className="flex items-center gap-1">
                          <Calendar className="size-4" />
                          Due: {task.dueDate}
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="size-4" />
                          {task.status}
                        </div>
                      </div>
                    </div>
                    <Button>View Details</Button>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-slate-600">Progress</span>
                      <span className="font-medium">{task.progress}%</span>
                    </div>
                    <Progress value={task.progress} />
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </div>

        {/* Task Detail Screen */}
        <div className="bg-white rounded-xl border-2 overflow-hidden">
          <div className="bg-slate-100 px-6 py-3 border-b">
            <h3 className="text-lg">Task Detail & Execution</h3>
          </div>
          
          <div className="p-8">
            <div className="grid grid-cols-3 gap-8">
              {/* Task Information */}
              <div className="col-span-2 space-y-6">
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <h1 className="text-3xl">Incorporation Filing - TechStart Inc.</h1>
                    <Badge>TASK-001</Badge>
                  </div>
                  <div className="flex items-center gap-4 text-sm text-slate-600">
                    <div className="flex items-center gap-1">
                      <User className="size-4" />
                      Client: TechStart Inc.
                    </div>
                    <div className="flex items-center gap-1">
                      <Calendar className="size-4" />
                      Due: Apr 20, 2026
                    </div>
                    <Badge variant="destructive">High Priority</Badge>
                  </div>
                </div>

                {/* Instructions */}
                <Card className="p-6">
                  <h3 className="text-lg mb-4">Task Instructions</h3>
                  <div className="prose prose-sm">
                    <p className="text-slate-600 mb-4">
                      Complete the incorporation filing for TechStart Inc. in Delaware. This includes:
                    </p>
                    <ul className="space-y-2 text-slate-600">
                      <li>File Certificate of Incorporation with Delaware Secretary of State</li>
                      <li>Prepare and file initial report</li>
                      <li>Obtain certified copies of filed documents</li>
                      <li>Submit all documentation to admin for review</li>
                    </ul>
                  </div>
                </Card>

                {/* Deliverables */}
                <Card className="p-6">
                  <h3 className="text-lg mb-4">Required Deliverables</h3>
                  <div className="space-y-3">
                    {[
                      { name: "Certificate of Incorporation", status: "Uploaded", date: "Apr 17, 2026" },
                      { name: "Initial Report Filing", status: "Pending", date: null },
                      { name: "Certified Copies", status: "Pending", date: null },
                    ].map((deliverable, i) => (
                      <div key={i} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                        <div className="flex items-center gap-3">
                          <div className={`w-6 h-6 rounded border-2 flex items-center justify-center ${
                            deliverable.status === "Uploaded" ? "bg-green-500 border-green-500" : "border-slate-300"
                          }`}>
                            {deliverable.status === "Uploaded" && <CheckCircle className="size-4 text-white" />}
                          </div>
                          <div>
                            <div className="text-sm">{deliverable.name}</div>
                            {deliverable.date && (
                              <div className="text-xs text-slate-500">Uploaded: {deliverable.date}</div>
                            )}
                          </div>
                        </div>
                        {deliverable.status === "Pending" ? (
                          <Button variant="outline" size="sm">
                            <Upload className="size-3 mr-1" />
                            Upload
                          </Button>
                        ) : (
                          <Button variant="ghost" size="sm">
                            <Download className="size-3 mr-1" />
                            Download
                          </Button>
                        )}
                      </div>
                    ))}
                  </div>
                </Card>

                {/* Upload Work */}
                <Card className="p-6">
                  <h3 className="text-lg mb-4">Upload Deliverable</h3>
                  <div className="border-2 border-dashed rounded-lg p-8 text-center mb-4">
                    <Upload className="size-12 text-slate-400 mx-auto mb-3" />
                    <p className="text-sm text-slate-600 mb-2">Drag and drop files here, or click to browse</p>
                    <p className="text-xs text-slate-500">Supported formats: PDF, DOC, DOCX, ZIP (Max 10MB)</p>
                  </div>
                  <Button className="w-full">
                    <Upload className="size-4 mr-2" />
                    Upload Files
                  </Button>
                </Card>

                {/* Comments */}
                <Card className="p-6">
                  <h3 className="text-lg mb-4">Add Note / Comment</h3>
                  <Textarea 
                    placeholder="Add any notes or updates about this task..."
                    rows={4}
                    className="mb-3"
                  />
                  <Button>Post Comment</Button>
                </Card>
              </div>

              {/* Sidebar */}
              <div className="space-y-6">
                {/* Progress */}
                <Card className="p-6">
                  <h3 className="text-lg mb-4">Task Progress</h3>
                  <div className="space-y-4">
                    <div>
                      <div className="flex items-center justify-between mb-2 text-sm">
                        <span>Overall Progress</span>
                        <span className="font-medium">60%</span>
                      </div>
                      <Progress value={60} />
                    </div>
                    <div className="pt-4 border-t space-y-3">
                      <Button className="w-full">
                        Mark as Complete
                      </Button>
                      <Button variant="outline" className="w-full">
                        Request Extension
                      </Button>
                    </div>
                  </div>
                </Card>

                {/* Client Info */}
                <Card className="p-6">
                  <h3 className="text-lg mb-4">Client Information</h3>
                  <div className="space-y-3 text-sm">
                    <div>
                      <div className="text-slate-600 mb-1">Company</div>
                      <div>TechStart Inc.</div>
                    </div>
                    <div>
                      <div className="text-slate-600 mb-1">Contact</div>
                      <div>John Doe</div>
                      <div className="text-xs text-slate-500">john@techstart.com</div>
                    </div>
                    <div>
                      <div className="text-slate-600 mb-1">State</div>
                      <div>Delaware</div>
                    </div>
                  </div>
                </Card>

                {/* Timeline */}
                <Card className="p-6">
                  <h3 className="text-lg mb-4">Timeline</h3>
                  <div className="space-y-4">
                    {[
                      { event: "Task assigned", date: "Apr 15, 2026" },
                      { event: "Work started", date: "Apr 16, 2026" },
                      { event: "First file uploaded", date: "Apr 17, 2026" },
                      { event: "Due date", date: "Apr 20, 2026", future: true },
                    ].map((item, i) => (
                      <div key={i} className="flex gap-3">
                        <div className="flex flex-col items-center">
                          <div className={`w-2 h-2 rounded-full ${item.future ? "bg-slate-300" : "bg-orange-500"}`} />
                          {i < 3 && <div className="w-px h-8 bg-slate-200 my-1" />}
                        </div>
                        <div>
                          <div className="text-sm">{item.event}</div>
                          <div className="text-xs text-slate-500">{item.date}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </Card>

                {/* Resources */}
                <Card className="p-6">
                  <h3 className="text-lg mb-4">Resources</h3>
                  <div className="space-y-2">
                    {[
                      "Delaware Filing Guide.pdf",
                      "Template Documents.zip",
                      "Compliance Checklist.pdf",
                    ].map((resource) => (
                      <Button key={resource} variant="outline" size="sm" className="w-full justify-start">
                        <FileText className="size-3 mr-2" />
                        <span className="text-xs truncate">{resource}</span>
                      </Button>
                    ))}
                  </div>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </div>
    </SectionLayout>
  );
}
