import { Sticky } from '@ds/components/Sticky';
import { Navbar } from '@ds/components/Navbar';
import { Section } from '@ds/components/Section';
import { PromoCard } from '@ds/components/PromoCard';

/**
 * ## Page: AltaLab email
 *
 * Acceptance email "You were chosen for altalab": preheader, hero card and the letter body on a plate.
 */
function AltalabEmailScreen() {
  const link = 'font-medium text-text-brand-subtle underline';
  return (
    <>
      <Sticky side="top">
        <Navbar showStatusBar onBackClick={() => window.history.back()} />
      </Sticky>

      <Section spacingTop={2} spacingBottom={0} gap="None">
        <p className="text-center font-sans text-caption font-regular text-text-base-tertiary">
          Trouble viewing this email?{' '}
          <a className={link} href="#browser">
            View it in your browser
          </a>
        </p>
      </Section>

      <Section spacingTop={4} spacingBottom={0} gap="None">
        <PromoCard variant="content" title="You were chosen for altalab" loading="eager" enabled={false} />
      </Section>

      <Section spacingTop={4} spacingBottom={12} gap="None">
        <div className="flex flex-col gap-4 rounded-lg bg-surface-base-plate p-5 font-sans text-body-relaxed font-regular text-text-base-primary-strong">
          <p className="text-body-l font-bold text-text-base-primary">Hi Andrey,</p>
          <p>
            Congratulations! Your application is approved, and you’re officially joining the{' '}
            <b className="font-bold text-text-base-primary">AltaLab</b> Fall 2026 Cohort.
          </p>
          <p>
            The program starts on <b className="font-bold text-text-base-primary">Monday, September 7</b>.
          </p>
          <p>
            We will share your access credentials for the educational platform, along with all further instructions, in a separate email on{' '}
            <b className="font-bold text-text-base-primary">Monday, September 7</b>. Keep an eye on your inbox!
          </p>
          <p>
            If you’d like to share the news with your network, feel free to tag{' '}
            <b className="font-bold text-text-base-primary">AltaIR Capital</b> on{' '}
            <a className={link} href="#linkedin">LinkedIn</a> and{' '}
            <b className="font-bold text-text-base-primary">AltaLab</b> on{' '}
            <a className={link} href="#instagram">Instagram</a>,{' '}
            <a className={link} href="#x">X</a>, or{' '}
            <a className={link} href="#threads">Threads</a>. If you’re sharing on LinkedIn, feel free to tag{' '}
            <a className={link} href="#igor">Igor Ryabenkiy</a>, too. We’d love to see your post and support it.
          </p>
        </div>
      </Section>
    </>
  );
}

export { AltalabEmailScreen };
