"use client";

import { useEffect, useId, useState } from "react";

// Mermaid is large, so it is only downloaded on pages that contain a diagram.
// Until it loads (or if it fails) the diagram's source text is shown instead.
export default function Mermaid({ chart }) {
  const id = `mermaid-${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  const [svg, setSvg] = useState("");

  useEffect(() => {
    let current = true;
    const dark = window.matchMedia("(prefers-color-scheme: dark)");

    async function render() {
      try {
        const { default: mermaid } = await import("mermaid");
        mermaid.initialize({
          startOnLoad: false,
          securityLevel: "strict",
          theme: dark.matches ? "dark" : "neutral",
        });
        const result = await mermaid.render(id, chart);
        if (current) setSvg(result.svg);
      } catch (error) {
        console.error("Could not draw diagram:", error);
      }
    }

    render();
    dark.addEventListener("change", render);
    return () => {
      current = false;
      dark.removeEventListener("change", render);
    };
  }, [chart, id]);

  const box = "mt-6 overflow-x-auto rounded border border-rule bg-panel p-4";
  if (!svg) {
    return (
      <pre tabIndex={0} className={`${box} text-sm`}>
        {chart}
      </pre>
    );
  }
  return (
    <div
      role="region"
      aria-label="Diagram"
      tabIndex={0}
      className={`${box} [&>svg]:mx-auto`}
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  );
}
