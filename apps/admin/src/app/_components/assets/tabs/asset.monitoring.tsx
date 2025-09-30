"use client";

import React, { memo } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@athlon/ui'
import { Badge } from '@athlon/ui'
import { Button } from '@athlon/ui'
import { Progress } from '@athlon/ui'
import {
  ActivityIcon,
  AlertCircleIcon,
  AlertTriangleIcon,
  BatteryIcon,
  CheckCircleIcon,
  CpuIcon,
  HardDriveIcon,
  RefreshCwIcon,
  ServerIcon,
  ShieldIcon,
  ThermometerIcon,
  WifiIcon,
} from 'lucide-react'
import { mockMonitoringData } from '../../../lib/mock-data'

export function AssetMonitoring() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div className="text-sm text-slate-500 dark:text-slate-400">
          Last updated: {mockMonitoringData.lastUpdated}
        </div>
        <Button size="sm" variant="outline">
          <RefreshCwIcon className="h-4 w-4 mr-2" />
          Refresh
        </Button>
      </div>
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Systems Up</CardTitle>
            <CheckCircleIcon className="h-4 w-4 text-teal-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {mockMonitoringData.systemsUp}
            </div>
            <div className="mt-2 h-1.5 w-full rounded-full bg-slate-100 dark:bg-slate-800">
              <div
                className="h-1.5 rounded-full bg-teal-500"
                style={{
                  width: `${(mockMonitoringData.systemsUp / mockMonitoringData.totalSystems) * 100}%`,
                }}
              ></div>
            </div>
            <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
              {(
                (mockMonitoringData.systemsUp /
                  mockMonitoringData.totalSystems) *
                100
              ).toFixed(1)}
              % of systems operational
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Warning Status
            </CardTitle>
            <AlertTriangleIcon className="h-4 w-4 text-amber-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {mockMonitoringData.systemsWarning}
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {mockMonitoringData.warningAlerts} active warnings
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Critical Status
            </CardTitle>
            <AlertCircleIcon className="h-4 w-4 text-red-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {mockMonitoringData.systemsDown}
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {mockMonitoringData.criticalAlerts} critical alerts
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Uptime</CardTitle>
            <ActivityIcon className="h-4 w-4 text-teal-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {mockMonitoringData.uptime}%
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              30-day average
            </p>
          </CardContent>
        </Card>
      </div>
      <h3 className="text-lg font-medium mt-6">Server Status</h3>
      <div className="rounded-md border dark:border-slate-800">
        <div className="overflow-x-auto">
          <table className="w-full divide-y divide-slate-200 dark:divide-slate-800">
            <thead className="bg-slate-50 dark:bg-slate-800/50">
              <tr>
                <th className="px-4 py-3 text-left text-sm font-medium text-slate-500 dark:text-slate-400">
                  Server
                </th>
                <th className="px-4 py-3 text-left text-sm font-medium text-slate-500 dark:text-slate-400">
                  Type
                </th>
                <th className="px-4 py-3 text-left text-sm font-medium text-slate-500 dark:text-slate-400">
                  Status
                </th>
                <th className="px-4 py-3 text-left text-sm font-medium text-slate-500 dark:text-slate-400">
                  Uptime
                </th>
                <th className="px-4 py-3 text-left text-sm font-medium text-slate-500 dark:text-slate-400">
                  CPU
                </th>
                <th className="px-4 py-3 text-left text-sm font-medium text-slate-500 dark:text-slate-400">
                  Memory
                </th>
                <th className="px-4 py-3 text-left text-sm font-medium text-slate-500 dark:text-slate-400">
                  Disk
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
              {mockMonitoringData.servers.map((server) => (
                <tr
                  key={server.id}
                  className="hover:bg-slate-50 dark:hover:bg-slate-800/50"
                >
                  <td className="px-4 py-3 text-sm">
                    <div className="font-medium">{server.name}</div>
                    <div className="text-xs text-slate-500">{server.id}</div>
                  </td>
                  <td className="px-4 py-3 text-sm text-slate-500 dark:text-slate-400">
                    <div className="flex items-center">
                      <ServerIcon className="h-3.5 w-3.5 mr-1.5 text-slate-400" />
                      {server.type}
                    </div>
                  </td>
                  <td className="px-4 py-3 text-sm">
                    <Badge
                      variant={
                        server.status === 'Healthy'
                          ? 'default'
                          : server.status === 'Warning'
                            ? 'destructive'
                            : server.status === 'Critical'
                              ? 'destructive'
                              : 'outline'
                      }
                    >
                      {server.status}
                    </Badge>
                  </td>
                  <td className="px-4 py-3 text-sm text-slate-500 dark:text-slate-400">
                    {server.uptime}
                  </td>
                  <td className="px-4 py-3 text-sm">
                    <div className="flex items-center">
                      <CpuIcon className="h-3.5 w-3.5 mr-2 text-slate-400" />
                      <div className="w-24">
                        <div className="flex items-center justify-between mb-1">
                          <div className="text-xs">{server.cpu}%</div>
                        </div>
                        <Progress
                          value={server.cpu}
                          className="h-1.5"
                        />
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-sm">
                    <div className="flex items-center">
                      <div className="w-24">
                        <div className="flex items-center justify-between mb-1">
                          <div className="text-xs">{server.memory}%</div>
                        </div>
                        <Progress
                          value={server.memory}
                          className="h-1.5"
                        />
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-sm">
                    <div className="flex items-center">
                      <HardDriveIcon className="h-3.5 w-3.5 mr-2 text-slate-400" />
                      <div className="w-24">
                        <div className="flex items-center justify-between mb-1">
                          <div className="text-xs">{server.disk}%</div>
                        </div>
                        <Progress
                          value={server.disk}
                          className="h-1.5"
                        />
                      </div>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <h3 className="text-lg font-medium mt-6">Endpoint Status</h3>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {mockMonitoringData.endpoints.map((endpoint) => (
          <Card key={endpoint.id}>
            <CardHeader className="pb-3">
              <div className="flex justify-between items-start">
                <div>
                  <CardTitle className="text-base">{endpoint.name}</CardTitle>
                  <p className="text-xs text-slate-500 mt-1">
                    {endpoint.user} • {endpoint.type}
                  </p>
                </div>
                <Badge
                  variant={
                    endpoint.status === 'Healthy'
                      ? 'default'
                      : endpoint.status === 'Warning'
                        ? 'destructive'
                        : endpoint.status === 'Offline'
                          ? 'outline'
                          : 'secondary'
                  }
                >
                  {endpoint.status}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center">
                  <WifiIcon className="h-3.5 w-3.5 mr-1.5 text-slate-400" />
                  Last seen
                </div>
                <div>{endpoint.lastSeen}</div>
              </div>
              {endpoint.battery !== null && (
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center">
                    <BatteryIcon className="h-3.5 w-3.5 mr-1.5 text-slate-400" />
                    Battery
                  </div>
                  <div className="flex items-center">
                    <Progress
                      value={endpoint.battery}
                      className="h-1.5 w-16 mr-2"
                    />
                    {endpoint.battery}%
                  </div>
                </div>
              )}
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center">
                  <HardDriveIcon className="h-3.5 w-3.5 mr-1.5 text-slate-400" />
                  Disk usage
                </div>
                <div className="flex items-center">
                  <Progress
                    value={endpoint.disk}
                    className="h-1.5 w-16 mr-2"
                  />
                  {endpoint.disk}%
                </div>
              </div>
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center">
                  <RefreshCwIcon className="h-3.5 w-3.5 mr-1.5 text-slate-400" />
                  Updates
                </div>
                <div
                  className={
                    endpoint.updates !== 'Up to date' ? 'text-amber-500' : ''
                  }
                >
                  {endpoint.updates}
                </div>
              </div>
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center">
                  <ShieldIcon className="h-3.5 w-3.5 mr-1.5 text-slate-400" />
                  Security
                </div>
                <div
                  className={
                    endpoint.security === 'Warning' ? 'text-amber-500' : ''
                  }
                >
                  {endpoint.security}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
