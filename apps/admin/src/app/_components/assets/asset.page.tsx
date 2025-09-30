'use client';

import React, { useState, useMemo } from 'react';
import { Tabs, TabsList, TabsTrigger, TabsContent, Button } from '@athlon/ui';
import { PlusIcon } from 'lucide-react';
import { apiClient } from '../providers.tanstack';
import { usePermissions } from '../hooks/use.permission';
import { useAssetOperations } from '../hooks/use.asset.operations';
import { AssetStatistics } from './utils/asset.statistics';
import { AssetTable } from './utils/asset.table';
import { AssetSearchFilters } from './utils/search.filters';
import { AssetDetails } from './utils/asset.details';
import { AddAssetDialog } from './dialog/add.asset.dailog';
import { SoftwareInventory } from './tabs/software.inventory';
import { LicenseManagement } from './tabs/license.management';
import { AssetMonitoring } from './tabs/asset.monitoring';

export default function AssetsPage() {
  const [selectedAssetId, setSelectedAssetId] = useState<number | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [isAddAssetDialogOpen, setIsAddAssetDialogOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);

  const permissions = usePermissions();
  // const { deleteAsset } = useAssetOperations();

  // Fetch assets with search and pagination
  const { data: assetsResponse, isLoading } = apiClient.asset.fetchAllAssets.useQuery();

  const assets = useMemo(() => {
    return (assetsResponse?.data || []).map(asset => {
      const transformedAssetType = asset.asset_type.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase()).trim() as 
        "Laptop" | "Desktop" | "Monitor" | "Printer" | "Server" | "Network Device" | "Office Equipment" | "Other";
      
      const statusMap: Record<string, "Active" | "Retired" | "In Repair" | "Lost" | "Disposed"> = {
        'active': 'Active',
        'retired': 'Retired',
        'in_repair': 'In Repair',
        'in repair': 'In Repair',
        'lost': 'Lost',
        'disposed': 'Disposed'
      };
      
      const transformedStatus = statusMap[asset.status?.toLowerCase() || 'active'] || 'Active';
      
      return {
        ...asset,
        asset_tag: asset.asset_tag,
        asset_type: transformedAssetType,
        status: transformedStatus,
        assigned_to: asset.assigned_to as string | undefined,
        createdAt: asset.created_at || new Date().toISOString(),
        updatedAt: asset.updated_at || new Date().toISOString(),
        createdBy: asset.created_by || 1,
        updatedBy: asset.updated_by || 1,
      };
    });
  }, [assetsResponse?.data]);

  const handleAssetSelect = (assetId: number) => {
    setSelectedAssetId(assetId);
  };

  const handleEditAsset = (asset: any) => {
    // Handle edit asset - could open edit dialog
    console.log('Edit asset:', asset);
  };

  const handleAssignAsset = (asset: any) => {
    // Handle assign asset - could open assign dialog  
    console.log('Assign asset:', asset);
  };

  const handleDeleteAsset = (asset: any) => {
    if (confirm('Are you sure you want to delete this asset?')) {
      // deleteAsset.mutate({ id: asset.id });
    }
  };

  const handleFilterClick = () => {
    // Handle filter click - could open filter dialog
    console.log('Filter clicked');
  };

  const handleExportClick = () => {
    // Handle export click
    console.log('Export clicked');
  };

  if (!permissions.canViewAssets) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="text-center">
          <h2 className="text-xl font-semibold text-slate-900 dark:text-white">
            Access Denied
          </h2>
          <p className="text-slate-500 dark:text-slate-400 mt-2">
            You don't have permission to view assets.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
            Assets
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Manage hardware, software, and other IT assets
          </p>
        </div>
        {permissions.canCreateAssets && (
          <Button onClick={() => setIsAddAssetDialogOpen(true)}>
            <PlusIcon className="mr-2 h-4 w-4" />
            Add Asset
          </Button>
        )}
      </div>

      <Tabs defaultValue="inventory" className="w-full">
        <TabsList className="bg-slate-100 dark:bg-muted">
          <TabsTrigger value="inventory">Inventory</TabsTrigger>
          <TabsTrigger value="software">Software</TabsTrigger>
          <TabsTrigger value="licenses">Licenses</TabsTrigger>
          <TabsTrigger value="monitoring">Monitoring</TabsTrigger>
        </TabsList>

        <TabsContent value="inventory" className="mt-6 space-y-6">
          <AssetStatistics />

          <AssetSearchFilters
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            onFilterClick={handleFilterClick}
            onExportClick={handleExportClick}
          />

          {isLoading ? (
            <div className="rounded-md border dark:border-slate-800">
              <div className="p-8 text-center">
                <div className="animate-pulse">Loading assets...</div>
              </div>
            </div>
          ) : (
            <AssetTable
              assets={assets}
              onAssetSelect={handleAssetSelect}
              onEditAsset={handleEditAsset}
              onAssignAsset={handleAssignAsset}
              onDeleteAsset={handleDeleteAsset}
            />
          )}
        </TabsContent>

        <TabsContent value="software" className="mt-6">
          <SoftwareInventory />
        </TabsContent>

        <TabsContent value="licenses" className="mt-6">
          <LicenseManagement />
        </TabsContent>

        <TabsContent value="monitoring" className="mt-6">
          <AssetMonitoring />
        </TabsContent>
      </Tabs>

      <AssetDetails
        assetId={selectedAssetId}
        open={!!selectedAssetId}
        onOpenChange={(open) => {
          if (!open) setSelectedAssetId(null);
        }}
      />

      {permissions.canCreateAssets && (
        <AddAssetDialog
          open={isAddAssetDialogOpen}
          onOpenChange={setIsAddAssetDialogOpen}
        />
      )}
    </div>
  );
}