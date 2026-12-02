import { PageTitle } from '../components/ui';
import { DEMO_LISTING_NAMES } from '../data/listings';

export default function Guide() {
  const steps = [
    <>Sign in as <strong>“I need a solution”</strong>.</>,
    <>Choose <strong>Lead generation › Insurance</strong>, set the location to <strong>Austin</strong> and search.</>,
    <>Open <strong>{DEMO_LISTING_NAMES.insuranceAustin}</strong> and send an enquiry.</>,
    <>Open <strong>My enquiries</strong>. The new enquiry shows as <strong>Sent</strong>.</>,
    <>Click <strong>Switch role</strong> to become the listing company. Open <strong>Enquiries</strong>, find the new one at the top, change its status and send a reply.</>,
    <>Click <strong>Switch role</strong> again. <strong>My enquiries</strong> now shows <strong>Provider replied</strong> with your reply. As an extra, create a new listing as the provider and find it by searching as the other role.</>,
  ];
  return (
    <div className="max-w-3xl">
      <PageTitle title="Demo guide">A six-step walk-through that takes about three minutes.</PageTitle>
      <ol className="space-y-3">
        {steps.map((s, i) => (
          <li key={i} className="card flex gap-4">
            <span aria-hidden="true" className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent-600 text-sm font-bold text-white">{i + 1}</span>
            <p className="pt-1"><span className="sr-only">Step {i + 1}: </span>{s}</p>
          </li>
        ))}
      </ol>

      <h2 className="mt-8 text-lg font-semibold">Other listings worth opening</h2>
      <ul className="mt-2 list-disc space-y-1 pl-6 text-slate-800">
        <li><strong>{DEMO_LISTING_NAMES.eventsMumbai}</strong> (Networking › Event organizers, Mumbai)</li>
        <li><strong>{DEMO_LISTING_NAMES.resaleSeattle}</strong> (Reselling › Secondhand selling, Seattle)</li>
      </ul>

      <div className="mt-8 rounded-lg border border-slate-300 bg-white p-4 text-sm text-slate-800">
        <strong>Everything here is made up.</strong> The companies, people, emails and phone numbers are invented.
        Nothing is sent, paid or shared with other browsers. Your changes stay in this browser until you use
        “Reset demo data” on the sign-in page.
      </div>
    </div>
  );
}
