import type { Metadata } from "next";
import { ContactForm } from "@/components/contact-form";
import { Lines } from "@/components/site-chrome";
import { contactPage } from "@/lib/copy";
import { company } from "@/lib/site";

export const metadata: Metadata = { title: "문의하기" };

// Resend 공식 시험용 수신 주소(받기만 하고 버림)
const TEST_SINK = "delivered@resend.dev";

export default function ContactPage() {
  const toSink = (process.env.CONTACT_TO ?? "").trim().toLowerCase() === TEST_SINK;
  return (
    <section className="block page-top gray">
      <div className="wrap">
        <div className="sec-head">
          <span className="eyebrow">Contact</span>
          <h1>{contactPage.title}</h1>
          <p>
            <Lines lines={contactPage.desc} />
          </p>
        </div>

        <div className="contact-grid">
          <div className="card">
            <p className="test-only" role="note">
              <b>내부 테스트 전용</b> · 검토용 사이트입니다. 실제 개인정보를 입력하지 마세요. 테스트에는 가상의 이름·번호를 써 주세요.
              {toSink && (
                <>
                  <br />
                  지금은 문의가 Resend 시험용 주소로 보내지며 <b>담당자에게 전달되지 않습니다.</b>
                </>
              )}
            </p>
            <ContactForm />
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
