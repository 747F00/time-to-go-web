import { Cog6ToothIcon } from "@heroicons/react/24/solid";

import Logo from "@/assets/logo.svg";
import { Button, Heading } from "@/components";

export default function Home() {
  return (
    <main className="flex flex-col gap-8">
      <Cog6ToothIcon className="size-8 self-end text-zinc-500" />
      <Heading className="font-bold leading-relaxed text-zinc-900">
        언제 출발해야 할지
        <br />
        같이 한번 계산해 볼까요?
      </Heading>
      <div className="fixed inset-y-1/2 m-20 self-center rounded-full bg-purple-100 p-10 ">
        <Logo className="text-purple-500" />
      </div>
      <div className="fixed inset-x-0 bottom-8 px-6">
        <Button className="w-full" href="/calculator" color="purple">
          좋아요
        </Button>
      </div>
    </main>
  );
}
