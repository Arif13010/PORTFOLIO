export interface CpuPart {
  id: string;
  name: string;
  socket: "AM5" | "AM4" | "LGA1700";
  ddr: "DDR5" | "DDR4";
  tdpW: number;
  priceUsd: number;
}

export interface MotherboardPart {
  id: string;
  name: string;
  socket: "AM5" | "AM4" | "LGA1700";
  ddr: "DDR5" | "DDR4";
  priceUsd: number;
}

export interface GpuPart {
  id: string;
  name: string;
  lengthMm: number;
  tdpW: number;
  priceUsd: number;
}

export interface ChassisPart {
  id: string;
  name: string;
  maxGpuMm: number;
  priceUsd: number;
}

export interface PsuPart {
  id: string;
  name: string;
  wattageW: number;
  priceUsd: number;
}

export interface RigforgeSelection {
  cpuId: string;
  motherboardId: string;
  gpuId: string;
  chassisId: string;
  psuId: string;
}

export interface RuleResult {
  id: "socket" | "ddr" | "clearance" | "psu";
  label: string;
  ok: boolean;
  detail: string;
}

export interface RigforgeEvaluation {
  ok: boolean;
  passingCount: number;
  totalChecks: number;
  estimatedNominalW: number;
  requiredTransientW: number;
  gpuMarginMm: number;
  psuMarginW: number;
  totalUsd: number;
  totalInr: number;
  checks: {
    socket: RuleResult;
    ddr: RuleResult;
    clearance: RuleResult;
    psu: RuleResult;
  };
}

export const USD_TO_INR_RATE = 85;
export const BASE_SYSTEM_OVERHEAD_W = 110;
export const TRANSIENT_MULTIPLIER = 1.2;

export const CPUS: readonly CpuPart[] = [
  {
    id: "ryzen-7800x3d",
    name: "Ryzen 7 7800X3D (AM5 · DDR5)",
    socket: "AM5",
    ddr: "DDR5",
    tdpW: 120,
    priceUsd: 399,
  },
  {
    id: "ryzen-5600x",
    name: "Ryzen 5 5600X (AM4 · DDR4)",
    socket: "AM4",
    ddr: "DDR4",
    tdpW: 65,
    priceUsd: 135,
  },
  {
    id: "core-i5-14600k",
    name: "Core i5-14600K (LGA1700 · DDR5)",
    socket: "LGA1700",
    ddr: "DDR5",
    tdpW: 125,
    priceUsd: 265,
  },
];

export const MOTHERBOARDS: readonly MotherboardPart[] = [
  {
    id: "b650-tomahawk",
    name: "MSI B650 Tomahawk (AM5 · DDR5)",
    socket: "AM5",
    ddr: "DDR5",
    priceUsd: 199,
  },
  {
    id: "b550-pro",
    name: "MSI B550-A Pro (AM4 · DDR4)",
    socket: "AM4",
    ddr: "DDR4",
    priceUsd: 129,
  },
];

export const GPUS: readonly GpuPart[] = [
  {
    id: "rtx-4070-super",
    name: "RTX 4070 Super (305 mm · 220 W)",
    lengthMm: 305,
    tdpW: 220,
    priceUsd: 599,
  },
  {
    id: "rtx-4090",
    name: "RTX 4090 Trio (342 mm · 450 W)",
    lengthMm: 342,
    tdpW: 450,
    priceUsd: 1599,
  },
];

export const CHASSIS_LIST: readonly ChassisPart[] = [
  {
    id: "terra-compact",
    name: "Compact ATX (330 mm max GPU)",
    maxGpuMm: 330,
    priceUsd: 110,
  },
  {
    id: "nzxt-h5-flow",
    name: "ATX Airflow Tower (365 mm max GPU)",
    maxGpuMm: 365,
    priceUsd: 95,
  },
];

export const PSUS: readonly PsuPart[] = [
  {
    id: "corsair-rm850e",
    name: "850 W 80+ Gold ATX 3.0",
    wattageW: 850,
    priceUsd: 129,
  },
  {
    id: "cx650-bronze",
    name: "650 W 80+ Bronze",
    wattageW: 650,
    priceUsd: 69,
  },
];

export const DEFAULT_VALID_SELECTION: RigforgeSelection = {
  cpuId: "ryzen-7800x3d",
  motherboardId: "b650-tomahawk",
  gpuId: "rtx-4070-super",
  chassisId: "terra-compact",
  psuId: "corsair-rm850e",
};

export const CONFLICT_PRESET_SELECTION: RigforgeSelection = {
  cpuId: "ryzen-7800x3d",
  motherboardId: "b550-pro",
  gpuId: "rtx-4090",
  chassisId: "terra-compact",
  psuId: "cx650-bronze",
};

export function evaluateRigforgeBuild(
  selection: RigforgeSelection
): RigforgeEvaluation {
  const cpu = CPUS.find((item) => item.id === selection.cpuId) || CPUS[0];
  const motherboard =
    MOTHERBOARDS.find((item) => item.id === selection.motherboardId) ||
    MOTHERBOARDS[0];
  const gpu = GPUS.find((item) => item.id === selection.gpuId) || GPUS[0];
  const chassis =
    CHASSIS_LIST.find((item) => item.id === selection.chassisId) ||
    CHASSIS_LIST[0];
  const psu = PSUS.find((item) => item.id === selection.psuId) || PSUS[0];

  const socketOk = cpu.socket === motherboard.socket;
  const ddrOk = cpu.ddr === motherboard.ddr;

  const gpuMarginMm = chassis.maxGpuMm - gpu.lengthMm;
  const clearanceOk = gpuMarginMm >= 0;

  const estimatedNominalW = cpu.tdpW + gpu.tdpW + BASE_SYSTEM_OVERHEAD_W;
  const requiredTransientW = Math.round(
    estimatedNominalW * TRANSIENT_MULTIPLIER
  );
  const psuMarginW = psu.wattageW - requiredTransientW;
  const psuOk = psuMarginW >= 0;

  const totalUsd =
    cpu.priceUsd +
    motherboard.priceUsd +
    gpu.priceUsd +
    chassis.priceUsd +
    psu.priceUsd;
  const totalInr = totalUsd * USD_TO_INR_RATE;

  const checks: RigforgeEvaluation["checks"] = {
    socket: {
      id: "socket",
      label: "Socket",
      ok: socketOk,
      detail: socketOk
        ? `${cpu.socket} CPU matches ${motherboard.socket} board`
        : `${cpu.socket} CPU incompatible with ${motherboard.socket} board`,
    },
    ddr: {
      id: "ddr",
      label: "Memory (DDR)",
      ok: ddrOk,
      detail: ddrOk
        ? `${cpu.ddr} IMC matches ${motherboard.ddr} DIMM slots`
        : `${cpu.ddr} CPU cannot run on ${motherboard.ddr} slots`,
    },
    clearance: {
      id: "clearance",
      label: "GPU Clearance",
      ok: clearanceOk,
      detail: clearanceOk
        ? `${gpu.lengthMm} mm GPU fits ${chassis.maxGpuMm} mm chassis (+${gpuMarginMm} mm margin)`
        : `${gpu.lengthMm} mm GPU exceeds ${chassis.maxGpuMm} mm chassis by ${Math.abs(gpuMarginMm)} mm`,
    },
    psu: {
      id: "psu",
      label: "Transient PSU",
      ok: psuOk,
      detail: psuOk
        ? `${psu.wattageW} W PSU covers ${requiredTransientW} W transient peak (+${psuMarginW} W)`
        : `${psu.wattageW} W PSU undersized for ${requiredTransientW} W peak (${psuMarginW} W)`,
    },
  };

  const passingCount = Object.values(checks).filter((c) => c.ok).length;

  return {
    ok: passingCount === 4,
    passingCount,
    totalChecks: 4,
    estimatedNominalW,
    requiredTransientW,
    gpuMarginMm,
    psuMarginW,
    totalUsd,
    totalInr,
    checks,
  };
}

export function formatRigforgeTotal(
  evaluation: Pick<RigforgeEvaluation, "totalUsd" | "totalInr">,
  currency: "INR" | "USD"
): string {
  return currency === "INR"
    ? `₹${evaluation.totalInr.toLocaleString("en-IN")}`
    : `$${evaluation.totalUsd.toLocaleString("en-US")}`;
}
