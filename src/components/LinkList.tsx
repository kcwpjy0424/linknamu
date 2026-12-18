import type { LinkItem } from "@/data/profile";
import LinkCard from "@/components/LinkCard";

export default function LinkList({
  links,
  counts,
}: {
  links: LinkItem[];
  counts: Record<string, number> | null;
}) {
  return (
    <ul className="flex w-full flex-col gap-4">
      {links.map((link) => (
        <li key={link.id}>
          <LinkCard link={link} clicks={counts ? (counts[link.id] ?? 0) : undefined} />
        </li>
      ))}
    </ul>
  );
}
