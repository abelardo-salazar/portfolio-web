export const renderInlineCode = (text: string) => {
  const parts = text.split(/(`[^`]+`)/g);
  return parts.map((part, idx) =>
    part.startsWith("`") && part.endsWith("`") ? (
      <code
        key={idx}
        className="px-1.5 py-0.5 rounded bg-base-content/10 font-mono text-[0.875em] text-base-content"
      >
        {part.slice(1, -1)}
      </code>
    ) : (
      part
    ),
  );
};

export const stripInlineCode = (text: string) =>
  text.replace(/`([^`]+)`/g, "$1");
