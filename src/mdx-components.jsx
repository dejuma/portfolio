import Mermaid from "@/components/Mermaid";

function Pre({ children }) {
  const { className, children: code } = children?.props ?? {};
  if (className === "language-mermaid") return <Mermaid chart={String(code).trim()} />;
  return (
    <pre
      tabIndex={0}
      className="mt-5 overflow-x-auto rounded border border-rule bg-panel p-4 text-sm [&>code]:bg-transparent [&>code]:p-0"
    >
      {children}
    </pre>
  );
}

const components = {
  h2: (props) => <h2 className="mt-10 text-xl font-semibold" {...props} />,
  h3: (props) => <h3 className="mt-7 font-semibold" {...props} />,
  p: (props) => <p className="mt-4" {...props} />,
  ul: (props) => <ul className="mt-4 list-disc space-y-2 pl-5" {...props} />,
  ol: (props) => <ol className="mt-4 list-decimal space-y-2 pl-5" {...props} />,
  blockquote: (props) => (
    <blockquote className="mt-5 border-l-2 border-accent pl-4 text-muted" {...props} />
  ),
  code: (props) => <code className="rounded bg-panel px-1 py-0.5 font-mono text-[0.9em]" {...props} />,
  pre: Pre,
};

export function useMDXComponents() {
  return components;
}
