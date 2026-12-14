"use client";

import { Check } from "lucide-react";
import { useTheme } from "next-themes";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Icon } from "@/components/ui/icon";
import {
  Item,
  ItemContent,
  ItemDescription,
  ItemMedia,
  ItemTitle,
} from "@/components/ui/item";
import { ACCOUNT_COPY } from "@/constants/copy";
import { ACCOUNT_MENU, ACCOUNT_SIGN_OUT, THEME_OPTIONS } from "@/constants/navigation";
import type { CurrentUser } from "@/models/user";

/**
 * The user row is the account menu trigger — the whole row is clickable,
 * no separate chevron. Opens upwards with profile, role switch, settings
 * and sign out.
 */
export function SidebarFooter({
  user,
  collapsed = false,
  onOpenChange,
}: {
  user: CurrentUser;
  /** Collapsed rail: avatar only (name fades), still opens the menu. */
  collapsed?: boolean;
  onOpenChange?: (open: boolean) => void;
}) {
  const { theme, setTheme } = useTheme();

  return (
    <div className="shrink-0 p-3">
      <DropdownMenu onOpenChange={onOpenChange}>
        <DropdownMenuTrigger asChild>
          <Item size="flush" interactive asChild className="gap-3 p-1 pr-2 hover:bg-surface/60">
            <button
              type="button"
              aria-label={ACCOUNT_COPY.menuLabel}
              className="w-full overflow-hidden text-left whitespace-nowrap"
            >
              <ItemMedia>
                <Avatar>
                  <AvatarFallback className="bg-ink font-semibold text-ink-foreground">
                    {user.initials}
                  </AvatarFallback>
                </Avatar>
              </ItemMedia>
              <ItemContent
                className={collapsed ? "gap-0 opacity-0 transition-opacity" : "gap-0 opacity-100 transition-opacity"}
              >
                <ItemTitle className="truncate">{user.name}</ItemTitle>
                <ItemDescription>{user.role}</ItemDescription>
              </ItemContent>
            </button>
          </Item>
        </DropdownMenuTrigger>

        <DropdownMenuContent side="top" align="start" className="w-60">
          <DropdownMenuLabel className="flex flex-col gap-0.5 py-2">
            <span className="type-label text-ink">{user.name}</span>
            <span className="type-caption font-normal text-muted-foreground">
              {user.email}
            </span>
          </DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuSub>
            <DropdownMenuSubTrigger>
              <Icon name="user-cog" />
              {ACCOUNT_COPY.switchRole}
            </DropdownMenuSubTrigger>
            <DropdownMenuSubContent>
              {user.roles.map((role) => (
                <DropdownMenuItem key={role}>
                  {role}
                  {role === user.role ? <Check className="ml-auto" /> : null}
                </DropdownMenuItem>
              ))}
            </DropdownMenuSubContent>
          </DropdownMenuSub>
          <DropdownMenuSub>
            <DropdownMenuSubTrigger>
              <Icon name="sun-moon" />
              {ACCOUNT_COPY.appearance}
            </DropdownMenuSubTrigger>
            <DropdownMenuSubContent>
              <DropdownMenuRadioGroup value={theme} onValueChange={setTheme}>
                {THEME_OPTIONS.map((option) => (
                  <DropdownMenuRadioItem key={option.id} value={option.id}>
                    <Icon name={option.icon} />
                    {option.label}
                  </DropdownMenuRadioItem>
                ))}
              </DropdownMenuRadioGroup>
            </DropdownMenuSubContent>
          </DropdownMenuSub>
          <DropdownMenuGroup>
            {ACCOUNT_MENU.map((item) => (
              <DropdownMenuItem key={item.id}>
                <Icon name={item.icon} />
                {item.label}
              </DropdownMenuItem>
            ))}
          </DropdownMenuGroup>
          <DropdownMenuSeparator />
          <DropdownMenuItem variant="destructive">
            <Icon name={ACCOUNT_SIGN_OUT.icon} />
            {ACCOUNT_SIGN_OUT.label}
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}
