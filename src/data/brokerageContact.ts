export const emailAddress = "danilo@wyngroup.com";

export function inquiryEmail(subject: string, prompts: readonly string[] = []) {
  const url = `mailto:${emailAddress}?subject=${encodeURIComponent(subject)}`;
  if (prompts.length === 0) return url;
  const body = ["Hi Danilo,", "", ...prompts, ""].join("\r\n");
  return `${url}&body=${encodeURIComponent(body)}`;
}

export const ownerInquiry = inquiryEmail("Twin Cities investment property inquiry", [
  "Property address or listing link:",
  "Decision I’m weighing:",
  "My timing:",
]);

export const tenantInquiry = inquiryEmail("Twin Cities space requirement inquiry", [
  "Business or intended use:",
  "Preferred area:",
  "Approximate square footage:",
  "Target move-in date:",
]);
