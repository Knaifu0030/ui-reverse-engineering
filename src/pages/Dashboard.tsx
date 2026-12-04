import { useMemo, useState } from 'react'
import { ArrowDownRight, ArrowUpRight, FolderKanban, MoreHorizontal, Plus, Search, Trash2 } from 'lucide-react'
import { PageHeader } from '@/components/layout/PageHeader'
import { Badge, Button, Card, CardHeader, CardTitle, Dropdown, EmptyState, Input, Modal, Table, Tabs, useToast } from '@/components/ui'
import { projects as seed, stats, type Project } from '@/data/mock'
import { useLocalState } from '@/lib/useLocalState'
import { cn } from '@/lib/cn'

type Filter = 'All' | Project['status']
const statusTone = { Active: 'success', Paused: 'warning', Done: 'neutral' } as const

/** Example dashboard demonstrating the reusable patterns: stats, filter tabs, search, table, modal CRUD, toasts. */
export default function Dashboard() {
  const toast = useToast()
  const [projects, setProjects] = useLocalState<Project[]>('projects', seed)
  const [filter, setFilter] = useState<Filter>('All')
  const [query, setQuery] = useState('')
  const [modal, setModal] = useState(false)
  const [name, setName] = useState('')

  const visible = useMemo(
    () =>
      projects.filter(
        (p) => (filter === 'All' || p.status === filter) && p.name.toLowerCase().includes(query.toLowerCase()),
      ),
    [projects, filter, query],
  )

  const create = () => {
    if (!name.trim()) return
    setProjects((ps) => [
      { id: crypto.randomUUID(), name: name.trim(), owner: 'You', status: 'Active', progress: 0, updated: 'just now' },
      ...ps,
    ])
    setName('')
    setModal(false)
    toast('Project created')
  }

  const del = (id: string) => {
    setProjects((ps) => ps.filter((p) => p.id !== id))
    toast('Project deleted', 'info')
  }

  return (
    <>
      <PageHeader
        title="Dashboard"
        description="Overview of your workspace"
        actions={<Button leftIcon={<Plus className="size-4" />} onClick={() => setModal(true)}>New project</Button>}
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((s) => (
          <Card key={s.label} className="p-5">
            <p className="text-sm text-muted">{s.label}</p>
            <p className="mt-2 text-2xl font-bold">{s.value}</p>
            <p className={cn('mt-1 flex items-center gap-1 text-xs font-medium', s.up ? 'text-success' : 'text-danger')}>
              {s.up ? <ArrowUpRight className="size-3.5" /> : <ArrowDownRight className="size-3.5" />}
              {s.change} from last month
            </p>
          </Card>
        ))}
      </div>

      <Card className="mt-6">
        <CardHeader className="flex-col items-stretch sm:flex-row sm:items-center">
          <CardTitle>Projects</CardTitle>
          <div className="w-full sm:w-64">
            <Input placeholder="Search projects…" leftIcon={<Search />} value={query} onChange={(e) => setQuery(e.target.value)} />
          </div>
        </CardHeader>
        <Tabs<Filter>
          className="px-5"
          value={filter}
          onChange={setFilter}
          tabs={(['All', 'Active', 'Paused', 'Done'] as Filter[]).map((f) => ({
            value: f,
            label: f,
            count: f === 'All' ? projects.length : projects.filter((p) => p.status === f).length,
          }))}
        />
        <Table
          rows={visible}
          rowKey={(p) => p.id}
          empty={<EmptyState icon={<FolderKanban />} title="No projects" description="Try a different filter or create a new project." />}
          columns={[
            { key: 'name', header: 'Name', render: (p) => <span className="font-medium">{p.name}</span> },
            { key: 'owner', header: 'Owner', render: (p) => p.owner },
            { key: 'status', header: 'Status', render: (p) => <Badge tone={statusTone[p.status]}>{p.status}</Badge> },
            {
              key: 'progress',
              header: 'Progress',
              render: (p) => (
                <div className="flex items-center gap-2">
                  <div className="h-2 w-24 overflow-hidden rounded-full bg-surface-2">
                    <div className="h-full rounded-full bg-primary" style={{ width: `${p.progress}%` }} />
                  </div>
                  <span className="text-xs text-muted">{p.progress}%</span>
                </div>
              ),
            },
            { key: 'updated', header: 'Updated', render: (p) => <span className="text-muted">{p.updated}</span> },
            {
              key: 'actions',
              header: '',
              className: 'text-right',
              render: (p) => (
                <Dropdown
                  trigger={<Button variant="ghost" size="icon" aria-label="Actions"><MoreHorizontal className="size-4" /></Button>}
                  items={[{ label: 'Delete', icon: <Trash2 />, danger: true, onClick: () => del(p.id) }]}
                />
              ),
            },
          ]}
        />
      </Card>

      <Modal
        open={modal}
        onClose={() => setModal(false)}
        title="New project"
        footer={
          <>
            <Button variant="outline" onClick={() => setModal(false)}>Cancel</Button>
            <Button onClick={create} disabled={!name.trim()}>Create</Button>
          </>
        }
      >
        <Input label="Project name" placeholder="e.g. Marketing site" value={name} onChange={(e) => setName(e.target.value)} autoFocus onKeyDown={(e) => e.key === 'Enter' && create()} />
      </Modal>
    </>
  )
}
