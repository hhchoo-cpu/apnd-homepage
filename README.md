# 에이판다파트너스 홈페이지 개편 (검토용 시안)

현재 운영 중인 https://www.apnd.xyz/ 를 빨간색(#D7141A) 포인트 색으로 다시 만든 검토용 사이트입니다.
**실제 홈페이지가 아니며**, 검색엔진 노출을 막아 두었습니다(`robots` noindex, `/robots.txt` 전체 차단).

## 원칙

- 섹션 구성과 문구는 현재 사이트 그대로 둡니다(색만 바꿈).
- 원문을 확보하지 못한 문구와 이미지는 지어내지 않고, 노란 메모가 붙은 빈 자리로 둡니다.
- 회사 정보(사업자등록번호, 전화, 주소)는 `lib/site.ts` 한 곳에 있습니다. 게시 전 원본과 대조합니다.
- 문의 폼은 접수하지 않습니다(받을 서버 없음, 개인정보 보호). 화면만 비활성 상태로 둡니다.

## 색

| 용도 | 값 | 흰 배경 명암비 |
|---|---|---|
| 브랜드 | `#D7141A` | 5.24:1 (WCAG AA 통과) |
| 브랜드 hover | `#B01015` | 더 어두움 |
| 오류 | `#B42318` + 아이콘 | 브랜드와 구분 |

## 실행

```bash
npm install
npm run dev     # http://localhost:3000
npm run build
npm run lint
node scripts/test-contact-rules.ts   # 문의 폼 입력 규칙 검사
node --conditions=react-server scripts/test-contact-email.ts   # 메일 본문·설정 없음 처리 검사(발송 안 함)
```

## 문의 폼 이메일 발송 (Resend)

- Vercel Marketplace의 Resend 연동(`resend-email-cyclamen-ridge`). 리전: 도쿄(ap-northeast-1). 등록 도메인: `mail.apnd.xyz`(DNS 미인증).
- 흐름: `components/contact-form.tsx` → Server Action `app/contact/actions.ts` → `lib/send-contact.ts`. 입력 규칙은 `lib/contact-rules.ts`이며 서버가 다시 검사한다.
- 메일은 일반 텍스트로 보낸다(HTML 해석 없음). 답장 주소는 문의자 이메일. 서버 로그에는 개인정보를 남기지 않는다.
- 동의 문구는 `lib/consent.ts`의 **초안**이며 준법감시 검토가 필요하다. 문구를 바꾸면 `CONSENT_VERSION`도 바꾼다.

| 환경변수 | 내용 |
|---|---|
| `RESEND_API_KEY` | Resend 연동이 자동으로 넣음 |
| `CONTACT_TO` | 받는 주소. 현재 Production은 Resend 시험용 `delivered@resend.dev`(담당자에게 안 감, 화면에 표시됨) |
| `CONTACT_FROM` | 보내는 주소(선택). 기본값 `onboarding@resend.dev`. 도메인 인증 후 `noreply@mail.apnd.xyz` 등으로 변경 |

도메인 인증 전에는 Resend 계정 소유자 이메일에만 보낼 수 있다. 실제 담당자 주소로 받으려면 `mail.apnd.xyz` DNS 인증(개발자) 후 `CONTACT_TO`·`CONTACT_FROM`을 바꾼다.

## 문구와 이미지

- 문구: `lib/copy.ts`. apnd.xyz PC 화면 HTML에서 직접 옮겼다. 원문과 다른 곳은 파일 맨 위 주석에 적었다.
- 회사 로고: 원본 파란 APND 로고의 색만 바꿨다(`public/images/apnd-logo-red.png`, `-white.png`). 원본은 `public/images/original/`.
- 파트너사 로고, ISO 인증 마크, 본디즈 로고: apnd.xyz 원본 파일 그대로(색 변경 없음).
- 큐브, 앱 화면 그림(`*.svg`): 새로 그린 예시 그림. 금액·수익률 같은 숫자는 넣지 않았다.

## 남은 일

- 문의 수신 주소 결정 — 지금은 시험용 주소로만 감
- 동의 문구 준법감시 검토(보유 기간, 수탁자 법인 정보 확정), 개인정보처리방침에 Resend 위탁·국외 이전 반영
- `mail.apnd.xyz` 발송 도메인 DNS 인증 — 개발자와 상의
- 폼 남용 방지 강화(요청 횟수 제한, 봇 차단) — 실제 공개 전
- apnd.xyz 도메인 연결 — 개발자와 상의 후 결정(DNS 변경 필요)
