import { z } from "zod";

// 문의 폼 입력 규칙. 화면과 서버가 같은 규칙을 쓴다(서버에서 반드시 다시 검사).
export const LIMITS = {
  name: 50,
  phone: 20,
  email: 254,
  message: 2000,
} as const;

/** 앞뒤 공백 제거 + 제어문자 제거(줄바꿈은 문의내용에서만 허용). */
const oneLine = (s: string) => s.replace(/[\u0000-\u001f\u007f]/g, " ").trim();
const multiLine = (s: string) => s.replace(/\r\n?/g, "\n").replace(/[\u0000-\u0009\u000b-\u001f\u007f]/g, " ").trim();

export const contactSchema = z.object({
  name: z
    .string()
    .transform(oneLine)
    .pipe(z.string().min(1, "성함을 입력해주세요.").max(LIMITS.name, `성함은 ${LIMITS.name}자 이내로 입력해주세요.`)),
  phone: z
    .string()
    .transform(oneLine)
    .pipe(
      z
        .string()
        .min(1, "연락처를 입력해주세요.")
        .max(LIMITS.phone, "연락처 형식을 확인해주세요.")
        .regex(/^\+?[0-9][0-9\s-]*[0-9]$/, "연락처는 숫자와 하이픈(-)만 입력해주세요.")
        .refine((v) => {
          const digits = v.replace(/\D/g, "").length;
          return digits >= 9 && digits <= 15;
        }, "연락처 형식을 확인해주세요."),
    ),
  email: z
    .string()
    .transform(oneLine)
    .pipe(z.string().min(1, "이메일을 입력해주세요.").max(LIMITS.email, "이메일 형식을 확인해주세요.").email("이메일 형식을 확인해주세요.")),
  message: z
    .string()
    .transform(multiLine)
    .pipe(z.string().min(1, "문의내용을 입력해주세요.").max(LIMITS.message, `문의내용은 ${LIMITS.message}자 이내로 입력해주세요.`)),
  consent: z.literal("on", { error: "개인정보 수집·이용 및 국외 이전에 동의해주세요." }),
});

export type ContactInput = z.infer<typeof contactSchema>;
export type ContactField = keyof ContactInput;

export type ContactState =
  | { status: "idle" }
  | { status: "invalid"; errors: Partial<Record<ContactField, string>>; values: Partial<Record<ContactField, string>> }
  | { status: "sent" }
  | { status: "error"; message: string; values: Partial<Record<ContactField, string>> };

/** FormData → 검증. 스팸 방지용 숨은 칸(website)이 채워져 있으면 봇으로 본다. */
export function parseContact(formData: FormData) {
  const raw = {
    name: String(formData.get("name") ?? ""),
    phone: String(formData.get("phone") ?? ""),
    email: String(formData.get("email") ?? ""),
    message: String(formData.get("message") ?? ""),
    consent: String(formData.get("consent") ?? ""),
  };
  const isBot = String(formData.get("website") ?? "").length > 0;
  const result = contactSchema.safeParse(raw);
  return { raw, isBot, result };
}
