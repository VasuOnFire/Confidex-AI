import type { ZodTypeAny } from "zod";
import { badRequest } from "./errors";

export const parseBody = <T extends ZodTypeAny>(schema: T, body: unknown) => {
  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    const issue = parsed.error.issues[0];
    throw badRequest(issue ? `${issue.path.join(".") || "body"}: ${issue.message}` : "Invalid request body");
  }
  return parsed.data;
};

export const parseQuery = <T extends ZodTypeAny>(schema: T, query: unknown) => {
  const parsed = schema.safeParse(query);
  if (!parsed.success) {
    const issue = parsed.error.issues[0];
    throw badRequest(issue ? `${issue.path.join(".") || "query"}: ${issue.message}` : "Invalid query");
  }
  return parsed.data;
};
