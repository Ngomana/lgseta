"use client";

import { useMemo } from 'react';
import { apiClient } from '../providers.tanstack'; // Your TRPC client

export function usePermissions() {
  // Get current user from your TRPC query
  const { data: currentUser } = apiClient.user.currentUser.useQuery();

  const permissions = useMemo(() => {
    if (!currentUser?.data?.permissions) {
      return {
        canAssignTickets: false,
        canUpdateAllTickets: false,
        canUpdateOwnTickets: false,
        canDeleteTickets: false,
        canViewAllTickets: false,
        canCloseTickets: false,
        canAddComments: false,
        isAdmin: false,
        isRootAdmin: false,
        userRole: 'user' as const
      };
    }

    const safeUser = currentUser.data;

    const userPermissions = safeUser.permissions;
    const roleType = safeUser.role_type;

    return {
      canAssignTickets: userPermissions.includes('tickets:assign'),
      canUpdateAllTickets: userPermissions.includes('tickets:update_all'),
      canUpdateOwnTickets: userPermissions.includes('tickets:update_own'),
      canDeleteTickets: userPermissions.includes('tickets:delete'),
      canViewAllTickets: userPermissions.includes('tickets:view_all'),
      canCloseTickets: userPermissions.includes('tickets:close'),
      canAddComments: userPermissions.includes('comments:add'),
      canViewAssets: userPermissions.includes('assets:view'),
      canCreateAssets: userPermissions.includes('assets:create'),
      canUpdateAssets: userPermissions.includes('assets:update'),
      canDeleteAssets: userPermissions.includes('assets:delete'),
      canAssignAssets: userPermissions.includes('assets:assign'),
      canExportAssets: userPermissions.includes('assets:export'),
      isAdmin: ['admin', 'root'].includes(roleType),
      isRootAdmin: roleType === 'root',
      userRole: roleType
    };
  }, [currentUser]);

  return permissions;
}