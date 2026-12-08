import { ContactForm } from './ContactForm';
import { ContactLinks } from './ContactLinks';
import { site } from '@/lib/site';

const workTypes = ['Advisory', 'Contract / consulting', 'Senior roles', 'Open source'];

export function Contact() {
  return (
    <section id="contact" className="py-20">
      <div className="mx-auto max-w-4xl px-6">
        <div className="border-t border-border/40 pt-20">
          <div className="grid gap-16 md:grid-cols-2">
            <div>
              <p className="mb-4 flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-muted-foreground">
                <span className="h-2 w-2 rounded-full bg-green-500" />
                Available for select work
              </p>
              <h2 className="mb-6 text-4xl font-medium tracking-tight text-gradient">
                Let&apos;s work together.
              </h2>
              <p className="mb-6 text-lg leading-relaxed text-muted-foreground">
                I&apos;m open to advisory and contract work, conversations about engineering roles,
                and open-source collaborations.
              </p>
              <p className="mb-8 text-sm leading-relaxed text-muted-foreground">
                Based in {site.location.label}. I usually reply within one business day.
              </p>

              <ul className="mb-10 flex flex-wrap gap-2" aria-label="Open to">
                {workTypes.map((type) => (
                  <li
                    key={type}
                    className="rounded-full border border-border/60 bg-muted/40 px-3 py-1 text-xs font-medium"
                  >
                    {type}
                  </li>
                ))}
              </ul>

              <ContactLinks />
            </div>

            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
