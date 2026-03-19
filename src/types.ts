// ---------- OS ----------
export interface OsInfo {
  platform: string;
  type: string;
  release: string;
  arch: string;
  hostname: string;
}

// ---------- Uptime ----------
export interface UptimeInfo {
  seconds: number;
  formatted: string;
}

// ---------- CPU ----------
export interface CpuInfo {
  model: string;
  cores: number;
  speed: number;
  idlePercent: number;
  usagePercent: number;
}

// ---------- Memory ----------
export interface MemoryInfo {
  totalGB: number;
  usedGB: number;
  freeGB: number;
  usagePercent: number;
}

// ---------- Disk ----------
export interface DiskInfo {
  drive: string;
  totalGB: number;
  freeGB: number;
  usedGB: number;
  usagePercent: number;
}

// ---------- Network ----------
export interface NetworkInterface {
  name: string;
  address: string;
  family: string;
  mac: string;
}

// ---------- Root payload ----------
export interface SystemInfo {
  timestamp: string;
  os: OsInfo;
  uptime: UptimeInfo;
  cpu: CpuInfo;
  memory: MemoryInfo;
  monitors: number | string;
  network: NetworkInterface[];
  disk: DiskInfo[];
  loadAverage: number[];
}

// ---------- Alert system ----------
export interface AlertThresholds {
  cpuWarning: number;
  cpuCritical: number;
  memWarning: number;
  memCritical: number;
  diskWarning: number;
  diskCritical: number;
}

export interface AlertItem {
  id: number;
  type: "warning" | "critical";
  message: string;
  timestamp: number;
}

// ---------- History ----------
export interface SystemHistory {
  cpuHistory: number[];
  memHistory: number[];
}
