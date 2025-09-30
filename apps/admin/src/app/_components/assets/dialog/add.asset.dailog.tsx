'use client';

import React, { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  Button,
  Input,
  Label,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Textarea
} from '@athlon/ui';
import { apiClient } from '../../providers.tanstack';
import { useAssetOperations } from '../../hooks/use.asset.operations';
import { ASSET_TYPES, ASSET_STATUSES, CreateAssetRequest } from '@athlon/types';

interface AddAssetDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function AddAssetDialog({ open, onOpenChange }: AddAssetDialogProps) {
  const { createAsset } = useAssetOperations();
  const [formData, setFormData] = useState<CreateAssetRequest>({
    assetTag: '',
    assetType: 'LAPTOP',
    make: '',
    model: '',
    serialNumber: '',
    location: '',
    purchaseDate: '',
    purchaseCost: '',
    warrantyExpiry: '',
    status: 'ACTIVE'
  });

  // Fetch users for assignment dropdown
  const { data: usersResponse } = apiClient.user.fetchUserWithPagination.useQuery({
    page: 1,
    limit: 100
  });

  const users = usersResponse?.data?.users || [];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Convert asset type from uppercase to title case
    const convertAssetType = (type: string): "Laptop" | "Desktop" | "Monitor" | "Printer" | "Server" | "Network Device" | "Office Equipment" | "Other" => {
      const typeMap: Record<string, "Laptop" | "Desktop" | "Monitor" | "Printer" | "Server" | "Network Device" | "Office Equipment" | "Other"> = {
        'LAPTOP': 'Laptop',
        'DESKTOP': 'Desktop',
        'MONITOR': 'Monitor',
        'PRINTER': 'Printer',
        'SERVER': 'Server',
        'NETWORK_DEVICE': 'Network Device',
        'OFFICE_EQUIPMENT': 'Office Equipment',
        'OTHER': 'Other'
      };
      return typeMap[type] || 'Other';
    };

    // Convert status from uppercase to title case
    const convertStatus = (status: string): "Active" | "Retired" | "In Repair" | "Lost" | "Disposed" => {
      const statusMap: Record<string, "Active" | "Retired" | "In Repair" | "Lost" | "Disposed"> = {
        'ACTIVE': 'Active',
        'RETIRED': 'Retired',
        'IN_REPAIR': 'In Repair',
        'LOST': 'Lost',
        'DISPOSED': 'Disposed'
      };
      return statusMap[status] || 'Active';
    };
    
    const now = new Date().toISOString();
    const submitData = {
      created_at: now,
      updated_at: now,
      created_by: 1, // Replace with actual user ID
      updated_by: 1, // Replace with actual user ID
      asset_tag: formData.assetTag,
      asset_type: convertAssetType(formData.assetType),
      make: formData.make,
      model: formData.model,
      serial_number: formData.serialNumber,
      location: formData.location,
      purchase_date: formData.purchaseDate,
      purchase_cost: formData.purchaseCost ? parseFloat(formData.purchaseCost) : undefined,
      warranty_expiry: formData.warrantyExpiry,
      status: convertStatus(formData.status || 'ACTIVE'),
      assigned_to: formData.assignedTo || undefined
    };

    createAsset.mutate(submitData, {
      onSuccess: (data) => {
        if (data.success) {
          onOpenChange(false);
          setFormData({
            assetTag: '',
            assetType: 'LAPTOP',
            make: '',
            model: '',
            serialNumber: '',
            location: '',
            purchaseDate: '',
            purchaseCost: '',
            warrantyExpiry: '',
            status: 'ACTIVE'
          });
        }
      }
    });
  };

  const handleInputChange = (field: keyof CreateAssetRequest, value: string | number | undefined) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[600px] max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Add New Asset</DialogTitle>
        </DialogHeader>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="assetTag">Asset Tag *</Label>
              <Input
                id="assetTag"
                value={formData.assetTag}
                onChange={(e) => handleInputChange('assetTag', e.target.value)}
                placeholder="Enter asset tag"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="assetType">Asset Type *</Label>
              <Select
                value={formData.assetType}
                onValueChange={(value) => handleInputChange('assetType', value)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select asset type" />
                </SelectTrigger>
                <SelectContent>
                  {Object.values(ASSET_TYPES).map((type) => (
                    <SelectItem key={type} value={type}>
                      {type}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="make">Make</Label>
              <Input
                id="make"
                value={formData.make}
                onChange={(e) => handleInputChange('make', e.target.value)}
                placeholder="Enter make"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="model">Model</Label>
              <Input
                id="model"
                value={formData.model}
                onChange={(e) => handleInputChange('model', e.target.value)}
                placeholder="Enter model"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="serialNumber">Serial Number</Label>
              <Input
                id="serialNumber"
                value={formData.serialNumber}
                onChange={(e) => handleInputChange('serialNumber', e.target.value)}
                placeholder="Enter serial number"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="location">Location</Label>
              <Input
                id="location"
                value={formData.location}
                onChange={(e) => handleInputChange('location', e.target.value)}
                placeholder="Enter location"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="assignedTo">Assign To</Label>
            <Select
              value={formData.assignedTo?.toString() || ''}
              onValueChange={(value) => handleInputChange('assignedTo', value ? parseInt(value) : undefined)}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select user (optional)" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="unassigned">Unassigned</SelectItem>
                {users.map((user) => (
                  <SelectItem key={user.id} value={user.id.toString()}>
                    {user.full_name as string}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="purchaseDate">Purchase Date</Label>
              <Input
                id="purchaseDate"
                type="date"
                value={formData.purchaseDate}
                onChange={(e) => handleInputChange('purchaseDate', e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="purchaseCost">Purchase Cost</Label>
              <Input
                id="purchaseCost"
                type="number"
                step="0.01"
                value={formData.purchaseCost}
                onChange={(e) => handleInputChange('purchaseCost', e.target.value)}
                placeholder="0.00"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="warrantyExpiry">Warranty Expiry</Label>
              <Input
                id="warrantyExpiry"
                type="date"
                value={formData.warrantyExpiry}
                onChange={(e) => handleInputChange('warrantyExpiry', e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="status">Status</Label>
              <Select
                value={formData.status}
                onValueChange={(value) => handleInputChange('status', value)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select status" />
                </SelectTrigger>
                <SelectContent>
                  {Object.values(ASSET_STATUSES).map((status) => (
                    <SelectItem key={status} value={status}>
                      {status}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              disabled={createAsset.isPending}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={createAsset.isPending || !formData.assetTag}
            >
              {createAsset.isPending ? 'Creating...' : 'Create Asset'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}