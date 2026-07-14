import { Reveal } from '../components/ui/Reveal'
import { company } from '../data/company'

export default function PrivacyPolicy() {
  return (
    <section className="bg-white pb-24 pt-44 md:pb-32">
      <div className="mx-auto max-w-3xl px-5 md:px-8">
        <Reveal>
          <h1 className="display-2 text-ink">Privacy Policy</h1>
          <div className="mt-10 flex flex-col gap-6 leading-relaxed text-mist">
            <p>
              INSPIRE Environmental respects your privacy. This website does not collect personal information beyond what you
              voluntarily provide through our contact and newsletter forms.
            </p>
            <p>
              Information submitted through our forms is used solely to respond to your inquiries and, where you have opted in, to send
              occasional updates about our work. We do not sell or share your personal information with third parties.
            </p>
            <p>
              For questions about this policy or to request removal of your information, contact us at{' '}
              <a href={`mailto:${company.email}`} className="font-semibold text-mint underline-offset-2 hover:underline">
                {company.email}
              </a>
              .
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
