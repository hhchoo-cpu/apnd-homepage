"use server";

import { parseContact, type ContactField, type ContactState } from "@/lib/contact-rules";
import { sendContactEmail } from "@/lib/send-contact";

const KEEP: ContactField[] = ["name", "phone", "email", "message"];

export async function submitContact(_prev: ContactState, formData: FormData): Promise<ContactState> {
  const { raw, isBot, result } = parseContact(formData);

  // 봇: 접수된 것처럼 응답하고 아무것도 보내지 않는다.
  if (isBot) return { status: "sent" };

  // 입력값을 다시 채워 주기 위해 돌려보낸다(동의 체크는 다시 하도록 비움).
  const values = Object.fromEntries(KEEP.map((k) => [k, raw[k]])) as Partial<Record<ContactField, string>>;

  if (!result.success) {
    const errors: Partial<Record<ContactField, string>> = {};
    for (const issue of result.error.issues) {
      const key = issue.path[0] as ContactField;
      if (!errors[key]) errors[key] = issue.message;
    }
    return { status: "invalid", errors, values };
  }

  const sent = await sendContactEmail(result.data);
  if (!sent.ok) {
    return {
      status: "error",
      values,
      message:
        sent.reason === "not_configured"
          ? "지금은 문의 접수 설정이 되어 있지 않습니다. 대표 이메일이나 대표전화로 문의해 주세요."
          : "문의를 보내지 못했습니다. 잠시 후 다시 시도하시거나 대표 이메일로 문의해 주세요.",
    };
  }
  return { status: "sent" };
}
