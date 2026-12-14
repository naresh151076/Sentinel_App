"use client";

import { useState } from "react";
import { ChevronDown, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { MONITORING_COPY } from "@/constants/copy";

const COPY = MONITORING_COPY.filters;

function FilterMenu({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: readonly string[];
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="secondary" size="sm" aria-label={`${label}: ${value}`}>
          {value}
          <ChevronDown />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-auto min-w-44">
        <DropdownMenuRadioGroup value={value} onValueChange={onChange}>
          {options.map((option) => (
            <DropdownMenuRadioItem key={option} value={option}>
              {option}
            </DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

/** Page-header actions: domain + period filters, export. */
export function MonitoringToolbar({ domains }: { domains: string[] }) {
  const [domain, setDomain] = useState<string>(COPY.allDomains);
  const [period, setPeriod] = useState<string>(COPY.defaultPeriod);

  return (
    <div className="flex flex-wrap items-center gap-2">
      <FilterMenu
        label={COPY.domainLabel}
        options={[COPY.allDomains, ...domains]}
        value={domain}
        onChange={setDomain}
      />
      <FilterMenu
        label={COPY.periodLabel}
        options={COPY.periods}
        value={period}
        onChange={setPeriod}
      />
      <Button variant="ink" size="sm">
        <Download />
        {MONITORING_COPY.export}
      </Button>
    </div>
  );
}
