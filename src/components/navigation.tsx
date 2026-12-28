import { BrandMark } from "@/components/brand-mark";
import { Header } from "@/design/header";
import { COMPANY, CONTACT_HREF, NAV_ITEMS } from "@/lib/site";

export function Navigation() {
  return (
    <Header
      brand={
        <>
          <BrandMark className="h-8 w-auto" priority />
          {COMPANY.name}
        </>
      }
      homeLabel={`${COMPANY.name} トップページ`}
      nav={NAV_ITEMS}
      contact={{ label: "お問い合わせ", href: CONTACT_HREF }}
    />
  );
}
