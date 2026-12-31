import { Button, Text } from "@/components/base";

const sectionClass = "border-t border-zinc-200 py-10 dark:border-zinc-800 sm:py-14";

export default function HomePage() {
  return (
    <main className="mx-auto w-full max-w-5xl px-6 pb-16 pt-10 text-zinc-700 dark:text-zinc-300 sm:px-10 sm:pt-16 lg:px-12">
      <header className="grid gap-10 pb-14 pt-6 sm:gap-14 sm:pb-20 sm:pt-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <div>
          <p className="mb-5 text-sm font-semibold tracking-wide text-purple-700 dark:text-purple-300">대중교통 출발 시간 계산</p>
          <h1 className="max-w-3xl text-5xl font-bold leading-[1.04] tracking-tight text-zinc-950 dark:text-white sm:text-7xl">
            언제나가,
            <br />
            출발을 정해요
          </h1>
          <Text className="mt-6 max-w-xl text-lg leading-8 text-zinc-600 dark:text-zinc-300 sm:text-xl sm:leading-9">
            언제나가는 도착 시간과 두 장소로 대중교통 경로를 살펴 출발 시간을 계산합니다.
          </Text>
          <Button href="/calculator" color="purple" className="mt-8">
            계산기에서 출발 시간 계산해 보기
          </Button>
        </div>
        <div aria-label="오전 9시까지 강남역에 도착하는 예시" className="rounded-3xl border border-zinc-200 bg-zinc-50 p-5 shadow-sm dark:border-zinc-700 dark:bg-zinc-900 sm:p-7">
          <div className="flex items-center justify-between border-b border-zinc-200 pb-4 dark:border-zinc-700">
            <p className="font-semibold text-zinc-950 dark:text-white">출발 시간 계산 예시</p>
            <span className="rounded-full bg-purple-100 px-3 py-1 text-xs font-semibold text-purple-800 dark:bg-purple-950 dark:text-purple-200">대중교통</span>
          </div>
          <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-3 py-8">
            <div>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">출발</p>
              <p className="mt-2 text-lg font-semibold text-zinc-950 dark:text-white">홍대입구역</p>
              <p className="mt-1 text-2xl font-bold text-purple-700 dark:text-purple-300">오전 8:10</p>
            </div>
            <div className="flex flex-col items-center text-zinc-400" aria-hidden="true">
              <span className="h-6 border-l border-dashed border-zinc-400" />
              <span className="my-1 text-xs">50분</span>
              <span className="h-6 border-l border-dashed border-zinc-400" />
            </div>
            <div className="text-right">
              <p className="text-xs text-zinc-500 dark:text-zinc-400">도착</p>
              <p className="mt-2 text-lg font-semibold text-zinc-950 dark:text-white">강남역</p>
              <p className="mt-1 text-2xl font-bold text-zinc-950 dark:text-white">오전 9:00</p>
            </div>
          </div>
          <p className="rounded-xl bg-white px-4 py-3 text-sm leading-6 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300">도착 시간에서 경로 이동 시간을 빼 출발 시간을 계산해요.</p>
        </div>
      </header>

      <section className={sectionClass} aria-labelledby="problem">
        <p className="text-sm font-semibold text-purple-700 dark:text-purple-300">왜 만들었나요</p>
        <h2 id="problem" className="mt-2 text-2xl font-semibold leading-tight text-zinc-950 dark:text-white sm:text-3xl">약속 시간은 알지만, 언제 나갈지는 헷갈릴 때</h2>
        <Text className="mt-4 max-w-3xl text-base leading-7 text-zinc-600 dark:text-zinc-300">도착할 장소와 시간을 정하고 나면 경로와 이동 시간을 찾아 출발 시각을 따로 계산하게 됩니다. 언제나가는 이 계산을 한곳에서 할 수 있도록 만들었습니다.</Text>
      </section>

      <section className={sectionClass} aria-labelledby="how-it-works">
        <p className="text-sm font-semibold text-purple-700 dark:text-purple-300">어떻게 계산하나요</p>
        <h2 id="how-it-works" className="mt-2 text-2xl font-semibold leading-tight text-zinc-950 dark:text-white sm:text-3xl">도착 시간에서 이동 시간을 빼요</h2>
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
        <p className="text-sm font-semibold text-purple-700 dark:text-purple-300">기능</p>
        <h2 id="features" className="mt-2 text-2xl font-semibold leading-tight text-zinc-950 dark:text-white sm:text-3xl">필요한 순간에 바로 쓰도록</h2>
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
        <p className="text-sm font-semibold text-purple-700 dark:text-purple-300">만든 방식</p>
        <h2 id="decisions" className="mt-2 text-2xl font-semibold leading-tight text-zinc-950 dark:text-white sm:text-3xl">계산은 간결하게, 데이터는 공식 API로</h2>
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

      <section className={sectionClass} aria-labelledby="contribution">
        <h2 id="contribution" className="text-2xl font-semibold leading-tight text-zinc-950 dark:text-white sm:text-3xl">
          맡은 일
        </h2>
        <Text className="mt-4 max-w-3xl leading-7 text-zinc-600 dark:text-zinc-300">
          Web 클라이언트와 배포를 맡았습니다.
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
