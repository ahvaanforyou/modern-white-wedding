import { Reveal } from "@/components/wedding/Reveal";
import { FloralCorner } from "@/components/wedding/FloralAccents";

import bride from "@/assets/bride.jpg";
import groom from "@/assets/groom.jpg";

const people = [
  {
    role: "The Bride",
    name: "Sneha Reddy",
    image: bride,
    alt: "Sneha Reddy, the bride, in an elegant bridal silk attire",
    bio: "Graceful, compassionate and a visionary educator. Sneha believes in the warmth of tradition, quiet family moments, and celebrating every milestone with love.",
    direction: "left" as const,
  },
  {
    role: "The Groom",
    name: "Allu Arjun",
    image: groom,
    alt: "Allu Arjun, the groom, in an ivory and gold sherwani",
    bio: "Charismatic, devoted and boundless in heart. Arjun cherishes life's deepest connections, timeless artistry, and asked for forever surrounded by the people who matter most.",
    direction: "right" as const,
  },
];

export function CoupleSection() {
  return (
    <section className="relative overflow-hidden border-t border-border px-6 py-20 md:py-32">
      <FloralCorner corner="top-right" className="-right-4 -top-3 sm:-right-10 sm:-top-6" />
      <FloralCorner corner="bottom-left" className="-bottom-5 -left-5 sm:-bottom-12 sm:-left-10" />
      <Reveal className="relative z-10 mx-auto mb-12 max-w-2xl text-center sm:mb-14">
        <p className="font-sans text-xs tracking-[0.4em] text-gold uppercase">The two of us</p>
        <h2 className="mt-4 font-display text-4xl text-ink md:text-5xl">Bride &amp; Groom</h2>
      </Reveal>

      <div className="relative z-10 mx-auto grid max-w-5xl gap-12 sm:grid-cols-2 sm:gap-10 md:gap-16">
        {people.map((person, i) => (
          <Reveal key={person.name} direction={person.direction} delay={i * 150}>
            <figure className="flex flex-col items-center text-center">
              <div className="w-full max-w-sm overflow-hidden rounded-sm shadow-[var(--shadow-soft)] sm:max-w-none">
                <img
                  src={person.image}
                  alt={person.alt}
                  loading="lazy"
                  width={912}
                  height={1104}
                  className="aspect-[3/4] w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                />
              </div>
              <figcaption className="mt-6 sm:mt-7">
                <p className="font-sans text-[0.65rem] tracking-[0.4em] text-gold uppercase">
                  {person.role}
                </p>
                <h3 className="mt-2.5 font-display text-3xl text-ink md:text-4xl">{person.name}</h3>
                <p className="mx-auto mt-3.5 max-w-sm font-sans text-sm leading-relaxed text-muted-foreground sm:mt-4">
                  {person.bio}
                </p>
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
