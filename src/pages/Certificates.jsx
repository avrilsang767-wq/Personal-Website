import { Maximize2, ShieldCheck, X } from "lucide-react";
import { useState } from "react";
import PageHero from "../components/PageHero";
import SectionShell from "../components/SectionShell";
import { certificates } from "../data/site";

function Certificates() {
  const [activeCertificate, setActiveCertificate] = useState(null);

  return (
    <main>
      <PageHero
        eyebrow="Certificates"
        title="专业证书展示"
        description="重点展示教师资格证，并为后续普通话、英语等级和其他专业证书预留正式展示位置。"
      />
      <SectionShell>
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="grid gap-6">
            {certificates.map((certificate) => (
              <article
                key={certificate.title}
                className="border border-mist bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-soft"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-sm font-semibold uppercase tracking-[0.16em] text-gold">
                      Certificate
                    </p>
                    <h2 className="mt-3 text-2xl font-bold text-navy">
                      {certificate.title}
                    </h2>
                    <p className="mt-2 text-sm font-semibold text-steel">
                      {certificate.status}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveCertificate(certificate)}
                    className="inline-flex h-11 w-11 items-center justify-center border border-mist text-navy transition hover:border-gold hover:text-gold"
                    aria-label={`放大查看${certificate.title}`}
                  >
                    <Maximize2 size={19} />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => setActiveCertificate(certificate)}
                  className="mt-6 block w-full border border-dashed border-navy/25 bg-pearl p-4 text-left"
                >
                  <img
                    src={certificate.image}
                    alt={`${certificate.title}图片占位`}
                    className="aspect-[16/10] w-full object-cover"
                  />
                </button>
                <p className="mt-4 leading-7 text-steel">{certificate.description}</p>
              </article>
            ))}
          </div>

          <aside className="border border-mist bg-navy p-6 text-white">
            <ShieldCheck className="text-gold" size={28} />
            <h2 className="mt-5 text-2xl font-bold">证书展示说明</h2>
            <p className="mt-5 leading-8 text-white/75">
              当前阶段先保留证书模块的正式框架。后续上传真实证书图片时，建议对证书编号、身份证号、家庭住址、二维码或其他敏感信息进行打码处理。
            </p>
            <div className="mt-7 grid gap-3">
              {["正式资质展示", "隐私打码说明", "点击弹窗预览", "后续可继续扩展"].map((item) => (
                <p
                  key={item}
                  className="border border-white/15 bg-white/10 px-4 py-3 text-sm font-semibold text-white/85"
                >
                  {item}
                </p>
              ))}
            </div>
          </aside>
        </div>
      </SectionShell>

      {activeCertificate && (
        <div className="fixed inset-0 z-[80] flex items-center justify-center bg-ink/70 px-5 py-8 backdrop-blur-sm">
          <div className="max-h-full w-full max-w-4xl overflow-auto border border-mist bg-white p-5 shadow-soft">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.16em] text-gold">
                  Preview
                </p>
                <h2 className="mt-1 text-2xl font-bold text-navy">
                  {activeCertificate.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setActiveCertificate(null)}
                className="inline-flex h-10 w-10 items-center justify-center border border-mist text-navy transition hover:border-gold hover:text-gold"
                aria-label="关闭证书弹窗"
              >
                <X size={20} />
              </button>
            </div>
            <img
              src={activeCertificate.image}
              alt={`${activeCertificate.title}大图预览`}
              className="mt-5 w-full border border-mist bg-pearl object-contain"
            />
            <p className="mt-4 text-sm leading-6 text-steel">
              真实证书上传前，请先确认敏感信息已经打码。
            </p>
          </div>
        </div>
      )}
    </main>
  );
}

export default Certificates;
