// A section of the page, and a stop on the tram line. The vertical padding is
// the free space where the track crosses from one side to the other.
export default function Stop({
  id,
  sign,
  title,
  children,
}: {
  id: string;
  sign: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} data-stop={sign} className="relative py-24 lg:py-40">
      <div className="mx-auto max-w-[1240px] pl-[68px] pr-5 lg:px-[150px]">
        <h2 className="wide mb-10 text-4xl leading-none lg:mb-14 lg:text-6xl">{title}</h2>
        {children}
      </div>
    </section>
  );
}
