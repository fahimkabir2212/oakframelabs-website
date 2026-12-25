import { SignIn } from "@/features/admin/components/sign-in";
import { AnimatedGradient } from "@/shared/components/animated-gradient";
import { Logo } from "@/shared/components/logo";

export default function Page() {
  return (
    <main className="relative flex grow flex-col items-center justify-center gap-8 overflow-hidden bg-deep px-gutter py-12">
      <AnimatedGradient />
      <Logo className="relative w-[164px]" />
      <div className="relative flex w-full justify-center">
        <SignIn />
      </div>
    </main>
  );
}
