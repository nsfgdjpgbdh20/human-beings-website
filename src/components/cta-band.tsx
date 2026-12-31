import Link from "next/link";
import { Closing } from "@/design/blocks";
import { site } from "@/content/site";

export function CtaBand({
  title,
  body,
  label = site.contactLink.label,
  href = site.contactLink.href,
}: {
  title: string;
  body: string;
  label?: string;
  href?: string;
}) {
  return (
    <Closing title={title} body={body}>
      <Link href={href} className="d-btn">
        {label}
      </Link>
      <p className="d-small">{site.contact.replyTime}にメールでご返信します。</p>
    </Closing>
  );
}
