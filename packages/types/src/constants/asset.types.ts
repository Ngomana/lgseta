// types/asset.types.ts
export const ASSET_TYPES = {
  LAPTOP: 'Laptop',
  DESKTOP: 'Desktop', 
  MONITOR: 'Monitor',
  PRINTER: 'Printer',
  SERVER: 'Server',
  NETWORK_DEVICE: 'Network Device',
  OFFICE_EQUIPMENT: 'Office Equipment',
  OTHER: 'Other'
} as const;

export const ASSET_STATUSES = {
  ACTIVE: 'Active',
  RETIRED: 'Retired', 
  IN_REPAIR: 'In Repair',
  LOST: 'Lost',
  DISPOSED: 'Disposed'
} as const;

export const ASSET_STATUS_METADATA = {
  [ASSET_STATUSES.ACTIVE]: { 
    label: 'In-use', 
    color: 'default', 
    variant: 'default' as const 
  },
  [ASSET_STATUSES.RETIRED]: { 
    label: 'Retired', 
    color: 'secondary', 
    variant: 'secondary' as const 
  },
  [ASSET_STATUSES.IN_REPAIR]: { 
    label: 'In-repair', 
    color: 'destructive', 
    variant: 'destructive' as const 
  },
  [ASSET_STATUSES.LOST]: { 
    label: 'Lost', 
    color: 'destructive', 
    variant: 'destructive' as const 
  },
  [ASSET_STATUSES.DISPOSED]: { 
    label: 'Disposed', 
    color: 'destructive', 
    variant: 'destructive' as const 
  }
} as const;

// Asset DTOs
export interface FetchAssetDetails {
  id: number;
  assetTag: string;
  assetType: keyof typeof ASSET_TYPES;
  make?: string;
  model?: string;
  serialNumber?: string;
  assignedTo?: number;
  assignedUser?: {
    id: number;
    name: string;
    email: string;
    avatar?: string;
  };
  location?: string;
  purchaseDate?: string;
  purchaseCost?: string;
  warrantyExpiry?: string;
  status: keyof typeof ASSET_STATUSES;
  createdAt: string;
  updatedAt: string;
  createdBy: number;
  updatedBy: number;
}

export interface CreateAssetRequest {
  assetTag: string;
  assetType: keyof typeof ASSET_TYPES;
  make?: string;
  model?: string;
  serialNumber?: string;
  assignedTo?: number;
  location?: string;
  purchaseDate?: string;
  purchaseCost?: string;
  warrantyExpiry?: string;
  status?: keyof typeof ASSET_STATUSES;
}

export interface UpdateAssetRequest extends Partial<CreateAssetRequest> {
  id: number;
}

export interface AssignAssetRequest {
  assetId: number;
  assignedTo: number;
}

export interface AssetStatsResponse {
  laptop: number;
  desktop: number;
  monitor: number;
  printer: number;
  server: number;
  networkDevice: number;
  officeEquipment: number;
  other: number;
  total: number;
}