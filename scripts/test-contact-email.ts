// 실행: node --conditions=react-server scripts/test-contact-email.ts
// 메일 본문 생성과 "설정 없음" 처리를 실제 발송 없이 확인한다.
import assert from "node:assert/strict";
import { parseContact } from "../lib/contact-rules.ts";
import { buildContactEmail, sendContactEmail } from "../lib/send-contact.ts";

const f = new FormData();
for (const [k, v] of Object.entries({
  name: "홍\r\n길동",
  phone: "010-1234-5678",
  email: "tester@example.com",
  message: "<b>굵게</b>\n둘째 줄 1,234,567원 3.5%",
  consent: "on",
})) f.set(k, v);

const r = parseContact(f).result;
assert.ok(r.success);
const { subject, text } = buildContactEmail(r.data, "2026년 12월 23일 오후 12:00:00");

assert.equal(subject.includes("\n") || subject.includes("\r"), false, "제목에 줄바꿈 없음");
assert.equal(subject, "[홈페이지 문의] 홍  길동");
assert.ok(text.includes("<b>굵게</b>"), "HTML은 해석하지 않고 글자 그대로");
assert.ok(text.includes("1,234,567원 3.5%"), "숫자 그대로");
assert.ok(text.includes("연락처: 010-1234-5678"));
assert.ok(text.includes("동의함 (동의 문구 초안-2026-12-23)"));
console.log("ok - 메일 제목·본문");

// 환경변수가 없으면 보내지 않고 not_configured
delete process.env.RESEND_API_KEY;
delete process.env.CONTACT_TO;
const res = await sendContactEmail(r.data);
assert.deepEqual(res, { ok: false, reason: "not_configured" });
console.log("ok - 설정 없으면 발송 안 함");
console.log("\n2개 모두 통과");
