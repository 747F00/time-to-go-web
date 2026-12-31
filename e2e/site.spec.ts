import { type Page, expect, test } from "@playwright/test";

const pages = [
  { path: "/", heading: "언제 출발해야 할지" },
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
    await expect(page.getByRole("heading")).toContainText(heading);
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
  await page.getByRole("link", { name: "좋아요" }).click();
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
