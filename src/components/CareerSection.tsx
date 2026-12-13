import React from 'react';
import { ArrowUpRight, BriefcaseBusiness } from 'lucide-react';
import { useLanguage } from '../i18n/language';

const APPLICATION_FORM_URL =
  'https://docs.google.com/forms/d/e/1FAIpQLSes1OixU0cbslI-TeA-oKiRL5LSEZGXAD0OUusb_IOlyhTXvQ/viewform';

export const CareerSection: React.FC = () => {
  const { t, dir } = useLanguage();

  return (
    <section
      id="careers"
      aria-labelledby="careers-title"
      className="w-full bg-[#ECE3D2] px-4 py-8 text-[#40372D] sm:px-6 sm:py-12 lg:px-8"
      dir={dir}
    >
      <div className="mx-auto max-w-5xl rounded-2xl border border-[rgba(120,91,64,0.2)] bg-[#F5F1E7] p-6 shadow-[0_12px_30px_rgba(64,55,45,0.08)] sm:p-8">
        <div className="flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
          <div className="flex items-start gap-4">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#785B40]/10 text-[#785B40]">
              <BriefcaseBusiness className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <h2 id="careers-title" className="font-kufi text-xl font-bold sm:text-2xl">
                {t('انضم إلى فريق هاجس', 'Join the Hajiss team')}
              </h2>
              <p className="mt-2 max-w-2xl font-arabic text-sm leading-7 text-[#665B4E]">
                {t(
                  'هل تبحث عن فرصة عمل؟ يسعدنا التعرف عليك. أرسل طلب التوظيف عبر النموذج.',
                  'Looking for a job opportunity? We would love to hear from you. Apply using our short form.',
                )}
              </p>
            </div>
          </div>

          <a
            href={APPLICATION_FORM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="brand-button-primary visual-button inline-flex shrink-0 items-center gap-2 rounded-full px-5 py-3 font-arabic text-sm font-semibold"
          >
            {t('قدّم الآن', 'Apply now')}
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
};