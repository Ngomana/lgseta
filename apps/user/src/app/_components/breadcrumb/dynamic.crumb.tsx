"use client";

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbSeparator,
} from "@athlon/ui";
import { Params } from "next/dist/server/request/params";
import { useParams, usePathname } from "next/navigation";
import { format } from "path";

export function DynamicBreadcrumb() {
  const pathname = usePathname();
  const params = useParams();

  const pathSegments = pathname.split("/").filter((segment) => segment !== "");

  const BreadcrumbItems = pathSegments.map((segment, index) => {
    const href = "/" + pathSegments.slice(0, index + 1).join("/");
    const isLast = index === pathSegments.length - 1;
    const label = formatSegmentLabel(segment, params);

    return {
      href,
      isLast,
      label,
    };
  });

  return (
    <Breadcrumb>
      <BreadcrumbList>
        {BreadcrumbItems.map((item, index) => (
          <div className="flex items-center" key={item.href}>
            {index > 0 && <BreadcrumbSeparator className="hidden md:block" />}
            <BreadcrumbItem className={index > 0 ? "hidden md:block" : ""}>
              {item.isLast ? (
                <BreadcrumbLink>{item.label}</BreadcrumbLink>
              ) : (
                <BreadcrumbLink href={item.href}>{item.label}</BreadcrumbLink>
              )}
            </BreadcrumbItem>
          </div>
        ))}
      </BreadcrumbList>
    </Breadcrumb>
  );
}

function formatSegmentLabel(segment: string, params: any): string {
  // If the segment matches a param value, show a friendly label
  if (segment.startsWith("[") && segment.endsWith("]")) {
    const paramKey = segment;
    return (params[paramKey] as string) || segment;
  }
  // Otherwise, format the segment (replace hyphens, capitalize)
  return segment
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}
