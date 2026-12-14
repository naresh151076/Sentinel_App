import type { ReactNode } from "react";
import { WorkspaceShell } from "@/components/layout/workspace-shell";
import { getShellData } from "@/controllers/shell.controller";

export default async function WorkspaceLayout({
  children,
}: {
  children: ReactNode;
}) {
  const shell = await getShellData();
  return <WorkspaceShell shell={shell}>{children}</WorkspaceShell>;
}
