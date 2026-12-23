import type { Metadata } from "next";
import { Note } from "@/components/site-chrome";
import { company } from "@/lib/site";

export const metadata: Metadata = { title: "문의하기" };

// 검토용 배포에서는 문의를 접수하지 않는다(받을 서버가 없음, 개인정보 보호).
// 입력칸은 모두 비활성 상태로 화면만 보여 준다.
const fields = [
  { id: "name", label: "성함", type: "text" },
  { id: "phone", label: "연락처", type: "tel" },
  { id: "email", label: "이메일", type: "email" },
] as const;

export default function ContactPage() {
  return (
    <section className="block page-top gray">
      <div className="wrap">
        <div className="sec-head">
          <span className="eyebrow">Contact</span>
          <h1>문의하기</h1>
          <p>에이판다에 대해 궁금하신 내용을 남겨주시면 확인 후 연락드리겠습니다.</p>
        </div>

        <div className="contact-grid">
          <div className="card">
            <p style={{ marginBottom: 18 }}>
              <Note>검토용 화면입니다. 이 양식으로는 문의가 접수되지 않습니다.</Note>
            </p>
            <form className="form">
              {fields.map((f) => (
                <div key={f.id} className="field">
                  <label htmlFor={f.id}>
                    {f.label}
                    <span className="req" aria-hidden="true">•</span>
                  </label>
                  <input id={f.id} type={f.type} disabled />
                </div>
              ))}
              <div className="field">
                <label htmlFor="message">
                  문의내용
                  <span className="req" aria-hidden="true">•</span>
                </label>
                <textarea id="message" disabled />
              </div>
              <label className="check">
                <input type="checkbox" disabled /> 개인정보 수집 및 이용 동의
              </label>
              <Note>개인정보처리방침 전문(2024. 1. 1. 부터 적용)은 현재 사이트 원문을 그대로 옮겨야 합니다.</Note>
              <div>
                <button type="button" className="btn btn-primary" disabled>
                  작성하기
                </button>
              </div>
            </form>
          </div>

          <div className="card">
            <dl className="info-list">
              <div>
                <dt>문의 이메일</dt>
                <dd>{company.email}</dd>
              </div>
              <div>
                <dt>대표전화</dt>
                <dd>{company.phone}</dd>
              </div>
              <div>
                <dt>주소</dt>
                <dd>{company.address}</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
