import { AppWindow, ProductStage } from "./product-stage";

const steps = [
  { name: "New sign-up", type: "Trigger" },
  { name: "Create customer in CRM", type: "Action" },
  { name: "Send welcome email", type: "Action" },
];

/** A thin line that joins a step to the one above it. */
const joinAbove =
  "after:absolute after:-top-[21px] after:left-4 after:h-5 after:w-px after:bg-[#7c8696] sm:after:left-5";

export function FlowPicture({ className }: { className: string }) {
  return (
    <ProductStage label="Oakframe Flow showing a workflow for new customers" className={className}>
      <AppWindow title="New customer workflow">
        <ul className="flex flex-col gap-5">
          {steps.map(({ name, type }, index) => (
            <li
              key={name}
              className={`relative flex items-center gap-2.5 border border-edge px-3 py-2.5 font-medium before:size-2.5 before:shrink-0 sm:gap-3.5 sm:px-[15px] ${
                index === 0 ? "before:bg-blue" : `before:bg-ink ${joinAbove}`
              }`}
            >
              {name}
              <span className="ml-auto text-xs/[22px] font-normal text-quiet-light">{type}</span>
            </li>
          ))}
        </ul>
      </AppWindow>
    </ProductStage>
  );
}
