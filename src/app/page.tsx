import { Button, Heading, Logo } from "@/components/base";

export default function HomePage() {
  return (
    <main className="flex h-full flex-col justify-between">
      <Heading className="font-bold leading-relaxed text-zinc-900">
        언제 출발해야 할지
        <br />
        같이 한번 계산해 볼까요?
      </Heading>
      <Logo />
      <Button className="w-full" href="/calculator" color="purple">
        좋아요
      </Button>
    </main>
  );
}
