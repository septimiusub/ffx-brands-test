"use client";

import { Badge } from "@/components/ui/badge";

interface TocSection {
  id: string;
  label: string;
}

export function SectionToc({ sections }: { sections: TocSection[] }) {
  return (
    <nav className="mb-8 flex flex-wrap gap-2" aria-label="Section navigation">
      {sections.map((s) => (
        <Badge key={s.id} variant="outline" asChild>
          <a
            href={`#${s.id}`}
            className="cursor-pointer px-3 py-1.5 text-sm transition-colors hover:bg-accent hover:text-accent-foreground"
          >
            {s.label}
          </a>
        </Badge>
      ))}
    </nav>
  );
}
