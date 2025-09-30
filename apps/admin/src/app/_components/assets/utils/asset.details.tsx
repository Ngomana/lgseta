'use client';

import React from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  Badge
} from '@athlon/ui';
import { apiClient } from '../../providers.tanstack';
import { ASSET_STATUS_METADATA } from '@athlon/types';

interface AssetDetailsProps {
  assetId: number | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function AssetDetails({ assetId, open, onOpenChange }: AssetDetailsProps) {
  const { data: assetResponse, isLoading } = apiClient.asset.fetchAllAssets.useQuery();

  const asset = assetResponse?.data?.find(a => a.id === assetId);

  if (!asset && !isLoading) {
    return null;
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[600px]">
        <DialogHeader>
          <DialogTitle>Asset Details</DialogTitle>
        </DialogHeader>

        {isLoading ? (
          <div className="space-y-4">
            <div className="h-4 w-32 bg-slate-200 dark:bg-slate-700 rounded animate-pulse" />
            <div className="h-4 w-48 bg-slate-200 dark:bg-slate-700 rounded animate-pulse" />
            <div className="h-4 w-24 bg-slate-200 dark:bg-slate-700 rounded animate-pulse" />
          </div>
        ) : asset ? (
          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium text-slate-500 dark:text-slate-400">
                  Asset Tag
                </label>
                <p className="text-slate-900 dark:text-white font-medium">
                  {asset.asset_tag}
                </p>
              </div>
              <div>
                <label className="text-sm font-medium text-slate-500 dark:text-slate-400">
                  Type
                </label>
                <p className="text-slate-900 dark:text-white">
                  {asset.asset_type}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium text-slate-500 dark:text-slate-400">
                  Make
                </label>
                <p className="text-slate-900 dark:text-white">
                  {asset.make || 'N/A'}
                </p>
              </div>
              <div>
                <label className="text-sm font-medium text-slate-500 dark:text-slate-400">
                  Model
                </label>
                <p className="text-slate-900 dark:text-white">
                  {asset.model || 'N/A'}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium text-slate-500 dark:text-slate-400">
                  Serial Number
                </label>
                <p className="text-slate-900 dark:text-white">
                  {asset.serial_number || 'N/A'}
                </p>
              </div>
              <div>
                <label className="text-sm font-medium text-slate-500 dark:text-slate-400">
                  Status
                </label>
                <div className="mt-1">
                  <Badge variant={asset.status ? ASSET_STATUS_METADATA[asset.status].variant : 'default'}>
                    {asset.status ? ASSET_STATUS_METADATA[asset.status].label : 'Unknown'}
                  </Badge>
                </div>
              </div>
            </div>


            <div>
              <label className="text-sm font-medium text-slate-500 dark:text-slate-400">
                Assigned To
              </label>
              <p className="text-slate-900 dark:text-white">
                {asset.assigned_to ? String(asset.assigned_to) : 'N/A'}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium text-slate-500 dark:text-slate-400">
                  Location
                </label>
                <p className="text-slate-900 dark:text-white">
                  {asset.location || 'N/A'}
                </p>
              </div>
              <div>
                <label className="text-sm font-medium text-slate-500 dark:text-slate-400">
                  Purchase Date
                </label>
                <p className="text-slate-900 dark:text-white">
                  {asset.purchase_date ? asset.purchase_date : 'N/A'}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium text-slate-500 dark:text-slate-400">
                  Purchase Cost
                </label>
                <p className="text-slate-900 dark:text-white">
                  {asset.purchase_cost ? `${asset.purchase_cost}` : 'N/A'}
                </p>
              </div>
              <div>
                <label className="text-sm font-medium text-slate-500 dark:text-slate-400">
                  Warranty Expiry
                </label>
                <p className="text-slate-900 dark:text-white">
                  {asset.warranty_expiry ? asset.warranty_expiry : 'N/A'}
                </p>
              </div>
            </div>
          </div>
        ) : null}
      </DialogContent>
    </Dialog>
  );
}