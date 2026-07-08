import assert from "node:assert/strict";
import { beforeEach, describe, it, mock } from "node:test";

process.env.NEXT_PUBLIC_API_ENDPOINT = "http://localhost:8080";

function mockResponse(body: unknown, status = 200, ok = true): Response {
  return {
    ok,
    status,
    json: async () => body,
  } as Response;
}

function mockNonJsonResponse(status: number): Response {
  return {
    ok: false,
    status,
    json: async () => {
      throw new Error("not json");
    },
  } as unknown as Response;
}

const fetchMock = mock.fn<typeof fetch>(async () => ({} as Response));
globalThis.fetch = fetchMock;

const {
  ApiError,
  buildDepartureTimeUrl,
  buildSearchPlacesUrl,
  getDepartureTime,
  searchPlaces,
} = await import("./api.ts");
const { Transportation } = await import("../types/api.ts");

describe("buildSearchPlacesUrl", () => {
  it("encodes the required placeName parameter", () => {
    const url = buildSearchPlacesUrl({ placeName: "\uac15\ub0a8\uc5ed" });
    assert.ok(url.includes("placeName=%EA%B0%95%EB%82%A8%EC%97%AD"));
  });

  it("includes optional long and lat parameters as numbers", () => {
    const url = buildSearchPlacesUrl({
      placeName: "\uac15\ub0a8\uc5ed",
      long: 127.02,
      lat: 37.49,
    });
    assert.ok(url.includes("long=127.02"));
    assert.ok(url.includes("lat=37.49"));
  });

  it("omits optional coordinates when not provided", () => {
    const url = buildSearchPlacesUrl({ placeName: "\uc11c\uc6b8\uc5ed" });
    assert.ok(!url.includes("long="));
    assert.ok(!url.includes("lat="));
  });

  it("targets the /places endpoint", () => {
    const url = buildSearchPlacesUrl({ placeName: "\uac15\ub0a8\uc5ed" });
    assert.ok(url.endsWith("/places?placeName=%EA%B0%95%EB%82%A8%EC%97%AD"));
  });
});

describe("searchPlaces", () => {
  beforeEach(() => fetchMock.mock.resetCalls());

  it("calls GET /places through the shared API fetch with default JSON headers", async () => {
    const places = [
      {
        id: "8133275",
        name: "\uac15\ub0a8\uc5ed",
        address: "\uc11c\uc6b8 \uac15\ub0a8\uad6c \uac15\ub0a8\ub300\ub85c 396",
        longitude: 127.027619,
        latitude: 37.497952,
      },
    ];

    fetchMock.mock.mockImplementationOnce(async () =>
      mockResponse(places)
    );

    const result = await searchPlaces({ placeName: "\uac15\ub0a8\uc5ed" });

    assert.equal(fetchMock.mock.callCount(), 1);
    const requestUrl = new URL(
      String(fetchMock.mock.calls[0].arguments[0])
    );
    const requestOptions = fetchMock.mock.calls[0].arguments[1] as RequestInit;
    assert.ok(requestUrl.toString().startsWith("http://localhost:8080/places?"));
    assert.ok(requestUrl.searchParams.has("placeName"));
    assert.equal(new Headers(requestOptions.headers).get("Accept"), "application/json");
    assert.deepEqual(result, places);
  });

  it("includes numeric coordinates in the request when provided", async () => {
    fetchMock.mock.mockImplementationOnce(async () => mockResponse([]));

    await searchPlaces({
      placeName: "\uac15\ub0a8\uc5ed",
      long: 127.02,
      lat: 37.49,
    });

    const requestUrl = new URL(String(fetchMock.mock.calls[0].arguments[0]));
    assert.ok(requestUrl.searchParams.get("long") === "127.02");
    assert.ok(requestUrl.searchParams.get("lat") === "37.49");
  });

  it("throws ApiError when the response is not ok", async () => {
    fetchMock.mock.mockImplementationOnce(async () =>
      mockResponse({ message: "server error" }, 500, false)
    );

    await assert.rejects(
      async () => searchPlaces({ placeName: "\uac15\ub0a8\uc5ed" }),
      (err: Error) =>
        err instanceof ApiError &&
        err.message === "server error" &&
        err.status === 500
    );
  });

  it("explains non-JSON 403 responses as CORS configuration errors", async () => {
    fetchMock.mock.mockImplementationOnce(async () => mockNonJsonResponse(403));

    await assert.rejects(
      async () => searchPlaces({ placeName: "\uac15\ub0a8\uc5ed" }),
      (err: Error) =>
        err instanceof ApiError &&
        err.message ===
          "프론트엔드 주소가 백엔드 CORS 허용 목록에 없어요. spring.cors.allowed-origins 설정을 확인해 주세요." &&
        err.status === 403
    );
  });
});

describe("buildDepartureTimeUrl", () => {
  const departure = {
    id: "8133275",
    name: "\uac15\ub0a8\uc5ed",
    address: "\uc11c\uc6b8 \uac15\ub0a8\uad6c \uac15\ub0a8\ub300\ub85c 396",
    longitude: 127.027619,
    latitude: 37.497952,
  };

  const arrival = {
    id: "8159113",
    name: "\uc11c\uc6b8\uc5ed",
    address: "\uc11c\uc6b8 \uc911\uad6c \ud55c\uac15\ub300\ub85c 405",
    longitude: 126.972559,
    latitude: 37.555134,
  };

  it("includes all documented query parameters", () => {
    const url = buildDepartureTimeUrl({
      departure,
      arrival,
      arrivalTime: "2026-06-23T09:00:00",
      transportation: Transportation.Pubtrans,
    });

    assert.ok(url.includes("departure_id=8133275"));
    assert.ok(url.includes("departure_name=%EA%B0%95%EB%82%A8%EC%97%AD"));
    assert.ok(
      url.includes("departure_address=") &&
        decodeURIComponent(
          url
            .split("departure_address=")[1]
            .split("&")[0]
            .replace(/\+/g, "%20")
        ) ===
          "\uc11c\uc6b8 \uac15\ub0a8\uad6c \uac15\ub0a8\ub300\ub85c 396"
    );
    assert.ok(url.includes("departure_longitude=127.027619"));
    assert.ok(url.includes("departure_latitude=37.497952"));

    assert.ok(url.includes("arrival_id=8159113"));
    assert.ok(url.includes("arrival_name=%EC%84%9C%EC%9A%B8%EC%97%AD"));
    assert.ok(url.includes("arrival_longitude=126.972559"));
    assert.ok(url.includes("arrival_latitude=37.555134"));

    assert.ok(url.includes("arrival_time=2026-06-23T09%3A00%3A00"));
    assert.ok(url.includes("transportation=PUBTRANS"));
  });

  it("targets the /departure-time endpoint", () => {
    const url = buildDepartureTimeUrl({
      departure,
      arrival,
      arrivalTime: "2026-06-23T09:00:00",
      transportation: Transportation.Pubtrans,
    });
    assert.ok(url.includes("/departure-time?"));
  });

  it("omits longitude and latitude when a place does not have them", () => {
    const placeWithoutCoordinates = {
      id: "1",
      name: "여의도",
      address: "서울 영등포구",
    };
    const url = buildDepartureTimeUrl({
      departure: placeWithoutCoordinates,
      arrival,
      arrivalTime: "2026-06-23T09:00:00",
      transportation: Transportation.Pubtrans,
    });

    assert.ok(!url.includes("departure_longitude="));
    assert.ok(!url.includes("departure_latitude="));
    assert.ok(url.includes("arrival_longitude=126.972559"));
    assert.ok(url.includes("arrival_latitude=37.555134"));
  });

  it("uses a local ISO-8601 arrival_time without a trailing Z", () => {
    const url = buildDepartureTimeUrl({
      departure,
      arrival,
      arrivalTime: "2026-06-23T09:00:00",
      transportation: Transportation.Pubtrans,
    });

    assert.ok(url.includes("arrival_time=2026-06-23T09%3A00%3A00"));
    assert.ok(!url.endsWith("Z"));
    assert.ok(!url.includes("arrival_time=2026-06-23T09%3A00%3A00Z"));
  });
});

describe("getDepartureTime", () => {
  beforeEach(() => fetchMock.mock.resetCalls());

  const departure = {
    id: "8133275",
    name: "\uac15\ub0a8\uc5ed",
    address: "\uc11c\uc6b8 \uac15\ub0a8\uad6c \uac15\ub0a8\ub300\ub85c 396",
    longitude: 127.027619,
    latitude: 37.497952,
  };

  const arrival = {
    id: "8159113",
    name: "\uc11c\uc6b8\uc5ed",
    address: "\uc11c\uc6b8 \uc911\uad6c \ud55c\uac15\ub300\ub85c 405",
    longitude: 126.972559,
    latitude: 37.555134,
  };

  it("calls GET /departure-time with full places and returns a path", async () => {
    const path = {
      departureTime: "2026-06-23T08:30:00",
      duration: 30,
      routes: [
        {
          type: "SUBWAY",
          duration: 30,
          vehicles: [
            {
              name: "2\ud638\uc120",
              color: "#009D3E",
              darkColor: "#00A650",
              departure: "\uac15\ub0a8",
              arrival: "\uc2dc\uccad",
            },
          ],
        },
      ],
    };

    fetchMock.mock.mockImplementationOnce(async () => mockResponse(path));

    const result = await getDepartureTime({
      departure,
      arrival,
      arrivalTime: "2026-06-23T09:00:00",
      transportation: Transportation.Pubtrans,
    });

    assert.equal(fetchMock.mock.callCount(), 1);
    const requestUrl = new URL(String(fetchMock.mock.calls[0].arguments[0]));
    assert.ok(
      requestUrl.toString().startsWith("http://localhost:8080/departure-time?")
    );
    assert.ok(requestUrl.searchParams.get("departure_id") === "8133275");
    assert.ok(requestUrl.searchParams.get("arrival_id") === "8159113");
    assert.deepEqual(result, path);
  });
});
