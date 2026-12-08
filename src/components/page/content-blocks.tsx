import { RichText } from "@/components/page/rich-text";
import type { Block } from "@/content/types";

/** Editorial blocks (guides, legal pages, service pages), styled by `.prose-dt`. */
export function ContentBlocks({ blocks }: { blocks: Block[] }) {
  return (
    <>
      {blocks.map((block, index) => {
        if ("p" in block) {
          return (
            <p key={index}>
              <RichText text={block.p} />
            </p>
          );
        }
        if ("h3" in block) return <h3 key={index}>{block.h3}</h3>;
        if ("ul" in block || "ol" in block) {
          const items = "ul" in block ? block.ul : block.ol;
          const List = "ul" in block ? "ul" : "ol";
          return (
            <List key={index}>
              {items.map((item) => (
                <li key={item}>
                  <RichText text={item} />
                </li>
              ))}
            </List>
          );
        }
        if ("formula" in block) {
          return (
            <p key={index} className="formula">
              {block.formula}
            </p>
          );
        }
        if ("example" in block) {
          return (
            <aside key={index} className="example" aria-label={block.example.title}>
              <p className="example-title">{block.example.title}</p>
              <ul>
                {block.example.lines.map((line) => (
                  <li key={line}>
                    <RichText text={line} />
                  </li>
                ))}
              </ul>
            </aside>
          );
        }
        return (
          <div key={index} className="table-wrap">
            <table>
              {block.table.caption ? <caption>{block.table.caption}</caption> : null}
              <thead>
                <tr>
                  {block.table.head.map((cell) => (
                    <th key={cell} scope="col">
                      {cell}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {block.table.rows.map((row) => (
                  <tr key={row.join("|")}>
                    {row.map((cell, cellIndex) =>
                      cellIndex === 0 ? (
                        <th key={cellIndex} scope="row">
                          <RichText text={cell} />
                        </th>
                      ) : (
                        <td key={cellIndex}>
                          <RichText text={cell} />
                        </td>
                      ),
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );
      })}
    </>
  );
}
