"use client";

import { useActionState } from "react";
import { submitContact } from "@/app/contact/actions";
import { LIMITS, type ContactField, type ContactState } from "@/lib/contact-rules";
import { consent } from "@/lib/consent";

type State = ContactState & { n: number };
const initial: State = { status: "idle", n: 0 };

const fields: { id: Exclude<ContactField, "consent" | "message">; label: string; type: string; placeholder: string; autoComplete: string }[] = [
  { id: "name", label: "성함", type: "text", placeholder: "성함을 입력해주세요.", autoComplete: "name" },
  { id: "phone", label: "연락처", type: "tel", placeholder: "연락처를 입력해주세요.", autoComplete: "tel" },
  { id: "email", label: "이메일", type: "email", placeholder: "이메일을 입력해주세요.", autoComplete: "email" },
];

function ErrorText({ id, text }: { id: string; text?: string }) {
  if (!text) return null;
  return (
    <span id={id} className="field-error">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v6M12 16.5v.5" />
      </svg>
      {text}
    </span>
  );
}

export function ContactForm() {
  const [state, formAction, pending] = useActionState(async (prev: State, fd: FormData): Promise<State> => {
    const next = await submitContact(prev, fd);
    return { ...next, n: prev.n + 1 };
  }, initial);

  if (state.status === "sent") {
    return (
      <div className="sent" role="status">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
          <path d="M5 12l5 5 9-10" />
        </svg>
        <div>
          <b>문의가 접수되었습니다.</b>
          <p>확인 후 연락드리겠습니다.</p>
        </div>
      </div>
    );
  }

  const errors = state.status === "invalid" ? state.errors : {};
  const values = state.status === "invalid" || state.status === "error" ? state.values : {};

  return (
    // key: 제출할 때마다 다시 그려 서버가 돌려준 값(defaultValue)을 채운다.
    <form key={state.n} action={formAction} className="form" noValidate>
      {state.status === "error" && (
        <p className="form-alert" role="alert">
          {state.message}
        </p>
      )}

      {fields.map((f) => (
        <div key={f.id} className="field">
          <label htmlFor={f.id}>
            {f.label}
            <span className="req" aria-hidden="true">•</span>
          </label>
          <input
            id={f.id}
            name={f.id}
            type={f.type}
            placeholder={f.placeholder}
            autoComplete={f.autoComplete}
            maxLength={LIMITS[f.id]}
            defaultValue={values[f.id] ?? ""}
            required
            aria-invalid={Boolean(errors[f.id])}
            aria-describedby={errors[f.id] ? `${f.id}-error` : undefined}
          />
          <ErrorText id={`${f.id}-error`} text={errors[f.id]} />
        </div>
      ))}

      <div className="field">
        <label htmlFor="message">
          문의내용
          <span className="req" aria-hidden="true">•</span>
        </label>
        <textarea
          id="message"
          name="message"
          placeholder="문의내용을 입력해주세요."
          maxLength={LIMITS.message}
          defaultValue={values.message ?? ""}
          required
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "message-error" : undefined}
        />
        <ErrorText id="message-error" text={errors.message} />
      </div>

      {/* 스팸 방지용 숨은 칸: 사람은 보지 못하고 봇만 채운다 */}
      <div className="hp" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="consent">
        <p className="consent-title">{consent.title}</p>
        <dl>
          {consent.rows.map((r) => (
            <div key={r.k}>
              <dt>{r.k}</dt>
              <dd>{r.v}</dd>
            </div>
          ))}
        </dl>
      </div>
      <div className="field">
        <label className="check" htmlFor="consent">
          <input
            id="consent"
            name="consent"
            type="checkbox"
            required
            aria-invalid={Boolean(errors.consent)}
            aria-describedby={errors.consent ? "consent-error" : undefined}
          />
          개인정보 수집·이용 및 국외 이전에 동의합니다. (필수)
        </label>
        <ErrorText id="consent-error" text={errors.consent} />
      </div>

      <div>
        <button type="submit" className="btn btn-primary" disabled={pending}>
          {pending ? "보내는 중…" : "작성하기"}
        </button>
      </div>
    </form>
  );
}
