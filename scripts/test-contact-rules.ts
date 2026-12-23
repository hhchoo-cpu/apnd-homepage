// 실행: node scripts/test-contact-rules.ts
import assert from "node:assert/strict";
import { parseContact } from "../lib/contact-rules.ts";

function form(v: Record<string, string>) {
  const f = new FormData();
  for (const [k, val] of Object.entries(v)) f.set(k, val);
  return f;
}
const ok = { name: "홍길동", phone: "010-1234-5678", email: "a@example.com", message: "문의합니다.", consent: "on" };

let n = 0;
function check(label: string, fn: () => void) {
  fn();
  n++;
  console.log("ok -", label);
}

check("정상 입력 통과 + 앞뒤 공백 제거", () => {
  const r = parseContact(form({ ...ok, name: "  홍길동  " })).result;
  assert.equal(r.success, true);
  assert.equal(r.success && r.data.name, "홍길동");
});
check("동의 안 하면 실패", () => {
  const r = parseContact(form({ ...ok, consent: "" })).result;
  assert.equal(r.success, false);
});
check("빈 성함 실패", () => {
  assert.equal(parseContact(form({ ...ok, name: "   " })).result.success, false);
});
check("성함 50자 통과, 51자 실패", () => {
  assert.equal(parseContact(form({ ...ok, name: "가".repeat(50) })).result.success, true);
  assert.equal(parseContact(form({ ...ok, name: "가".repeat(51) })).result.success, false);
});
check("연락처: 하이픈/국제번호 통과, 문자 포함 실패, 숫자 8자리 실패", () => {
  assert.equal(parseContact(form({ ...ok, phone: "02-6959-1454" })).result.success, true);
  assert.equal(parseContact(form({ ...ok, phone: "+82 10 1234 5678" })).result.success, true);
  assert.equal(parseContact(form({ ...ok, phone: "010-abcd-5678" })).result.success, false);
  assert.equal(parseContact(form({ ...ok, phone: "1234-5678" })).result.success, false);
});
check("이메일 형식 오류 실패", () => {
  assert.equal(parseContact(form({ ...ok, email: "contact@" })).result.success, false);
});
check("문의내용 2000자 통과, 2001자 실패, 줄바꿈 유지", () => {
  assert.equal(parseContact(form({ ...ok, message: "a".repeat(2000) })).result.success, true);
  assert.equal(parseContact(form({ ...ok, message: "a".repeat(2001) })).result.success, false);
  const r = parseContact(form({ ...ok, message: "첫 줄\r\n둘째 줄" })).result;
  assert.equal(r.success && r.data.message, "첫 줄\n둘째 줄");
});
check("성함의 줄바꿈·제어문자는 공백으로 (메일 헤더 주입 방지)", () => {
  const r = parseContact(form({ ...ok, name: "홍\r\nBcc: x@y.z" })).result;
  assert.equal(r.success && r.data.name.includes("\n"), false);
});
check("숨은 칸(website)이 채워지면 봇 판정", () => {
  assert.equal(parseContact(form({ ...ok, website: "http://spam" })).isBot, true);
  assert.equal(parseContact(form(ok)).isBot, false);
});

console.log(`\n${n}개 모두 통과`);
