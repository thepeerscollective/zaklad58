import { img } from '@/lib/base';

/** A photo. No coloured cover, no fade: it is just there. */
export function Img({ n, alt, className = '', style, eager }: { n: string; alt: string; className?: string; style?: React.CSSProperties; eager?: boolean }) {
  return <div className={`ph ${className}`}><img src={img(n)} alt={alt} loading={eager ? 'eager' : 'lazy'} style={style} /></div>;
}

/** The loft's key fob: its colour and number. */
export function Tag({ n, c, dark }: { n: string; c: string; dark?: boolean }) {
  return <span className="tag" style={{ ['--c' as string]: c, ['--ink2' as string]: dark ? 'var(--black)' : 'var(--paper)' } as React.CSSProperties}>{n}</span>;
}
