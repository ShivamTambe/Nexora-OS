import { SectionLayout } from "../shared/SectionLayout";
import { Card } from "../ui/card";
import { Globe, Users, Shield, Network, ArrowRight, ArrowDown, ArrowLeftRight } from "lucide-react";
import { FlowCard } from "../shared/FlowCard";

export function SystemOverview() {
  return (
    <SectionLayout 
      title="Section 1: System Overview Diagram"
      subtitle="High-level architecture showing all system components and their connections"
    >
      <div className="space-y-8">
        {/* Main Architecture Diagram */}
        <div className="bg-white rounded-xl p-8 border-2">
          <h2 className="text-2xl text-slate-900 mb-8 text-center">Nexora OS - System Architecture</h2>
          
          <div className="grid grid-cols-4 gap-6">
            {/* Marketing Website */}
            <Card className="p-6 border-2 border-blue-300 bg-blue-50">
              <div className="bg-blue-500 w-16 h-16 rounded-xl mb-4 flex items-center justify-center mx-auto">
                <Globe className="size-8 text-white" />
              </div>
              <h3 className="text-center text-lg mb-2">Marketing Website</h3>
              <p className="text-sm text-slate-600 text-center mb-4">Public-facing site for lead generation</p>
              <div className="space-y-2 text-sm">
                <div className="bg-white p-2 rounded border">Landing Pages</div>
                <div className="bg-white p-2 rounded border">Service Info</div>
                <div className="bg-white p-2 rounded border">Book Call Form</div>
                <div className="bg-white p-2 rounded border">Auth Screens</div>
              </div>
            </Card>

            {/* Client Portal */}
            <Card className="p-6 border-2 border-green-300 bg-green-50">
              <div className="bg-green-500 w-16 h-16 rounded-xl mb-4 flex items-center justify-center mx-auto">
                <Users className="size-8 text-white" />
              </div>
              <h3 className="text-center text-lg mb-2">Client Portal</h3>
              <p className="text-sm text-slate-600 text-center mb-4">Customer self-service dashboard</p>
              <div className="space-y-2 text-sm">
                <div className="bg-white p-2 rounded border">Dashboard</div>
                <div className="bg-white p-2 rounded border">Projects</div>
                <div className="bg-white p-2 rounded border">Tasks & Docs</div>
                <div className="bg-white p-2 rounded border">Billing</div>
              </div>
            </Card>

            {/* Admin Panel */}
            <Card className="p-6 border-2 border-purple-300 bg-purple-50">
              <div className="bg-purple-500 w-16 h-16 rounded-xl mb-4 flex items-center justify-center mx-auto">
                <Shield className="size-8 text-white" />
              </div>
              <h3 className="text-center text-lg mb-2">Admin Panel</h3>
              <p className="text-sm text-slate-600 text-center mb-4">Core system management</p>
              <div className="space-y-2 text-sm">
                <div className="bg-white p-2 rounded border">Client Management</div>
                <div className="bg-white p-2 rounded border">Project Creation</div>
                <div className="bg-white p-2 rounded border">Task Assignment</div>
                <div className="bg-white p-2 rounded border">Analytics</div>
              </div>
            </Card>

            {/* Vendor Panel */}
            <Card className="p-6 border-2 border-orange-300 bg-orange-50">
              <div className="bg-orange-500 w-16 h-16 rounded-xl mb-4 flex items-center justify-center mx-auto">
                <Network className="size-8 text-white" />
              </div>
              <h3 className="text-center text-lg mb-2">Vendor Panel</h3>
              <p className="text-sm text-slate-600 text-center mb-4">External service providers</p>
              <div className="space-y-2 text-sm">
                <div className="bg-white p-2 rounded border">Task Queue</div>
                <div className="bg-white p-2 rounded border">Work Upload</div>
                <div className="bg-white p-2 rounded border">Status Updates</div>
                <div className="bg-white p-2 rounded border">Communication</div>
              </div>
            </Card>
          </div>
        </div>

        {/* Connection Flow Diagram */}
        <div className="bg-white rounded-xl p-8 border-2">
          <h2 className="text-2xl text-slate-900 mb-8 text-center">System Connections & Data Flow</h2>
          
          <div className="space-y-8">
            {/* Row 1: Website to Client Onboarding */}
            <div className="flex items-center justify-center gap-4">
              <FlowCard title="Marketing Website" icon={Globe} color="bg-blue-500" />
              <div className="flex flex-col items-center">
                <ArrowRight className="size-6 text-indigo-500" />
                <span className="text-xs text-slate-600 mt-1 bg-indigo-50 px-2 py-1 rounded">Lead Capture</span>
              </div>
              <FlowCard title="Client Onboarding" icon={Users} color="bg-green-500" />
              <div className="flex flex-col items-center">
                <ArrowRight className="size-6 text-indigo-500" />
                <span className="text-xs text-slate-600 mt-1 bg-indigo-50 px-2 py-1 rounded">Account Creation</span>
              </div>
              <FlowCard title="Client Portal" icon={Users} color="bg-green-500" />
            </div>

            {/* Row 2: Admin to Client Portal */}
            <div className="flex items-center justify-center gap-4">
              <FlowCard title="Admin Panel" icon={Shield} color="bg-purple-500" />
              <div className="flex flex-col items-center">
                <ArrowLeftRight className="size-6 text-purple-500" />
                <span className="text-xs text-slate-600 mt-1 bg-purple-50 px-2 py-1 rounded">Project Creation</span>
              </div>
              <FlowCard title="Client Portal" icon={Users} color="bg-green-500" />
            </div>

            {/* Row 3: Admin to Vendor */}
            <div className="flex items-center justify-center gap-4">
              <FlowCard title="Admin Panel" icon={Shield} color="bg-purple-500" />
              <div className="flex flex-col items-center">
                <ArrowRight className="size-6 text-orange-500" />
                <span className="text-xs text-slate-600 mt-1 bg-orange-50 px-2 py-1 rounded">Task Assignment</span>
              </div>
              <FlowCard title="Vendor Panel" icon={Network} color="bg-orange-500" />
              <div className="flex flex-col items-center">
                <ArrowRight className="size-6 text-green-500" />
                <span className="text-xs text-slate-600 mt-1 bg-green-50 px-2 py-1 rounded">Execution Updates</span>
              </div>
              <FlowCard title="Client Portal" icon={Users} color="bg-green-500" />
            </div>
          </div>
        </div>

        {/* Detailed Connection Labels */}
        <div className="grid grid-cols-2 gap-6">
          <Card className="p-6 border-2">
            <h3 className="text-lg mb-4">Inbound Flows</h3>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <div className="bg-blue-100 p-2 rounded">
                  <Globe className="size-4 text-blue-600" />
                </div>
                <div>
                  <div className="text-sm">Website → Admin Panel</div>
                  <div className="text-xs text-slate-500">Lead submissions, contact forms, booking requests</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="bg-green-100 p-2 rounded">
                  <Users className="size-4 text-green-600" />
                </div>
                <div>
                  <div className="text-sm">Client Portal → Admin Panel</div>
                  <div className="text-xs text-slate-500">Support requests, feedback, document uploads</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="bg-orange-100 p-2 rounded">
                  <Network className="size-4 text-orange-600" />
                </div>
                <div>
                  <div className="text-sm">Vendor Panel → Admin Panel</div>
                  <div className="text-xs text-slate-500">Work completion, status updates, deliverables</div>
                </div>
              </div>
            </div>
          </Card>

          <Card className="p-6 border-2">
            <h3 className="text-lg mb-4">Outbound Flows</h3>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <div className="bg-purple-100 p-2 rounded">
                  <Shield className="size-4 text-purple-600" />
                </div>
                <div>
                  <div className="text-sm">Admin Panel → Client Portal</div>
                  <div className="text-xs text-slate-500">Project creation, task assignments, invoices</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="bg-purple-100 p-2 rounded">
                  <Shield className="size-4 text-purple-600" />
                </div>
                <div>
                  <div className="text-sm">Admin Panel → Vendor Panel</div>
                  <div className="text-xs text-slate-500">Task delegation, requirements, deadlines</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="bg-orange-100 p-2 rounded">
                  <Network className="size-4 text-orange-600" />
                </div>
                <div>
                  <div className="text-sm">Vendor Panel → Client Portal</div>
                  <div className="text-xs text-slate-500">Progress updates, deliverables, completion notices</div>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </SectionLayout>
  );
}
