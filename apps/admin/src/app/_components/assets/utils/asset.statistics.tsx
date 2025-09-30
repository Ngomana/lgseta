'use client';

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@athlon/ui';
import { 
  LaptopIcon, 
  SmartphoneIcon, 
  PrinterIcon, 
  ServerIcon,
  MonitorIcon,
  WifiIcon,
  BuildingIcon,
  PackageIcon
} from 'lucide-react';
import { apiClient } from '../../providers.tanstack';
import { ASSET_TYPES } from '@athlon/types';

const ASSET_TYPE_ICONS = {
  [ASSET_TYPES.LAPTOP]: LaptopIcon,
  [ASSET_TYPES.DESKTOP]: ServerIcon,
  [ASSET_TYPES.MONITOR]: MonitorIcon,
  [ASSET_TYPES.PRINTER]: PrinterIcon,
  [ASSET_TYPES.SERVER]: ServerIcon,
  [ASSET_TYPES.NETWORK_DEVICE]: WifiIcon,
  [ASSET_TYPES.OFFICE_EQUIPMENT]: BuildingIcon,
  [ASSET_TYPES.OTHER]: PackageIcon
};

export function AssetStatistics() {
  const { data: statsResponse, isLoading } = apiClient.asset.fetchAllAssets.useQuery();
  const stats = statsResponse?.data;

  const statItems = [
    { key: 'laptop', label: 'Laptops', icon: LaptopIcon },
    { key: 'desktop', label: 'Desktops', icon: ServerIcon },
    { key: 'monitor', label: 'Monitors', icon: MonitorIcon },
    { key: 'printer', label: 'Printers', icon: PrinterIcon },
    { key: 'server', label: 'Servers', icon: ServerIcon },
    { key: 'networkDevice', label: 'Network Devices', icon: WifiIcon },
    { key: 'officeEquipment', label: 'Office Equipment', icon: BuildingIcon },
    { key: 'other', label: 'Other Assets', icon: PackageIcon }
  ];

  if (isLoading) {
    return (
      <div className="grid gap-4 md:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <Card key={i}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                <div className="h-4 w-16 bg-slate-200 dark:bg-muted rounded animate-pulse" />
              </CardTitle>
              <div className="h-4 w-4 bg-slate-200 dark:bg-muted rounded animate-pulse" />
            </CardHeader>
            <CardContent>
              <div className="h-8 w-8 bg-slate-200 dark:bg-muted rounded animate-pulse" />
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  return (
    <div className="grid gap-4 md:grid-cols-4">
      {statItems.slice(0, 4).map(({ key, label, icon: Icon }) => (
        <Card key={key}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-slate-900 dark:text-white">
              {label}
            </CardTitle>
            <Icon className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-slate-900 dark:text-white">
             
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}