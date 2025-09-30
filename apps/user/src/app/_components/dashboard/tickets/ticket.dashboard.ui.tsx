"use client";

import TicketList from "./ticket.list.ui";
import { GetTicketDetails } from "@athlon/types";

export default function TicketDashboardUI({ tickets }: { tickets: GetTicketDetails[] }) {
  return (
    <>
      <TicketList tickets={tickets} />
    </>
  );
}
