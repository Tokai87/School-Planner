import { useState } from "react";
import { Heart } from "lucide-react";
import { Sheet } from "@/components/planner/ui";
import { useLang } from "@/hooks/useLang";

/** Optional "support the app" card with a DuitNow QR. Shown in Settings only; never on dashboards. */
export default function DonateCard() {
  const { L } = useLang();
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" className="pl-row" onClick={() => setOpen(true)}>
        <span className="pl-ic" style={{ background: "rgba(236,72,153,.14)", color: "#EC4899" }}><Heart size={22} aria-hidden="true" /></span>
        <span className="pl-tx"><b>{L("Support Rancang+", "Sokong Rancang+")}</b><small>{L("Optional. The app is free to use.", "Pilihan. App ini percuma digunakan.")}</small></span>
      </button>
      <Sheet open={open} onClose={() => setOpen(false)} title={L("Support Rancang+", "Sokong Rancang+")}>
        <p className="pl-mut" style={{ margin: "0 0 12px" }}>
          {L("Rancang+ is free and has no ads. If it helps your family, you can chip in to cover hosting and the domain. Scan with any banking app or e-wallet that supports DuitNow QR.", "Rancang+ percuma dan tiada iklan. Jika ia membantu keluarga anda, anda boleh menyumbang untuk menampung kos hosting dan domain. Imbas dengan mana-mana app bank atau e-wallet yang menyokong DuitNow QR.")}
        </p>
        <img src="/donate-qr.jpg" alt={L("DuitNow QR code for donations", "Kod DuitNow QR untuk sumbangan")} className="pl-qr" width={360} height={511} loading="lazy" />
        <p className="pl-mut" style={{ margin: "12px 0 0", fontSize: 12.5 }}>
          {L("Payments are made in your own banking app. Rancang+ does not see or store any payment details. Thank you!", "Pembayaran dibuat dalam app bank anda sendiri. Rancang+ tidak melihat atau menyimpan sebarang butiran pembayaran. Terima kasih!")}
        </p>
      </Sheet>
    </>
  );
}
