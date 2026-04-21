import { SectionLayout } from "../shared/SectionLayout";
import { Card } from "../ui/card";
import { 
  Globe, LogIn, LayoutDashboard, FolderKanban, FileText, MessageSquare, 
  CreditCard, UserPlus, ClipboardList, Upload, CheckCircle, Bell,
  Users, Settings
} from "lucide-react";
import { FlowArrow } from "../shared/FlowArrow";

export function UserRoleFlows() {
  return (
    <SectionLayout 
      title="Section 2: User Role Flows"
      subtitle="Detailed flow diagrams showing journeys for each user role"
    >
      <div className="space-y-12">
        {/* Visitor Flow */}
        <div className="bg-white rounded-xl p-8 border-2">
          <h2 className="text-2xl text-slate-900 mb-6">1. Visitor Flow (Acquisition)</h2>
          <div className="flex items-center gap-3 overflow-x-auto pb-4">
            <Card className="p-4 border-2 min-w-[160px] bg-blue-50">
              <Globe className="size-8 text-blue-600 mb-2" />
              <div className="text-sm">Landing Page</div>
            </Card>
            <FlowArrow label="Browse" />
            <Card className="p-4 border-2 min-w-[160px] bg-blue-50">
              <ClipboardList className="size-8 text-blue-600 mb-2" />
              <div className="text-sm">Services Page</div>
            </Card>
            <FlowArrow label="Interest" />
            <Card className="p-4 border-2 min-w-[160px] bg-blue-50">
              <MessageSquare className="size-8 text-blue-600 mb-2" />
              <div className="text-sm">Book Call</div>
            </Card>
            <FlowArrow label="Submit" />
            <Card className="p-4 border-2 min-w-[160px] bg-blue-50">
              <FileText className="size-8 text-blue-600 mb-2" />
              <div className="text-sm">Fill Form</div>
            </Card>
            <FlowArrow label="Complete" />
            <Card className="p-4 border-2 min-w-[160px] bg-green-50">
              <CheckCircle className="size-8 text-green-600 mb-2" />
              <div className="text-sm">Confirmation</div>
            </Card>
            <FlowArrow label="Notify" />
            <Card className="p-4 border-2 min-w-[160px] bg-purple-50">
              <Bell className="size-8 text-purple-600 mb-2" />
              <div className="text-sm">Admin Notification</div>
            </Card>
          </div>
          <div className="mt-4 p-4 bg-slate-50 rounded-lg">
            <p className="text-sm text-slate-600">
              <strong>Goal:</strong> Convert visitors to qualified leads through streamlined booking process
            </p>
          </div>
        </div>

        {/* Client Flow */}
        <div className="bg-white rounded-xl p-8 border-2">
          <h2 className="text-2xl text-slate-900 mb-6">2. Client Flow (Active User)</h2>
          <div className="flex items-center gap-3 overflow-x-auto pb-4">
            <Card className="p-4 border-2 min-w-[160px] bg-green-50">
              <LogIn className="size-8 text-green-600 mb-2" />
              <div className="text-sm">Login</div>
            </Card>
            <FlowArrow label="Auth" />
            <Card className="p-4 border-2 min-w-[160px] bg-green-50">
              <LayoutDashboard className="size-8 text-green-600 mb-2" />
              <div className="text-sm">Dashboard</div>
            </Card>
            <FlowArrow label="Navigate" />
            <Card className="p-4 border-2 min-w-[160px] bg-green-50">
              <FolderKanban className="size-8 text-green-600 mb-2" />
              <div className="text-sm">Projects</div>
            </Card>
            <FlowArrow label="View" />
            <Card className="p-4 border-2 min-w-[160px] bg-green-50">
              <ClipboardList className="size-8 text-green-600 mb-2" />
              <div className="text-sm">Tasks</div>
            </Card>
            <FlowArrow label="Check" />
            <Card className="p-4 border-2 min-w-[160px] bg-green-50">
              <FileText className="size-8 text-green-600 mb-2" />
              <div className="text-sm">Documents</div>
            </Card>
            <FlowArrow label="Message" />
            <Card className="p-4 border-2 min-w-[160px] bg-green-50">
              <MessageSquare className="size-8 text-green-600 mb-2" />
              <div className="text-sm">Messages</div>
            </Card>
            <FlowArrow label="Pay" />
            <Card className="p-4 border-2 min-w-[160px] bg-green-50">
              <CreditCard className="size-8 text-green-600 mb-2" />
              <div className="text-sm">Billing</div>
            </Card>
          </div>
          <div className="mt-4 p-4 bg-slate-50 rounded-lg">
            <p className="text-sm text-slate-600">
              <strong>Goal:</strong> Enable clients to track projects, access deliverables, and manage billing
            </p>
          </div>
        </div>

        {/* Admin Flow */}
        <div className="bg-white rounded-xl p-8 border-2">
          <h2 className="text-2xl text-slate-900 mb-6">3. Admin Flow (Operations)</h2>
          <div className="flex items-center gap-3 overflow-x-auto pb-4">
            <Card className="p-4 border-2 min-w-[160px] bg-purple-50">
              <LayoutDashboard className="size-8 text-purple-600 mb-2" />
              <div className="text-sm">Admin Dashboard</div>
            </Card>
            <FlowArrow label="Manage" />
            <Card className="p-4 border-2 min-w-[160px] bg-purple-50">
              <Users className="size-8 text-purple-600 mb-2" />
              <div className="text-sm">Clients</div>
            </Card>
            <FlowArrow label="Create" />
            <Card className="p-4 border-2 min-w-[160px] bg-purple-50">
              <FolderKanban className="size-8 text-purple-600 mb-2" />
              <div className="text-sm">Create Project</div>
            </Card>
            <FlowArrow label="Generate" />
            <Card className="p-4 border-2 min-w-[160px] bg-purple-50">
              <ClipboardList className="size-8 text-purple-600 mb-2" />
              <div className="text-sm">Assign Tasks</div>
            </Card>
            <FlowArrow label="Delegate" />
            <Card className="p-4 border-2 min-w-[160px] bg-purple-50">
              <UserPlus className="size-8 text-purple-600 mb-2" />
              <div className="text-sm">Assign Vendors</div>
            </Card>
            <FlowArrow label="Monitor" />
            <Card className="p-4 border-2 min-w-[160px] bg-purple-50">
              <Settings className="size-8 text-purple-600 mb-2" />
              <div className="text-sm">Track Progress</div>
            </Card>
            <FlowArrow label="Invoice" />
            <Card className="p-4 border-2 min-w-[160px] bg-purple-50">
              <CreditCard className="size-8 text-purple-600 mb-2" />
              <div className="text-sm">Billing</div>
            </Card>
          </div>
          <div className="mt-4 p-4 bg-slate-50 rounded-lg">
            <p className="text-sm text-slate-600">
              <strong>Goal:</strong> Orchestrate client projects, manage vendors, and oversee operations
            </p>
          </div>
        </div>

        {/* Vendor Flow */}
        <div className="bg-white rounded-xl p-8 border-2">
          <h2 className="text-2xl text-slate-900 mb-6">4. Vendor Flow (Execution)</h2>
          <div className="flex items-center gap-3 overflow-x-auto pb-4">
            <Card className="p-4 border-2 min-w-[160px] bg-orange-50">
              <LogIn className="size-8 text-orange-600 mb-2" />
              <div className="text-sm">Login</div>
            </Card>
            <FlowArrow label="Access" />
            <Card className="p-4 border-2 min-w-[160px] bg-orange-50">
              <ClipboardList className="size-8 text-orange-600 mb-2" />
              <div className="text-sm">Assigned Tasks</div>
            </Card>
            <FlowArrow label="Select" />
            <Card className="p-4 border-2 min-w-[160px] bg-orange-50">
              <FileText className="size-8 text-orange-600 mb-2" />
              <div className="text-sm">Task Detail</div>
            </Card>
            <FlowArrow label="Execute" />
            <Card className="p-4 border-2 min-w-[160px] bg-orange-50">
              <Upload className="size-8 text-orange-600 mb-2" />
              <div className="text-sm">Upload Work</div>
            </Card>
            <FlowArrow label="Complete" />
            <Card className="p-4 border-2 min-w-[160px] bg-orange-50">
              <CheckCircle className="size-8 text-orange-600 mb-2" />
              <div className="text-sm">Mark Complete</div>
            </Card>
            <FlowArrow label="Alert" />
            <Card className="p-4 border-2 min-w-[160px] bg-purple-50">
              <Bell className="size-8 text-purple-600 mb-2" />
              <div className="text-sm">Notify Admin</div>
            </Card>
          </div>
          <div className="mt-4 p-4 bg-slate-50 rounded-lg">
            <p className="text-sm text-slate-600">
              <strong>Goal:</strong> Complete assigned tasks efficiently and communicate progress
            </p>
          </div>
        </div>

        {/* Flow Comparison Matrix */}
        <div className="bg-white rounded-xl p-8 border-2">
          <h2 className="text-2xl text-slate-900 mb-6">Flow Comparison Matrix</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b-2">
                  <th className="text-left p-3">Stage</th>
                  <th className="text-left p-3 bg-blue-50">Visitor</th>
                  <th className="text-left p-3 bg-green-50">Client</th>
                  <th className="text-left p-3 bg-purple-50">Admin</th>
                  <th className="text-left p-3 bg-orange-50">Vendor</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b">
                  <td className="p-3">Entry Point</td>
                  <td className="p-3">Landing Page</td>
                  <td className="p-3">Login Portal</td>
                  <td className="p-3">Admin Dashboard</td>
                  <td className="p-3">Vendor Login</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Primary Action</td>
                  <td className="p-3">Book Call</td>
                  <td className="p-3">View Projects</td>
                  <td className="p-3">Create Projects</td>
                  <td className="p-3">Complete Tasks</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Key Features</td>
                  <td className="p-3">Service Info, Forms</td>
                  <td className="p-3">Dashboard, Billing</td>
                  <td className="p-3">Client Mgmt, Analytics</td>
                  <td className="p-3">Task Queue, Upload</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Exit Point</td>
                  <td className="p-3">Confirmation</td>
                  <td className="p-3">Logout</td>
                  <td className="p-3">Reports</td>
                  <td className="p-3">Completion Notice</td>
                </tr>
                <tr>
                  <td className="p-3">Success Metric</td>
                  <td className="p-3">Lead Submission</td>
                  <td className="p-3">Project Visibility</td>
                  <td className="p-3">Efficient Operations</td>
                  <td className="p-3">Task Completion</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </SectionLayout>
  );
}
