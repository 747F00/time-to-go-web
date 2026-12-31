import { Button, Text } from "@/components/base";

const sectionClass = "border-t border-zinc-200 py-10 dark:border-zinc-800 sm:py-14";

export default function HomePage() {
  return (
    <main className="mx-auto w-full max-w-5xl px-6 pb-16 pt-10 text-zinc-700 dark:text-zinc-300 sm:px-10 sm:pt-16 lg:px-12">
      <header className="max-w-3xl pb-12 sm:pb-16">
        <p className="mb-4 text-sm font-semibold tracking-wide text-purple-700 dark:text-purple-300">
          프로젝트 소개
        </p>
        <h1 className="text-4xl font-bold leading-tight tracking-tight text-zinc-950 dark:text-white sm:text-6xl sm:leading-[1.12]">
          언제나가
          <br />
          도착 시간에서 출발 시간을 계산합니다
        </h1>
        <Text className="mt-6 max-w-2xl text-lg leading-8 text-zinc-600 dark:text-zinc-300 sm:text-xl sm:leading-9">
          가고 싶은 곳에 몇 시까지 도착해야 하는지 알면, 대중교통 경로를 바탕으로 언제 출발할지 확인할 수 있어요.
        </Text>
        <Button href="/calculator" color="purple" className="mt-8">
          계산기에서 출발 시간 계산해 보기
        </Button>
      </header>

      <section className={sectionClass} aria-labelledby="problem">
        <h2 id="problem" className="text-2xl font-semibold leading-tight text-zinc-950 dark:text-white sm:text-3xl">
          약속 시간은 정했는데, 출발 시간은 막막할 때
        </h2>
        <Text className="mt-4 max-w-3xl text-base leading-7 text-zinc-600 dark:text-zinc-300">
          도착할 장소와 시간을 정해도 대중교통 경로와 이동 시간을 따로 찾아 출발 시각을 계산해야 합니다. 언제나가는 도착 시간에서 경로의 이동 시간을 빼 출발 시간을 알려줍니다.
        </Text>
      </section>

      <section className={sectionClass} aria-labelledby="how-it-works">
        <h2 id="how-it-works" className="text-2xl font-semibold leading-tight text-zinc-950 dark:text-white sm:text-3xl">
          도착 시간에서 거꾸로 계산해요
        </h2>
        <ol className="mt-6 grid gap-4 sm:grid-cols-3">
          {[
            ["01", "도착 시간과 두 장소를 입력합니다."],
            ["02", "대중교통 경로와 이동 시간을 확인합니다."],
            ["03", "도착 시간에서 이동 시간을 빼 출발 시간을 계산합니다."],
          ].map(([number, description]) => (
            <li key={number} className="rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900">
              <span className="text-sm font-semibold text-purple-700 dark:text-purple-300">{number}</span>
              <p className="mt-3 font-medium leading-7 text-zinc-900 dark:text-white">{description}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className={sectionClass} aria-labelledby="features">
        <h2 id="features" className="text-2xl font-semibold leading-tight text-zinc-950 dark:text-white sm:text-3xl">
          지금 이용할 수 있는 기능
        </h2>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2">
          <li className="rounded-xl border border-zinc-200 p-5 dark:border-zinc-800">
            <h3 className="font-semibold text-zinc-950 dark:text-white">장소 검색</h3>
            <p className="mt-2 text-sm leading-6 text-zinc-600 dark:text-zinc-400">출발지와 도착지를 찾아 선택합니다.</p>
          </li>
          <li className="rounded-xl border border-zinc-200 p-5 dark:border-zinc-800">
            <h3 className="font-semibold text-zinc-950 dark:text-white">출발 시간 계산</h3>
            <p className="mt-2 text-sm leading-6 text-zinc-600 dark:text-zinc-400">도착 시간과 경로 이동 시간으로 출발 시각을 계산합니다.</p>
          </li>
          <li className="rounded-xl border border-zinc-200 p-5 dark:border-zinc-800">
            <h3 className="font-semibold text-zinc-950 dark:text-white">여정 모니터링</h3>
            <p className="mt-2 text-sm leading-6 text-zinc-600 dark:text-zinc-400">출시 예정</p>
          </li>
          <li className="rounded-xl border border-zinc-200 p-5 dark:border-zinc-800">
            <h3 className="font-semibold text-zinc-950 dark:text-white">출발 알림</h3>
            <p className="mt-2 text-sm leading-6 text-zinc-600 dark:text-zinc-400">출시 예정</p>
          </li>
        </ul>
      </section>

      <section className={sectionClass} aria-labelledby="decisions">
        <h2 id="decisions" className="text-2xl font-semibold leading-tight text-zinc-950 dark:text-white sm:text-3xl">
          필요한 정보를 믿을 수 있는 경로에서
        </h2>
        <dl className="mt-6 grid gap-x-8 gap-y-5 sm:grid-cols-2">
          <div>
            <dt className="font-semibold text-zinc-950 dark:text-white">한 번의 경로 조회</dt>
            <dd className="mt-1 text-sm leading-6 text-zinc-600 dark:text-zinc-400">처음에는 도착 시간에 맞을 때까지 출발 시간을 바꿔가며 경로를 다시 조회했습니다. 지금은 경로를 한 번 조회하고 이동 시간을 도착 시간에서 뺍니다.</dd>
          </div>
          <div>
            <dt className="font-semibold text-zinc-950 dark:text-white">공식 장소·경로 API</dt>
            <dd className="mt-1 text-sm leading-6 text-zinc-600 dark:text-zinc-400">장소는 카카오 로컬 API, 경로는 ODsay API에서 가져와 비공식 지도 데이터를 대체했습니다.</dd>
          </div>
          <div>
            <dt className="font-semibold text-zinc-950 dark:text-white">Web은 REST API로</dt>
            <dd className="mt-1 text-sm leading-6 text-zinc-600 dark:text-zinc-400">Web 클라이언트를 GraphQL에서 REST로 옮겼습니다.</dd>
          </div>
          <div>
            <dt className="font-semibold text-zinc-950 dark:text-white">요청마다 계산하는 API</dt>
            <dd className="mt-1 text-sm leading-6 text-zinc-600 dark:text-zinc-400">API는 데이터베이스에 결과를 저장하지 않고 요청을 받을 때마다 계산합니다.</dd>
          </div>
        </dl>
      </section>

      <section className={sectionClass} aria-labelledby="role">
        <h2 id="role" className="text-2xl font-semibold leading-tight text-zinc-950 dark:text-white sm:text-3xl">
          두 사람에서 시작해, 지금은 혼자 이어갑니다
        </h2>
        <Text className="mt-4 max-w-3xl leading-7 text-zinc-600 dark:text-zinc-300">
          2024년 두 명이 프로젝트를 시작했습니다. 저는 Web 클라이언트와 배포를 맡았고, 2026년부터는 API를 포함한 서비스 전체를 혼자 다시 설계하고 만들고 있습니다.
        </Text>
        <p className="mt-5 text-sm leading-6 text-zinc-500 dark:text-zinc-400">
          사용 기술: Next.js, React, TypeScript, Tailwind CSS, REST API
        </p>
      </section>

      <footer className={`${sectionClass} pb-4`} aria-labelledby="links">
        <h2 id="links" className="text-2xl font-semibold leading-tight text-zinc-950 dark:text-white sm:text-3xl">
          더 살펴보기
        </h2>
        <nav aria-label="프로젝트 링크" className="mt-5 flex flex-wrap gap-x-6 gap-y-4 text-sm font-medium">
          <a className="underline decoration-zinc-400 underline-offset-4 hover:text-purple-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-purple-600 dark:decoration-zinc-600 dark:hover:text-purple-300" href="https://github.com/747F00/time-to-go-web">Web 저장소 보기</a>
          <a className="underline decoration-zinc-400 underline-offset-4 hover:text-purple-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-purple-600 dark:decoration-zinc-600 dark:hover:text-purple-300" href="https://github.com/747F00/time-to-go-api">API 저장소 보기</a>
          <a className="underline decoration-zinc-400 underline-offset-4 hover:text-purple-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-purple-600 dark:decoration-zinc-600 dark:hover:text-purple-300" href="https://portfolio.seheon.kr/">포트폴리오 보기</a>
        </nav>
      </footer>
    </main>
  );
}
