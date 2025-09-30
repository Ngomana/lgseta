'use client';

import React from 'react';
import { Button, Input } from '@athlon/ui';
import { SearchIcon, FilterIcon, DownloadIcon } from 'lucide-react';
import { usePermissions } from '../../hooks/use.permission';

interface AssetSearchFiltersProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onFilterClick: () => void;
  onExportClick: () => void;
}

export function AssetSearchFilters({
  searchQuery,
  onSearchChange,
  onFilterClick,
  onExportClick
}: AssetSearchFiltersProps) {
  const permissions = usePermissions();

  return (
    <div className="flex flex-col sm:flex-row items-center gap-4 justify-between">
      <div className="relative w-full sm:w-96">
        <SearchIcon className="absolute left-2.5 top-2.5 h-4 w-4 text-slate-500" />
        <Input
          placeholder="Search assets..."
          className="pl-8"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
        />
      </div>
      <div className="flex items-center gap-2 w-full sm:w-auto">
        <Button variant="outline" size="sm" onClick={onFilterClick}>
          <FilterIcon className="mr-2 h-4 w-4" />
          Filter
        </Button>
        {permissions.canExportAssets && (
          <Button variant="outline" size="sm" onClick={onExportClick}>
            <DownloadIcon className="mr-2 h-4 w-4" />
            Export
          </Button>
        )}
      </div>
    </div>
  );
}