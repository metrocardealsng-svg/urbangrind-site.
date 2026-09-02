interface MarqueeProps {
  items: string[];
  className?: string;
}

const Marquee = ({ items, className = '' }: MarqueeProps) => {
  const track = (
    <div className="flex shrink-0 items-center">
      {items.map((item, index) => (
        <span key={index} className="flex items-center">
          <span className="px-6 font-display text-2xl sm:text-3xl uppercase tracking-tight">
            {item}
          </span>
          <span className="h-2 w-2 rounded-full bg-volt-500" aria-hidden="true" />
        </span>
      ))}
    </div>
  );

  return (
    <div className={`overflow-hidden whitespace-nowrap border-y border-ink-600 ${className}`}>
      <div className="flex w-max animate-marquee py-5 motion-reduce:animate-none">
        {track}
        {track}
      </div>
    </div>
  );
};

export default Marquee;
