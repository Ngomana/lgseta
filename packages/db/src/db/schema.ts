//tables
export * from "./users/user.table";
export * from "./accounts/account.table";
export * from "./roles/roles.table";
export * from "./history/history.table";
export * from "./category/category.table";
export * from "./status/status.table";
export * from "./priority/priority.table";
export * from "./ticket/ticket.table";
export * from "./ticket-history/ticket.history.table";
export * from "./comment/comment.table";
export * from "./assets/asset.table";
export * from "./assets/email.alerts.table";
export * from "./assets/software/software.table";
export * from "./assets/license/license.table";
export * from "./attachments/attachment.table";
export * from  "./knowledge/index.knowledge";
export * from "./reports/reports.table";
export * from "./reports/report.instance.table";
export * from "./notifications/notification.table";
export * from "./permissions/permission.table";
export * from "./permissions/role.permission.table";

//relations
export * from "./accounts/account.relations";
export * from "./users/user.relations";
export * from "./ticket-history/ticket.history.relation";
export * from "./history/history.relations";
export * from "./category/category.relation";
export * from "./ticket/ticket.relation";
export * from "./comment/comment.relation";
export * from "./attachments/attachment.relation";
export * from "./reports/report.instance.relation";
export * from "./notifications/notifcation.relation";
export * from "./permissions/role.permission.relation";
export * from "./knowledge/relations/index.knowledge.relation";

export * from "./assets/software/software.relation";
export * from "./assets/license/license.relation";

