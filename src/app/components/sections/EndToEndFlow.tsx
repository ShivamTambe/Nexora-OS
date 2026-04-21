import { SectionLayout } from "../shared/SectionLayout";
import { Card } from "../ui/card";
import { Badge } from "../ui/badge";
import { 
  Globe, Calendar, UserPlus, FolderKanban, CheckSquare, Network,
  Upload, Bell, FileCheck, CreditCard, RefreshCw, ArrowRight,
  MessageSquare, Settings, TrendingUp
} from "lucide-react";

export function EndToEndFlow() {
  return (
    <SectionLayout 
      title="Section 8: End-to-End Customer Journey"
      subtitle="Complete flow from visitor to ongoing customer support"
    >
      <div className="space-y-12">
        {/* Overview */}
        <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl p-8 border-2">
          <h2 className="text-3xl text-center mb-4">Complete Customer Journey</h2>
          <p className="text-center text-lg text-slate-600 mb-8 max-w-3xl mx-auto">
            Follow the complete path from initial website visit to ongoing customer support, 
            showing all touchpoints, systems, and handoffs.
          </p>
          <div className="grid grid-cols-4 gap-6">
            {[
              { phase: "Acquisition", steps: 3, color: "blue" },
              { phase: "Onboarding", steps: 4, color: "green" },
              { phase: "Execution", steps: 5, color: "purple" },
              { phase: "Support", steps: 2, color: "orange" },
            ].map((phase) => (
              <Card key={phase.phase} className="p-4 text-center">
                <div className="text-3xl mb-2">{phase.steps}</div>
                <div className="text-sm text-slate-600">{phase.phase} Steps</div>
              </Card>
            ))}
          </div>
        </div>

        {/* Horizontal Journey Flow */}
        <div className="bg-white rounded-xl p-8 border-2">
          <h2 className="text-2xl text-slate-900 mb-8 text-center">Journey Timeline</h2>
          
          {/* Phase 1: Acquisition */}
          <div className="mb-12">
            <div className="flex items-center gap-3 mb-6">
              <Badge className="bg-blue-600">Phase 1</Badge>
              <h3 className="text-xl">Acquisition (Website)</h3>
              <div className="flex-1 h-px bg-slate-200" />
              <span className="text-sm text-slate-500">Duration: ~30 minutes</span>
            </div>
            
            <div className="flex items-start gap-4 overflow-x-auto pb-4">
              {/* Step 1 */}
              <Card className="p-6 border-2 border-blue-300 bg-blue-50 min-w-[280px]">
                <div className="flex items-center gap-3 mb-4">
                  <div className="bg-blue-600 w-12 h-12 rounded-lg flex items-center justify-center">
                    <Globe className="size-6 text-white" />
                  </div>
                  <div>
                    <Badge variant="outline" className="mb-1">Step 1</Badge>
                    <h4 className="text-lg">Visitor Lands</h4>
                  </div>
                </div>
                <ul className="space-y-2 text-sm text-slate-600">
                  <li>• Arrives at landing page</li>
                  <li>• Reads value proposition</li>
                  <li>• Explores services</li>
                </ul>
                <div className="mt-4 p-2 bg-white rounded text-xs">
                  <strong>System:</strong> Marketing Website
                </div>
              </Card>

              <div className="flex items-center justify-center pt-16">
                <ArrowRight className="size-6 text-blue-500" />
              </div>

              {/* Step 2 */}
              <Card className="p-6 border-2 border-blue-300 bg-blue-50 min-w-[280px]">
                <div className="flex items-center gap-3 mb-4">
                  <div className="bg-blue-600 w-12 h-12 rounded-lg flex items-center justify-center">
                    <MessageSquare className="size-6 text-white" />
                  </div>
                  <div>
                    <Badge variant="outline" className="mb-1">Step 2</Badge>
                    <h4 className="text-lg">Shows Interest</h4>
                  </div>
                </div>
                <ul className="space-y-2 text-sm text-slate-600">
                  <li>• Clicks "Book a Call"</li>
                  <li>• Reviews pricing</li>
                  <li>• Checks how it works</li>
                </ul>
                <div className="mt-4 p-2 bg-white rounded text-xs">
                  <strong>Action:</strong> User engagement
                </div>
              </Card>

              <div className="flex items-center justify-center pt-16">
                <ArrowRight className="size-6 text-blue-500" />
              </div>

              {/* Step 3 */}
              <Card className="p-6 border-2 border-blue-300 bg-blue-50 min-w-[280px]">
                <div className="flex items-center gap-3 mb-4">
                  <div className="bg-blue-600 w-12 h-12 rounded-lg flex items-center justify-center">
                    <Calendar className="size-6 text-white" />
                  </div>
                  <div>
                    <Badge variant="outline" className="mb-1">Step 3</Badge>
                    <h4 className="text-lg">Books Call</h4>
                  </div>
                </div>
                <ul className="space-y-2 text-sm text-slate-600">
                  <li>• Fills contact form</li>
                  <li>• Selects time slot</li>
                  <li>• Receives confirmation</li>
                </ul>
                <div className="mt-4 p-2 bg-white rounded text-xs">
                  <strong>Output:</strong> Lead captured
                </div>
              </Card>
            </div>
          </div>

          {/* Transition */}
          <div className="flex items-center gap-4 my-8">
            <div className="flex-1 h-px bg-gradient-to-r from-blue-500 to-green-500" />
            <Badge className="bg-gradient-to-r from-blue-500 to-green-500">Handoff to Admin</Badge>
            <div className="flex-1 h-px bg-gradient-to-r from-blue-500 to-green-500" />
          </div>

          {/* Phase 2: Onboarding */}
          <div className="mb-12">
            <div className="flex items-center gap-3 mb-6">
              <Badge className="bg-green-600">Phase 2</Badge>
              <h3 className="text-xl">Onboarding (Admin Panel)</h3>
              <div className="flex-1 h-px bg-slate-200" />
              <span className="text-sm text-slate-500">Duration: 1-2 days</span>
            </div>
            
            <div className="flex items-start gap-4 overflow-x-auto pb-4">
              {/* Step 4 */}
              <Card className="p-6 border-2 border-green-300 bg-green-50 min-w-[280px]">
                <div className="flex items-center gap-3 mb-4">
                  <div className="bg-green-600 w-12 h-12 rounded-lg flex items-center justify-center">
                    <Bell className="size-6 text-white" />
                  </div>
                  <div>
                    <Badge variant="outline" className="mb-1">Step 4</Badge>
                    <h4 className="text-lg">Admin Notified</h4>
                  </div>
                </div>
                <ul className="space-y-2 text-sm text-slate-600">
                  <li>• Lead appears in system</li>
                  <li>• Admin reviews details</li>
                  <li>• Schedules discovery call</li>
                </ul>
                <div className="mt-4 p-2 bg-white rounded text-xs">
                  <strong>System:</strong> Admin Panel
                </div>
              </Card>

              <div className="flex items-center justify-center pt-16">
                <ArrowRight className="size-6 text-green-500" />
              </div>

              {/* Step 5 */}
              <Card className="p-6 border-2 border-green-300 bg-green-50 min-w-[280px]">
                <div className="flex items-center gap-3 mb-4">
                  <div className="bg-green-600 w-12 h-12 rounded-lg flex items-center justify-center">
                    <UserPlus className="size-6 text-white" />
                  </div>
                  <div>
                    <Badge variant="outline" className="mb-1">Step 5</Badge>
                    <h4 className="text-lg">Client Created</h4>
                  </div>
                </div>
                <ul className="space-y-2 text-sm text-slate-600">
                  <li>• Call completed</li>
                  <li>• Client account created</li>
                  <li>• Welcome email sent</li>
                </ul>
                <div className="mt-4 p-2 bg-white rounded text-xs">
                  <strong>Action:</strong> Account provisioning
                </div>
              </Card>

              <div className="flex items-center justify-center pt-16">
                <ArrowRight className="size-6 text-green-500" />
              </div>

              {/* Step 6 */}
              <Card className="p-6 border-2 border-green-300 bg-green-50 min-w-[280px]">
                <div className="flex items-center gap-3 mb-4">
                  <div className="bg-green-600 w-12 h-12 rounded-lg flex items-center justify-center">
                    <FolderKanban className="size-6 text-white" />
                  </div>
                  <div>
                    <Badge variant="outline" className="mb-1">Step 6</Badge>
                    <h4 className="text-lg">Project Created</h4>
                  </div>
                </div>
                <ul className="space-y-2 text-sm text-slate-600">
                  <li>• Service package selected</li>
                  <li>• Project initialized</li>
                  <li>• Timeline established</li>
                </ul>
                <div className="mt-4 p-2 bg-white rounded text-xs">
                  <strong>Output:</strong> Project setup
                </div>
              </Card>

              <div className="flex items-center justify-center pt-16">
                <ArrowRight className="size-6 text-green-500" />
              </div>

              {/* Step 7 */}
              <Card className="p-6 border-2 border-green-300 bg-green-50 min-w-[280px]">
                <div className="flex items-center gap-3 mb-4">
                  <div className="bg-green-600 w-12 h-12 rounded-lg flex items-center justify-center">
                    <CheckSquare className="size-6 text-white" />
                  </div>
                  <div>
                    <Badge variant="outline" className="mb-1">Step 7</Badge>
                    <h4 className="text-lg">Tasks Generated</h4>
                  </div>
                </div>
                <ul className="space-y-2 text-sm text-slate-600">
                  <li>• Tasks auto-created</li>
                  <li>• Workflows triggered</li>
                  <li>• Client can view progress</li>
                </ul>
                <div className="mt-4 p-2 bg-white rounded text-xs">
                  <strong>System:</strong> Task automation
                </div>
              </Card>
            </div>
          </div>

          {/* Transition */}
          <div className="flex items-center gap-4 my-8">
            <div className="flex-1 h-px bg-gradient-to-r from-green-500 to-purple-500" />
            <Badge className="bg-gradient-to-r from-green-500 to-purple-500">Work Distribution</Badge>
            <div className="flex-1 h-px bg-gradient-to-r from-green-500 to-purple-500" />
          </div>

          {/* Phase 3: Execution */}
          <div className="mb-12">
            <div className="flex items-center gap-3 mb-6">
              <Badge className="bg-purple-600">Phase 3</Badge>
              <h3 className="text-xl">Execution (Vendor Panel + Client Portal)</h3>
              <div className="flex-1 h-px bg-slate-200" />
              <span className="text-sm text-slate-500">Duration: 2-4 weeks</span>
            </div>
            
            <div className="flex items-start gap-4 overflow-x-auto pb-4">
              {/* Step 8 */}
              <Card className="p-6 border-2 border-purple-300 bg-purple-50 min-w-[280px]">
                <div className="flex items-center gap-3 mb-4">
                  <div className="bg-purple-600 w-12 h-12 rounded-lg flex items-center justify-center">
                    <Network className="size-6 text-white" />
                  </div>
                  <div>
                    <Badge variant="outline" className="mb-1">Step 8</Badge>
                    <h4 className="text-lg">Vendors Assigned</h4>
                  </div>
                </div>
                <ul className="space-y-2 text-sm text-slate-600">
                  <li>• Tasks distributed</li>
                  <li>• Vendors notified</li>
                  <li>• Work begins</li>
                </ul>
                <div className="mt-4 p-2 bg-white rounded text-xs">
                  <strong>System:</strong> Vendor Panel
                </div>
              </Card>

              <div className="flex items-center justify-center pt-16">
                <ArrowRight className="size-6 text-purple-500" />
              </div>

              {/* Step 9 */}
              <Card className="p-6 border-2 border-purple-300 bg-purple-50 min-w-[280px]">
                <div className="flex items-center gap-3 mb-4">
                  <div className="bg-purple-600 w-12 h-12 rounded-lg flex items-center justify-center">
                    <Settings className="size-6 text-white" />
                  </div>
                  <div>
                    <Badge variant="outline" className="mb-1">Step 9</Badge>
                    <h4 className="text-lg">Work Execution</h4>
                  </div>
                </div>
                <ul className="space-y-2 text-sm text-slate-600">
                  <li>• Vendors complete tasks</li>
                  <li>• Status updates posted</li>
                  <li>• Client sees progress</li>
                </ul>
                <div className="mt-4 p-2 bg-white rounded text-xs">
                  <strong>Visibility:</strong> Client Portal
                </div>
              </Card>

              <div className="flex items-center justify-center pt-16">
                <ArrowRight className="size-6 text-purple-500" />
              </div>

              {/* Step 10 */}
              <Card className="p-6 border-2 border-purple-300 bg-purple-50 min-w-[280px]">
                <div className="flex items-center gap-3 mb-4">
                  <div className="bg-purple-600 w-12 h-12 rounded-lg flex items-center justify-center">
                    <Upload className="size-6 text-white" />
                  </div>
                  <div>
                    <Badge variant="outline" className="mb-1">Step 10</Badge>
                    <h4 className="text-lg">Deliverables</h4>
                  </div>
                </div>
                <ul className="space-y-2 text-sm text-slate-600">
                  <li>• Files uploaded</li>
                  <li>• Admin reviews</li>
                  <li>• Client notified</li>
                </ul>
                <div className="mt-4 p-2 bg-white rounded text-xs">
                  <strong>Action:</strong> Quality control
                </div>
              </Card>

              <div className="flex items-center justify-center pt-16">
                <ArrowRight className="size-6 text-purple-500" />
              </div>

              {/* Step 11 */}
              <Card className="p-6 border-2 border-purple-300 bg-purple-50 min-w-[280px]">
                <div className="flex items-center gap-3 mb-4">
                  <div className="bg-purple-600 w-12 h-12 rounded-lg flex items-center justify-center">
                    <Bell className="size-6 text-white" />
                  </div>
                  <div>
                    <Badge variant="outline" className="mb-1">Step 11</Badge>
                    <h4 className="text-lg">Updates Flow</h4>
                  </div>
                </div>
                <ul className="space-y-2 text-sm text-slate-600">
                  <li>• Client receives updates</li>
                  <li>• Downloads documents</li>
                  <li>• Provides feedback</li>
                </ul>
                <div className="mt-4 p-2 bg-white rounded text-xs">
                  <strong>Channel:</strong> Messages + Email
                </div>
              </Card>

              <div className="flex items-center justify-center pt-16">
                <ArrowRight className="size-6 text-purple-500" />
              </div>

              {/* Step 12 */}
              <Card className="p-6 border-2 border-purple-300 bg-purple-50 min-w-[280px]">
                <div className="flex items-center gap-3 mb-4">
                  <div className="bg-purple-600 w-12 h-12 rounded-lg flex items-center justify-center">
                    <FileCheck className="size-6 text-white" />
                  </div>
                  <div>
                    <Badge variant="outline" className="mb-1">Step 12</Badge>
                    <h4 className="text-lg">Completion</h4>
                  </div>
                </div>
                <ul className="space-y-2 text-sm text-slate-600">
                  <li>• All tasks completed</li>
                  <li>• Project marked done</li>
                  <li>• Success notification</li>
                </ul>
                <div className="mt-4 p-2 bg-white rounded text-xs">
                  <strong>Milestone:</strong> Project complete
                </div>
              </Card>
            </div>
          </div>

          {/* Transition */}
          <div className="flex items-center gap-4 my-8">
            <div className="flex-1 h-px bg-gradient-to-r from-purple-500 to-orange-500" />
            <Badge className="bg-gradient-to-r from-purple-500 to-orange-500">Post-Delivery</Badge>
            <div className="flex-1 h-px bg-gradient-to-r from-purple-500 to-orange-500" />
          </div>

          {/* Phase 4: Ongoing Support */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <Badge className="bg-orange-600">Phase 4</Badge>
              <h3 className="text-xl">Ongoing Support</h3>
              <div className="flex-1 h-px bg-slate-200" />
              <span className="text-sm text-slate-500">Duration: Continuous</span>
            </div>
            
            <div className="flex items-start gap-4 overflow-x-auto pb-4">
              {/* Step 13 */}
              <Card className="p-6 border-2 border-orange-300 bg-orange-50 min-w-[280px]">
                <div className="flex items-center gap-3 mb-4">
                  <div className="bg-orange-600 w-12 h-12 rounded-lg flex items-center justify-center">
                    <CreditCard className="size-6 text-white" />
                  </div>
                  <div>
                    <Badge variant="outline" className="mb-1">Step 13</Badge>
                    <h4 className="text-lg">Billing</h4>
                  </div>
                </div>
                <ul className="space-y-2 text-sm text-slate-600">
                  <li>• Invoice generated</li>
                  <li>• Payment processed</li>
                  <li>• Receipt sent</li>
                </ul>
                <div className="mt-4 p-2 bg-white rounded text-xs">
                  <strong>System:</strong> Billing module
                </div>
              </Card>

              <div className="flex items-center justify-center pt-16">
                <ArrowRight className="size-6 text-orange-500" />
              </div>

              {/* Step 14 */}
              <Card className="p-6 border-2 border-orange-300 bg-orange-50 min-w-[280px]">
                <div className="flex items-center gap-3 mb-4">
                  <div className="bg-orange-600 w-12 h-12 rounded-lg flex items-center justify-center">
                    <RefreshCw className="size-6 text-white" />
                  </div>
                  <div>
                    <Badge variant="outline" className="mb-1">Step 14</Badge>
                    <h4 className="text-lg">Ongoing Support</h4>
                  </div>
                </div>
                <ul className="space-y-2 text-sm text-slate-600">
                  <li>• Subscription continues</li>
                  <li>• New projects created</li>
                  <li>• Cycle repeats</li>
                </ul>
                <div className="mt-4 p-2 bg-white rounded text-xs">
                  <strong>Status:</strong> Active customer
                </div>
              </Card>
            </div>
          </div>
        </div>

        {/* System Touchpoint Map */}
        <div className="bg-white rounded-xl p-8 border-2">
          <h2 className="text-2xl text-slate-900 mb-6">System Touchpoints Across Journey</h2>
          
          <div className="grid grid-cols-4 gap-6">
            {[
              { 
                system: "Marketing Website", 
                phases: ["Acquisition"], 
                interactions: 3,
                color: "blue"
              },
              { 
                system: "Admin Panel", 
                phases: ["Onboarding", "Execution", "Support"], 
                interactions: 8,
                color: "purple"
              },
              { 
                system: "Client Portal", 
                phases: ["Execution", "Support"], 
                interactions: 5,
                color: "green"
              },
              { 
                system: "Vendor Panel", 
                phases: ["Execution"], 
                interactions: 4,
                color: "orange"
              },
            ].map((system) => (
              <Card key={system.system} className="p-6">
                <h3 className="text-lg mb-4">{system.system}</h3>
                <div className="space-y-3">
                  <div>
                    <div className="text-sm text-slate-600 mb-1">Active Phases</div>
                    <div className="flex flex-wrap gap-1">
                      {system.phases.map((phase) => (
                        <Badge key={phase} variant="secondary" className="text-xs">
                          {phase}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  <div>
                    <div className="text-sm text-slate-600 mb-1">Touchpoints</div>
                    <div className="text-2xl">{system.interactions}</div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Key Metrics */}
        <div className="bg-white rounded-xl p-8 border-2">
          <h2 className="text-2xl text-slate-900 mb-6">Journey Metrics & KPIs</h2>
          
          <div className="grid grid-cols-3 gap-6">
            {[
              { 
                metric: "Avg. Time to Onboard", 
                value: "2.5 days", 
                description: "From lead capture to project start",
                icon: Calendar
              },
              { 
                metric: "Project Completion Rate", 
                value: "96%", 
                description: "Successfully delivered projects",
                icon: FileCheck
              },
              { 
                metric: "Customer Retention", 
                value: "89%", 
                description: "Clients with ongoing subscriptions",
                icon: TrendingUp
              },
              { 
                metric: "Avg. Response Time", 
                value: "< 4 hours", 
                description: "Admin to client communication",
                icon: MessageSquare
              },
              { 
                metric: "Vendor Completion Time", 
                value: "18 days", 
                description: "Average task completion duration",
                icon: CheckSquare
              },
              { 
                metric: "Client Satisfaction", 
                value: "4.8/5.0", 
                description: "Based on post-project surveys",
                icon: TrendingUp
              },
            ].map((item) => (
              <Card key={item.metric} className="p-6">
                <div className="flex items-start gap-3 mb-4">
                  <div className="bg-indigo-100 p-2 rounded-lg">
                    <item.icon className="size-5 text-indigo-600" />
                  </div>
                  <div>
                    <div className="text-sm text-slate-600">{item.metric}</div>
                    <div className="text-2xl">{item.value}</div>
                  </div>
                </div>
                <p className="text-xs text-slate-500">{item.description}</p>
              </Card>
            ))}
          </div>
        </div>

        {/* Journey Summary */}
        <div className="bg-gradient-to-br from-indigo-600 to-purple-600 text-white rounded-xl p-8">
          <h2 className="text-3xl mb-6 text-center">Journey Summary</h2>
          <div className="grid grid-cols-4 gap-6 mb-8">
            {[
              { label: "Total Touchpoints", value: "14" },
              { label: "Systems Involved", value: "4" },
              { label: "Average Duration", value: "3-4 weeks" },
              { label: "Success Rate", value: "96%" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-4xl mb-2 opacity-90">{stat.value}</div>
                <div className="text-sm opacity-75">{stat.label}</div>
              </div>
            ))}
          </div>
          <p className="text-center text-lg opacity-90">
            From first website visit to ongoing customer success, Nexora OS provides a seamless, 
            connected experience across all touchpoints.
          </p>
        </div>
      </div>
    </SectionLayout>
  );
}
