import Link from "next/link";
import { Closing } from "@/design/blocks";
import { PersonGlasses } from "@/design/people";
import { CONTACT_HREF } from "@/lib/site";

export function CtaBand({
  title,
  body,
  label = "お問い合わせ",
  href = CONTACT_HREF,
}: {
  title: string;
  body: string;
  label?: string;
  href?: string;
}) {
  return (
    <Closing title={title} body={body} person={<PersonGlasses />}>
      <Link href={href} className="d-btn">
        {label}
      </Link>
      <p className="d-small">通常1〜2営業日以内にメールでご返信します。</p>
    </Closing>
  );
}
