export function CodeBlock(props: React.ComponentProps<'pre'>) {
  return (
    <pre
      {...props}
      style={undefined}
      className="my-7 overflow-x-auto rounded-xl border border-[#2E2E2E] bg-code-bg px-6 py-5 font-mono text-sm leading-[1.7] text-[#EDEDED]"
    />
  )
}
