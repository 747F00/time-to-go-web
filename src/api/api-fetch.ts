import returnFetch from "return-fetch";

import { env } from "../entities/env.ts";

export const apiFetch = returnFetch({
  baseUrl: env.API_ENDPOINT,
  headers: {
    Accept: "application/json",
  },
});
