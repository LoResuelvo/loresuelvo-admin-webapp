import { translations } from "@/infrastructure/i18n/translations";
import { EvidencePhotoGallery } from "@/components/ui/evidence-photo-gallery";

export interface ClaimEvidenceGalleryProps {
  photoUrls: readonly string[];
  className?: string;
}

export function ClaimEvidenceGallery({
  photoUrls,
  className = "",
}: ClaimEvidenceGalleryProps) {
  const copy = translations.claims.detail;

  return (
    <section
      aria-label={copy.evidenceTitle}
      data-testid="claim-evidence-gallery"
      className={`rounded-lg border border-brand-primary/10 bg-white p-6 ${className}`.trim()}
    >
      <div className="flex items-center justify-between border-b border-brand-primary/10 pb-4">
        <h2 className="text-base font-semibold text-brand-primary">
          {copy.evidenceTitle}
        </h2>
        <span className="text-xs font-medium text-brand-muted">
          {photoUrls.length} {photoUrls.length === 1 ? "foto" : "fotos"}
        </span>
      </div>

      {photoUrls.length === 0 ? (
        <p className="mt-4 text-sm text-brand-muted">{copy.evidenceEmpty}</p>
      ) : (
        <EvidencePhotoGallery
          photos={photoUrls}
          photoAlt={copy.evidencePhotoAlt}
          className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3"
          thumbnailClassName="aspect-4/3"
        />
      )}
    </section>
  );
}
