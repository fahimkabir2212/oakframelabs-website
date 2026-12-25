import { SignIn } from "@/features/admin/components/sign-in";
import { AnimatedGradient } from "@/shared/components/animated-gradient";
import { Logo } from "@/shared/components/logo";

export default function Page() {
  return (
    <main
      data-square
      className="relative flex min-h-svh flex-col items-center justify-center gap-8 overflow-hidden p-6"
    >
      <AnimatedGradient />
      <Logo className="relative w-[164px]" />
      <div className="relative w-full max-w-sm">
        <SignIn />
      </div>
    </main>
  );
}
