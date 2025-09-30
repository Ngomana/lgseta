'use client';

import React from 'react';
import { Badge, Avatar, AvatarFallback, AvatarImage, Button } from '@athlon/ui';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@athlon/ui';
import {
  LaptopIcon,
  SmartphoneIcon,
  PrinterIcon,
  ServerIcon,
  MonitorIcon,
  WifiIcon,
  BuildingIcon,
  PackageIcon,
  MoreHorizontalIcon,
} from 'lucide-react';
import { GetAssetDetails, ASSET_TYPES, ASSET_STATUS_METADATA } from '@athlon/types';
import { usePermissions } from '../../hooks/use.permission';

const ASSET_TYPE_ICONS = {
  [ASSET_TYPES.LAPTOP]: LaptopIcon,
  [ASSET_TYPES.DESKTOP]: ServerIcon,
  [ASSET_TYPES.MONITOR]: MonitorIcon,
  [ASSET_TYPES.PRINTER]: PrinterIcon,
  [ASSET_TYPES.SERVER]: ServerIcon,
  [ASSET_TYPES.NETWORK_DEVICE]: WifiIcon,
  [ASSET_TYPES.OFFICE_EQUIPMENT]: BuildingIcon,
  [ASSET_TYPES.OTHER]: PackageIcon
} as const;

interface AssetTableProps {
  assets: GetAssetDetails[];
  onAssetSelect: (assetId: number) => void;
  onEditAsset: (asset: GetAssetDetails) => void;
  onAssignAsset: (asset: GetAssetDetails) => void;
  onDeleteAsset: (asset: GetAssetDetails) => void;
}

export function AssetTable({
  assets,
  onAssetSelect,
  onEditAsset,
  onAssignAsset,
  onDeleteAsset
}: AssetTableProps) {
  const permissions = usePermissions();

  const getAssetIcon = (assetType: string) => {
    // Map database asset type values to ASSET_TYPES keys
    const assetTypeMap: Record<string, keyof typeof ASSET_TYPES> = {
      'Laptop': 'LAPTOP',
      'Desktop': 'DESKTOP',
      'Monitor': 'MONITOR',
      'Printer': 'PRINTER',
      'Server': 'SERVER',
      'Network Device': 'NETWORK_DEVICE',
      'Office Equipment': 'OFFICE_EQUIPMENT',
      'Other': 'OTHER'
    };

    const mappedType = assetTypeMap[assetType] || 'OTHER';
    const Icon = ASSET_TYPE_ICONS[ASSET_TYPES[mappedType]] || PackageIcon;
    return <Icon className="h-4 w-4" />;
  };

  const getStatusBadge = (status: string) => {
    // Map database status values to ASSET_STATUS_METADATA keys
    const statusMap: Record<string, keyof typeof ASSET_STATUS_METADATA> = {
      'ACTIVE': 'Active',
      'RETIRED': 'Retired',
      'IN_REPAIR': 'In Repair',
      'LOST': 'Lost',
      'DISPOSED': 'Disposed'
    };

    const mappedStatus = statusMap[status] || 'Active';
    const statusConfig = ASSET_STATUS_METADATA[mappedStatus];
    return (
      <Badge variant={statusConfig.variant}>
        {statusConfig.label}
      </Badge>
    );
  };

  return (
    <div className="rounded-md border dark:border-muted">
      <div className="overflow-x-auto">
        <table className="w-full divide-y divide-slate-200 dark:divide-muted">
          <thead className="bg-slate-50 dark:bg-muted/50">
            <tr>
              <th className="px-4 py-3 text-left text-sm font-medium text-slate-500 dark:text-white">
                Asset
              </th>
              <th className="px-4 py-3 text-left text-sm font-medium text-slate-500 dark:text-white">
                Type
              </th>
              <th className="px-4 py-3 text-left text-sm font-medium text-slate-500 dark:text-white">
                Asset Tag
              </th>
              <th className="px-4 py-3 text-left text-sm font-medium text-slate-500 dark:text-white">
                Serial Number
              </th>
              <th className="px-4 py-3 text-left text-sm font-medium text-slate-500 dark:text-white">
                Assigned to
              </th>
              <th className="px-4 py-3 text-left text-sm font-medium text-slate-500 dark:text-white">
                Status
              </th>
              <th className="px-4 py-3 text-left text-sm font-medium text-slate-500 dark:text-white">
                Location
              </th>
              <th className="px-4 py-3 text-left text-sm font-medium text-slate-500 dark:text-white">
                Warranty
              </th>
              <th className="px-4 py-3 text-right text-sm font-medium text-slate-500 dark:text-white">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 dark:divide-muted">
            {assets.map((asset) => (
              <tr
                key={asset.id}
                className="hover:bg-slate-50 dark:hover:bg-muted/50 cursor-pointer"
                onClick={() => onAssetSelect(asset.id || 0)}
              >
                <td className="px-4 py-3 text-sm font-medium">
                  <div className="flex items-center">
                    <div className="h-8 w-8 rounded-full bg-secondary dark:bg-primary  flex items-center justify-center text-primary dark:text-white mr-3">
                      {getAssetIcon(asset.asset_type || 'Other')}
                    </div>
                    <div>
                      <div className="font-medium text-slate-900 dark:text-white">
                        {asset.make} {asset.model}
                      </div>
                      {asset.model && (
                        <div className="text-xs text-slate-500 dark:text-white">
                          {asset.model}
                        </div>
                      )}
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3 text-sm text-slate-500 dark:text-white">
                  {asset.asset_type}
                </td>
                <td className="px-4 py-3 text-sm text-slate-500 dark:text-white">
                  {asset.asset_tag}
                </td>
                <td className="px-4 py-3 text-sm text-slate-500 dark:text-white">
                  {asset.serial_number || 'N/A'}
                </td>
                <td className="px-4 py-3 text-sm">
                  {asset.assigned_to ? (
                    <div className="flex items-center">
                      <Avatar className="h-6 w-6 mr-2">
                        <AvatarImage src="" />
                        <AvatarFallback>
                          {asset.assigned_to
                            ?.split(" ")
                            .map((n) => n[0])
                            .join("") || "U"}
                        </AvatarFallback>
                      </Avatar>
                      <span className="text-slate-700 dark:text-white">
                        {asset.assigned_to}
                      </span>
                    </div>
                  ) : (
                    <span className="text-slate-400 dark:text-white">
                      Unassigned
                    </span>
                  )}
                </td>
                <td className="px-4 py-3 text-sm">
                  {getStatusBadge(asset.status || 'ACTIVE')}
                </td>
                <td className="px-4 py-3 text-sm text-slate-500 dark:text-white">
                  {asset.location || 'N/A'}
                </td>
                <td className="px-4 py-3 text-sm text-slate-500 dark:text-white">
                  {asset.warranty_expiry ? asset.warranty_expiry : 'N/A'}
                </td>
                <td className="px-4 py-3 text-sm text-right">
                  <DropdownMenu>
                    <DropdownMenuTrigger
                      asChild
                      onClick={(e) => e.stopPropagation()}
                    >
                      <Button variant="ghost" size="icon">
                        <MoreHorizontalIcon className="h-4 w-4" />
                        <span className="sr-only">Actions</span>
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="dark:text-white">
                      <DropdownMenuLabel>Actions</DropdownMenuLabel>
                      <DropdownMenuItem
                        onClick={(e) => {
                          e.stopPropagation();
                          onAssetSelect(asset.id || 0);
                        }}
                      >
                        View Details
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      {permissions.canUpdateAssets && (
                        <DropdownMenuItem
                          onClick={(e) => {
                            e.stopPropagation();
                            onEditAsset(asset);
                          }}
                        >
                          Edit Asset
                        </DropdownMenuItem>
                      )}
                      {permissions.canAssignAssets && (
                        <DropdownMenuItem
                          onClick={(e) => {
                            e.stopPropagation();
                            onAssignAsset(asset);
                          }}
                        >
                          Assign User
                        </DropdownMenuItem>
                      )}
                      <DropdownMenuItem
                        onClick={(e) => {
                          e.stopPropagation();
                          // Handle maintenance log
                        }}
                      >
                        Maintenance Log
                      </DropdownMenuItem>
                      {permissions.canDeleteAssets && (
                        <>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem
                            onClick={(e) => {
                              e.stopPropagation();
                              onDeleteAsset(asset);
                            }}
                            className="text-red-600 dark:text-red-400"
                          >
                            Delete Asset
                          </DropdownMenuItem>
                        </>
                      )}
                    </DropdownMenuContent>
                  </DropdownMenu>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}