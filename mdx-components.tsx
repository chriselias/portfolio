import type { MDXComponents } from 'mdx/types'
import type { StaticImageData } from 'next/image'
import { BulletItem, BulletList } from '@/components/mdx/BulletList'
import { Callout } from '@/components/mdx/Callout'
import { CodeBlock } from '@/components/mdx/CodeBlock'
import { Demo } from '@/components/mdx/Demo'
import { Figure } from '@/components/mdx/Figure'
import { PullQuote } from '@/components/mdx/PullQuote'

const components: MDXComponents = {
  h2: (props) => (
    <h2 className="mt-12 mb-4 text-[30px] leading-[1.15] font-bold tracking-[-0.02em]" {...props} />
  ),
  h3: (props) => <h3 className="mt-10 mb-3 text-[22px] leading-[1.25] font-bold" {...props} />,
  p: (props) => <p className="text-body mb-6 text-[19px]" {...props} />,
  a: (props) => (
    <a
      className="text-ink decoration-accent font-medium underline decoration-2 underline-offset-4"
      {...props}
    />
  ),
  ul: BulletList,
  li: BulletItem,
  ol: (props) => (
    <ol className="text-body my-6 list-decimal pl-6 text-[19px] [&_li]:mb-2" {...props} />
  ),
  blockquote: ({ children }) => <PullQuote>{children}</PullQuote>,
  pre: CodeBlock,
  code: (props) => (
    <code
      className="bg-line/60 rounded px-1.5 py-0.5 font-mono text-[0.85em] [pre_&]:bg-transparent [pre_&]:p-0 [pre_&]:text-[1em]"
      {...props}
    />
  ),
  img: ({ src, alt, title }) => (
    <Figure src={src as unknown as StaticImageData | string} alt={alt ?? ''} caption={title} />
  ),
  hr: () => <hr className="border-line my-12" />,
  PullQuote,
  Figure,
  Callout,
  Demo,
}

export function useMDXComponents(): MDXComponents {
  return components
}
