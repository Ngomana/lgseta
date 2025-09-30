import { GetTicketDetails } from "../schema/index.schema";

export type TColumn = {
  id: string;
  title: string;
  tickets: GetTicketDetails[];
};
