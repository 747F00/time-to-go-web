import { ApiError } from "./api-error.ts";

export async function handleResponse<T>(response: Response): Promise<T> {
  if (!response.ok) {
    if (response.status === 403) {
      throw new ApiError(
        "프론트엔드 주소가 백엔드 CORS 허용 목록에 없어요. spring.cors.allowed-origins 설정을 확인해 주세요.",
        response.status
      );
    }

    const body = (await response.json().catch(() => ({}))) as {
      message?: string;
    };
    throw new ApiError(
      body.message ?? `Request failed with status ${response.status}`,
      response.status
    );
  }

  return response.json() as Promise<T>;
}
