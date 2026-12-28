import type { TableSketch as Table } from "@/types";

/** Schema drawn as a small table: name on top, columns below. Sizes inherit from the parent. */
export function TableSketch({ table }: { table: Table }) {
  return (
    <div className="overflow-hidden rounded-[0.35em] border border-[#33405f] bg-[#111728]/90 font-mono">
      <p className="border-b border-[#33405f] bg-[#1a2340] px-[0.9em] py-[0.45em] text-volt-soft">{table.name}</p>
      <ul className="px-[0.9em] py-[0.5em] leading-[1.65] text-[#b9c0d0]">
        {table.columns.map((c) => {
          const [name, ...flags] = c.split(" ");
          return (
            <li key={c} className="whitespace-nowrap">
              {name}
              {flags.length > 0 ? <span className="text-[#e8c48c]"> {flags.join(" ")}</span> : null}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
