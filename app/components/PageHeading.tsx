import { Reveal } from './Reveal';

export function PageHeading({ title, desc }: { title: string; desc: string }) {
  return (
    <section className="px-6 pt-16 pb-18">
      <div className="mx-auto max-w-3xl text-center">
        <h1 className="title-grad m-0 inline-block text-[clamp(36px,5vw,60px)] leading-[1.1] font-bold tracking-[-0.025em] drop-shadow-[0_1px_1px_rgba(0,0,0,0.05)]">
          {title}
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-[1.6] text-mut">{desc}</p>
      </div>
    </section>
  );
}

export function SectionHeading({ title, desc, className = 'mb-10' }: { title: string; desc: string; className?: string }) {
  return (
    <Reveal className={`${className} text-center`}>
      <h2 className="m-0 mb-3 text-3xl leading-[1.2] font-bold tracking-[-0.025em]">{title}</h2>
      <p className="mx-auto max-w-2xl text-mut">{desc}</p>
    </Reveal>
  );
}
