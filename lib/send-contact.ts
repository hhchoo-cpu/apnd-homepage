import "server-only";
import { Resend } from "resend";
import type { ContactInput } from "./contact-rules.ts";
import { CONSENT_VERSION } from "./consent.ts";

// 환경변수
// - RESEND_API_KEY  : Vercel Marketplace(Resend) 연동이 자동으로 넣는다.
// - CONTACT_TO      : 문의 메일을 받을 주소(필수). 도메인 인증 전에는 Resend 계정 소유자 주소만 가능.
// - CONTACT_FROM    : 보내는 주소(선택). 기본값은 Resend 테스트 발신 주소.
//                     mail.apnd.xyz 인증 후 "에이판다파트너스 홈페이지 <noreply@mail.apnd.xyz>" 로 바꾼다.
const DEFAULT_FROM = "에이판다파트너스 홈페이지 <onboarding@resend.dev>";

export type SendResult = { ok: true } | { ok: false; reason: "not_configured" | "send_failed" };

function kstNow() {
  return new Intl.DateTimeFormat("ko-KR", {
    timeZone: "Asia/Seoul",
    dateStyle: "long",
    timeStyle: "medium",
  }).format(new Date());
}

export function buildContactEmail(input: ContactInput, receivedAt: string) {
  const subject = `[홈페이지 문의] ${input.name}`;
  const text = [
    "에이판다파트너스 홈페이지 문의하기 폼으로 접수된 문의입니다.",
    "(검토용 사이트 · 내부 테스트)",
    "",
    `접수 시각: ${receivedAt} (KST)`,
    `성함: ${input.name}`,
    `연락처: ${input.phone}`,
    `이메일: ${input.email}`,
    "",
    "[문의내용]",
    input.message,
    "",
    `개인정보 수집·이용 및 국외 이전 동의: 동의함 (동의 문구 ${CONSENT_VERSION})`,
  ].join("\n");
  return { subject, text };
}

export async function sendContactEmail(input: ContactInput): Promise<SendResult> {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO?.trim();
  if (!apiKey || !to) {
    console.error("[contact] 발송 설정 없음:", { hasApiKey: Boolean(apiKey), hasContactTo: Boolean(to) });
    return { ok: false, reason: "not_configured" };
  }

  const { subject, text } = buildContactEmail(input, kstNow());
  const resend = new Resend(apiKey);
  try {
    const { error } = await resend.emails.send({
      from: process.env.CONTACT_FROM?.trim() || DEFAULT_FROM,
      to,
      replyTo: input.email,
      subject,
      text,
    });
    if (error) {
      // 개인정보는 남기지 않고 오류 종류만 기록
      console.error("[contact] Resend 오류:", { name: error.name, message: error.message });
      return { ok: false, reason: "send_failed" };
    }
    return { ok: true };
  } catch (e) {
    console.error("[contact] 발송 예외:", e instanceof Error ? e.name : "unknown");
    return { ok: false, reason: "send_failed" };
  }
}
