import createFetchClient from "openapi-fetch";
import createQueryClient from "openapi-react-query";
import type { paths } from "./schema";

export const fetchClient = createFetchClient<paths>({
	baseUrl: import.meta.env.VITE_API_URL ?? "http://localhost:8000",
});

export const $api = createQueryClient(fetchClient);
