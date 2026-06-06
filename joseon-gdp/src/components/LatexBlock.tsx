import katex from "katex";

interface LatexBlockProps {
  formula: string;
  block?: boolean;
}

export default function LatexBlock({ formula, block = false }: LatexBlockProps) {
  const html = katex.renderToString(formula, {
    throwOnError: false,
    displayMode: block,
  });

  if (block) {
    return (
      <div
        className="katex-block"
        dangerouslySetInnerHTML={{ __html: html }}
      />
    );
  }

  return <span dangerouslySetInnerHTML={{ __html: html }} />;
}
