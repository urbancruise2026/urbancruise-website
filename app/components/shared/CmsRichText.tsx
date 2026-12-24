import type { CSSProperties } from "react";

interface CmsRichTextProps {
  id?: string;
  html?: string | null;
  className?: string;
  style?: CSSProperties;
}

export default function CmsRichText({
  id,
  html,
  className = "",
  style,
}: CmsRichTextProps) {
  return (
    <div
      id={id}
      className={`[&_p]:my-2 [&_h2]:my-3 [&_h2]:font-bold [&_h3]:my-3 [&_h3]:font-semibold [&_h4]:my-2 [&_h4]:font-semibold [&_ul]:my-2 [&_ul]:list-disc [&_ul]:pl-5 [&_ol]:my-2 [&_ol]:list-decimal [&_ol]:pl-5 [&_blockquote]:my-3 [&_blockquote]:border-l-4 [&_blockquote]:border-slate-300 [&_blockquote]:pl-4 [&_blockquote]:italic [&_a]:underline [&_table]:my-3 [&_table]:w-full [&_table]:border-collapse [&_th]:border [&_th]:border-slate-300 [&_th]:px-2 [&_th]:py-1 [&_td]:border [&_td]:border-slate-300 [&_td]:px-2 [&_td]:py-1 ${className}`}
      dangerouslySetInnerHTML={{ __html: html || "" }}
      style={style}
    />
  );
}
