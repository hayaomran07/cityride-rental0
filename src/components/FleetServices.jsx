import { PlaneTakeoff, KeyRound, Shield } from "lucide-react";
export default function FleetServices() {
  return (
    <section className="mt-16 border-t border-gray-200 bg-white">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-6 px-6 py-12 md:flex-row lg:px-12">
        <div className="flex flex-1 items-start gap-5 rounded-lg bg-white p-6 shadow-sm shadow-sm transition-shadow hover:shadow-md">
          <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded bg-[#E0E9F9]">
            <PlaneTakeoff
              className="h-6 w-6 text-[#755A26]"
              aria-hidden="true"
            />
          </span>

          <div>
            <h3 className=" font-heading text-xl font-bold text-primary">
              Tarmac Meet &amp; Greet
            </h3>
            <p className="mt-1 text-[15px] leading-6 text-[#45474C]">
              Direct handoff at private FBO airport ramps. Vehicle positioned
              steps away from your aircraft stairs.
            </p>
          </div>
        </div>

        <div className="flex flex-1 items-start gap-5 rounded-lg bg-white p-6 shadow-sm shadow-sm transition-shadow hover:shadow-md">
          <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded bg-[#E0E9F9]">
            <KeyRound className="h-6 w-6 text-[#755A26]" aria-hidden="true" />
          </span>
          <div>
            <h3 className=" font-heading text-xl font-bold text-primary">
              Frictionless Check-In
            </h3>
            <p className="mt-1 text-[15px] leading-6 text-[#45474C]">
              Enjoy a seamless rental experience with quick check-in and a
              smooth vehicle handover.
            </p>
          </div>
        </div>

        <div className="flex flex-1 items-start gap-5 rounded-lg bg-white p-6 shadow-sm shadow-sm transition-shadow hover:shadow-md">
          <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded bg-[#E0E9F9]">
            <Shield className="h-6 w-6 text-[#755A26]" aria-hidden="true" />
          </span>
          <div>
            <h3 className=" font-heading text-xl font-bold text-primary">
              Full Mechanical Escort
            </h3>
            <p className="mt-1 text-[15px] leading-6 text-[#45474C]">
              Dedicated technical support and vehicle assistance throughout your
              rental experience.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
