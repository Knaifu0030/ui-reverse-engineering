import { CircuitBoard, Cpu, Gpu, HardDrive, MemoryStick, PcCase, Zap, type LucideIcon } from 'lucide-react'

export interface PartOption {
  id: string
  name: string
  detail: string
  price: number
}

export interface PartStep {
  key: string
  label: string
  icon: LucideIcon
  options: PartOption[]
}

/** PC Builder steps. Each step needs exactly one choice; option order is good → better → best. */
export const partSteps: PartStep[] = [
  {
    key: 'cpu',
    label: 'Processor',
    icon: Cpu,
    options: [
      { id: 'cpu-6', name: 'Volt V5 · 6-core', detail: '4.6 GHz boost, great for 1080p gaming', price: 16999 },
      { id: 'cpu-8', name: 'Volt V7 · 8-core', detail: '5.0 GHz boost, streaming and editing', price: 28999 },
      { id: 'cpu-16', name: 'Volt V9 · 16-core', detail: '5.7 GHz boost, heavy creative work', price: 52999 },
    ],
  },
  {
    key: 'board',
    label: 'Motherboard',
    icon: CircuitBoard,
    options: [
      { id: 'board-b', name: 'Nimbus B-Series mATX', detail: 'Wi-Fi 6, 2× M.2', price: 11999 },
      { id: 'board-x', name: 'Nimbus X-Series ATX', detail: 'Wi-Fi 6E, 4× M.2, USB4', price: 21999 },
      { id: 'board-z', name: 'Nimbus Z-Series ATX', detail: 'Wi-Fi 7, 5× M.2, 10 GbE', price: 38999 },
    ],
  },
  {
    key: 'gpu',
    label: 'Graphics card',
    icon: Gpu,
    options: [
      { id: 'gpu-8', name: 'Onyx GX 60 · 8 GB', detail: 'Smooth 1080p at high settings', price: 32999 },
      { id: 'gpu-12', name: 'Onyx GX 70 · 12 GB', detail: '1440p at 144 Hz', price: 58999 },
      { id: 'gpu-24', name: 'Onyx GX 90 · 24 GB', detail: '4K with ray tracing', price: 149999 },
    ],
  },
  {
    key: 'ram',
    label: 'Memory',
    icon: MemoryStick,
    options: [
      { id: 'ram-16', name: '16 GB DDR5', detail: '2 × 8 GB, 5600 MHz', price: 5499 },
      { id: 'ram-32', name: '32 GB DDR5', detail: '2 × 16 GB, 6000 MHz', price: 10499 },
      { id: 'ram-64', name: '64 GB DDR5', detail: '2 × 32 GB, 6400 MHz', price: 21999 },
    ],
  },
  {
    key: 'storage',
    label: 'Storage',
    icon: HardDrive,
    options: [
      { id: 'ssd-500', name: '500 GB NVMe SSD', detail: '3,500 MB/s', price: 3999 },
      { id: 'ssd-1', name: '1 TB NVMe SSD', detail: '7,000 MB/s', price: 7499 },
      { id: 'ssd-2', name: '2 TB NVMe SSD', detail: '7,400 MB/s with heatsink', price: 14999 },
    ],
  },
  {
    key: 'case',
    label: 'Case',
    icon: PcCase,
    options: [
      { id: 'case-mini', name: 'Aeris Cube Mini', detail: 'Compact mesh, 2 fans', price: 5999 },
      { id: 'case-mid', name: 'Aeris Tower Glass', detail: 'Tempered glass, 4 RGB fans', price: 9999 },
      { id: 'case-full', name: 'Aeris Tower XL', detail: 'Dual chamber, 7 fans', price: 17999 },
    ],
  },
  {
    key: 'psu',
    label: 'Power supply',
    icon: Zap,
    options: [
      { id: 'psu-650', name: '650 W Bronze', detail: 'Semi-modular', price: 5499 },
      { id: 'psu-850', name: '850 W Gold', detail: 'Fully modular', price: 10999 },
      { id: 'psu-1200', name: '1200 W Platinum', detail: 'Fully modular, silent mode', price: 22999 },
    ],
  },
]

/** One-click builds: index of the option chosen at every step. */
export const presets = [
  { name: 'Starter', tier: 0, note: '1080p gaming' },
  { name: 'Creator', tier: 1, note: '1440p + editing' },
  { name: 'Ultimate', tier: 2, note: '4K, no compromises' },
]
