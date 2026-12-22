import { createServerFn } from "@tanstack/react-start";
import { getRequestHost } from "@tanstack/react-start/server";

/** The host the visitor asked for, e.g. "mockaloud.com". */
export const requestHost = createServerFn({ method: "GET" }).handler(() =>
  getRequestHost({ xForwardedHost: true }),
);
