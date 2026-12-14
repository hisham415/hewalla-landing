import { useLanguage } from "../i18n/LanguageContext";
import { BankIcon, BellIcon, ChatIcon, LanguageIcon, ShieldIcon, TagIcon } from "./icons";

const ITEM_ICONS = [ShieldIcon, TagIcon, BankIcon, BellIcon, LanguageIcon, ChatIcon];

export default function WhyHewala() {
  const { copy } = useLanguage();
  const { why } = copy;

  return (
    <section aria-labelledby="why-title" className="px-4 py-14 sm:px-6 sm:py-20 lg:px-10">
      <div className="mx-auto max-w-[1200px]">
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-wide text-brand-blue">{why.eyebrow}</p>
          <h2
            id="why-title"
            className="mt-2 text-[2.25rem] font-black uppercase leading-[1.05] tracking-tight text-brand-navy lg:text-[3rem] rtl:leading-snug"
          >
            {why.title}
          </h2>
        </div>
        <ul className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {why.items.map((item, i) => {
            const ItemIcon = ITEM_ICONS[i] ?? ShieldIcon;
            return (
              <li key={item.title} className="rounded-3xl bg-neutral-100 p-6">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-white text-brand-blue shadow-sm">
                  <ItemIcon size={24} />
                </span>
                <h3 className="mt-5 text-lg font-bold text-brand-navy">{item.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-neutral-800">{item.body}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
