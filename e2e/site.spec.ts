import { type Page, expect, test } from "@playwright/test";

const pages = [
  { path: "/", heading: "언제나가" },
  { path: "/calculator/", heading: "몇시까지 가야하나요?" },
  { path: "/directions/", heading: "계산 결과가 없어요!" },
];

const place = { id: "1", name: "강남역", address: "서울 강남구" };

async function fillArrivalTime(page: Page) {
  await page.getByLabel("도착 시간").fill("2099-01-01T09:00");
  await page.getByRole("button", { name: "확인" }).click();
  await expect(page.getByRole("heading")).toHaveText("어디로 가야하나요?");
}

async function choosePlace(page: Page, label: string) {
  await page.getByRole("combobox", { name: label }).fill(place.name);
  await page.getByRole("option", { name: place.name }).click();
  await page.getByRole("button", { name: "확인" }).click();
}

for (const { path, heading } of pages) {
  test(`${path} opens directly with all of its assets`, async ({
    page,
    baseURL,
  }) => {
    const failures: string[] = [];
    page.on("response", (response) => {
      if (response.url().startsWith(baseURL!) && !response.ok()) {
        failures.push(`${response.status()} ${response.url()}`);
      }
    });
    page.on("requestfailed", (request) => {
      if (request.url().startsWith(baseURL!)) {
        failures.push(`failed ${request.url()}`);
      }
    });
    page.on("pageerror", (error) => failures.push(error.message));

    const response = await page.goto(path, { waitUntil: "networkidle" });

    expect(response?.status()).toBe(200);
    await expect(page).toHaveTitle("언제나가");
    await expect(page.locator("html")).toHaveAttribute("lang", "ko");
    const descriptions = page.locator('meta[name="description"]');
    await expect(descriptions).toHaveCount(1);
    await expect(descriptions).toHaveAttribute(
      "content",
      "대중교통 출발 시간을 계산하고 경로를 확인할 수 있는 서비스입니다."
    );
    await expect(page.getByRole("heading").first()).toContainText(heading);
    expect(failures).toEqual([]);
  });
}

test("the installed site resolves its icons and start address", async ({
  page,
}) => {
  await page.goto("/");

  // Browsers fetch these lazily, so request every linked resource explicitly.
  const linked = await page
    .locator("link[href]")
    .evaluateAll((links) => links.map((link) => (link as HTMLLinkElement).href));
  const manifestUrl = await page
    .locator('link[rel="manifest"]')
    .evaluate((link) => (link as HTMLLinkElement).href);
  const manifest = await (await page.request.get(manifestUrl)).json();
  expect(manifest.start_url).toBe("/calculator");
  const startUrl = new URL(manifest.start_url, manifestUrl).href;
  const icons = manifest.icons.map(
    ({ src }: { src: string }) => new URL(src, manifestUrl).href
  );
  expect(icons).not.toEqual([]);

  for (const url of [...linked, ...icons]) {
    await expect(await page.request.get(url), url).toBeOK();
  }
  await page.goto(startUrl);
  await expect(page.getByRole("heading")).toContainText(pages[1].heading);
});

test("internal links lead through the calculator to directions and back", async ({
  page,
}) => {
  await page.route("**/places?*", (route) => route.fulfill({ json: [place] }));
  await page.route("**/departure-time?*", (route) =>
    route.fulfill({
      json: {
        departureTime: "2099-01-01T08:30:00",
        duration: 30,
        routes: [{ type: "WALKING", duration: 30, vehicles: [] }],
      },
    })
  );

  await page.goto("/");
  await page.getByRole("link", { name: "계산기에서 출발 시간 계산해 보기" }).click();
  await expect(page).toHaveURL("/calculator/");

  await fillArrivalTime(page);
  await choosePlace(page, "도착지");
  await choosePlace(page, "출발지");
  // The directions link only appears after choosing a transportation explicitly.
  await page.getByRole("button", { name: "교통수단" }).click();
  await page.getByRole("option", { name: "대중교통" }).click();
  await page.getByRole("button", { name: "확인" }).click();

  await page.getByRole("link", { name: "자세히 알려주세요" }).click();
  await expect(page).toHaveURL("/directions/");
  await expect(page.getByRole("heading")).toHaveText("생각해본 경로에요");

  await page.getByRole("link", { name: "닫기" }).click();
  await expect(page).toHaveURL("/calculator/");
});

test("the homepage introduces the project and names its links", async ({
  page,
}) => {
  const apiRequests: string[] = [];
  await page.addInitScript(() => {
    const calls: string[] = [];
    Object.defineProperty(window, "__permissionCalls", { value: calls });
    Object.defineProperty(navigator, "permissions", {
      value: new Proxy(navigator.permissions, {
        get(target, property, receiver) {
          if (property === "query") {
            return (...args: [PermissionDescriptor]) => {
              calls.push(`permissions.query:${args[0].name}`);
              return target.query(...args);
            };
          }
          return Reflect.get(target, property, receiver);
        },
      }),
    });
    Object.defineProperty(navigator, "geolocation", {
      value: new Proxy(navigator.geolocation, {
        get(target, property, receiver) {
          if (property === "getCurrentPosition" || property === "watchPosition") {
            return () => calls.push(`geolocation.${String(property)}`);
          }
          return Reflect.get(target, property, receiver);
        },
      }),
    });
  });
  page.on("request", (request) => {
    if (/\/places(?:\?|$)|\/departure-time(?:\?|$)/.test(request.url())) {
      apiRequests.push(request.url());
    }
  });

  await page.goto("/");

  const headings = await page.getByRole("heading").allTextContents();
  expect(headings.length).toBeGreaterThanOrEqual(6);
  expect(headings[0]).toContain("언제나가");
  await expect(page.getByRole("link", { name: "계산기에서 출발 시간 계산해 보기" })).toHaveAttribute("href", "/calculator/");
  await expect(page.getByRole("link", { name: "Web 저장소 보기" })).toHaveAttribute("href", "https://github.com/747F00/time-to-go-web");
  await expect(page.getByRole("link", { name: "API 저장소 보기" })).toHaveAttribute("href", "https://github.com/747F00/time-to-go-api");
  await expect(page.getByRole("link", { name: "포트폴리오 보기" })).toHaveAttribute("href", "https://portfolio.seheon.kr/");

  const feature = (name: string) =>
    page.getByRole("heading", { name }).locator("xpath=..");
  const available = feature("장소 검색");
  const calculation = feature("출발 시간 계산");
  const monitoring = feature("여정 모니터링");
  const alerts = feature("출발 알림");
  await expect(available).not.toContainText("출시 예정");
  await expect(calculation).not.toContainText("출시 예정");
  await expect(monitoring).toContainText("출시 예정");
  await expect(alerts).toContainText("출시 예정");
  await expect(page.getByText("출시 예정", { exact: true })).toHaveCount(2);
  expect(apiRequests).toEqual([]);
  expect(await page.evaluate(() => (window as unknown as { __permissionCalls: string[] }).__permissionCalls)).toEqual([]);
});

for (const viewport of [
  { name: "phone", width: 390, height: 844 },
  { name: "desktop", width: 1440, height: 1000 },
]) {
  test(`homepage fits ${viewport.name} width and links are keyboard reachable`, async ({
    page,
  }) => {
    await page.setViewportSize(viewport);
    await page.goto("/");
    const dimensions = await page.evaluate(() => ({
      document: document.documentElement.scrollWidth,
      viewport: document.documentElement.clientWidth,
    }));
    expect(dimensions.document).toBeLessThanOrEqual(dimensions.viewport);

    const link = page.getByRole("link", { name: "계산기에서 출발 시간 계산해 보기" });
    await page.keyboard.press("Tab");
    await expect(link).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(page).toHaveURL("/calculator/");
  });
}

test("an unknown address shows the not-found page", async ({ page }) => {
  const response = await page.goto("/unknown/address");

  expect(response?.status()).toBe(404);
  await expect(page.getByText("This page could not be found.")).toBeVisible();
});

test("the calculator stays usable when the API is unavailable", async ({
  page,
}) => {
  await page.route("**/places?*", (route) => route.abort());
  await page.goto("/calculator/");
  await fillArrivalTime(page);

  const arrival = page.getByRole("combobox", { name: "도착지" });
  await arrival.fill("강남역");
  await expect(page.getByText("Failed to fetch")).toBeVisible();

  await page.unroute("**/places?*");
  await page.route("**/places?*", (route) => route.fulfill({ json: [place] }));
  await arrival.fill("강남");
  await page.getByRole("option", { name: place.name }).click();
  await page.getByRole("button", { name: "확인" }).click();
  await expect(page.getByRole("heading")).toHaveText("어디에서 출발하나요?");
});
