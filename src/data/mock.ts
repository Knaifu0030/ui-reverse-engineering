/** Mock data — replace with content transcribed from the reference site. */
export interface Project {
  id: string
  name: string
  owner: string
  status: 'Active' | 'Paused' | 'Done'
  progress: number
  updated: string
}

export const stats = [
  { label: 'Total Revenue', value: '$45,231', change: '+20.1%', up: true },
  { label: 'Active Users', value: '2,350', change: '+12.4%', up: true },
  { label: 'Open Tickets', value: '128', change: '-4.3%', up: false },
  { label: 'Conversion', value: '3.6%', change: '+0.8%', up: true },
]

export const projects: Project[] = [
  { id: 'p1', name: 'Website Redesign', owner: 'Asha Rao', status: 'Active', progress: 72, updated: '2h ago' },
  { id: 'p2', name: 'Mobile App', owner: 'Karan Mehta', status: 'Paused', progress: 35, updated: '1d ago' },
  { id: 'p3', name: 'Analytics Pipeline', owner: 'Divya Iyer', status: 'Active', progress: 54, updated: '3d ago' },
  { id: 'p4', name: 'Onboarding Flow', owner: 'Rahul Nair', status: 'Done', progress: 100, updated: '1w ago' },
]
