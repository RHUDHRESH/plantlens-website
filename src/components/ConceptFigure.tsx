import {
  buildSrcSet,
  getDefaultSrc,
  SITE_ASSETS,
  type AssetId,
} from "@/data/assets";

interface ConceptFigureProps {
  assetId: AssetId;
  sizes?: string;
  priority?: boolean;
  caption?: string;
  aspectRatio?: string;
  className?: string;
}

export function ConceptFigure({
  assetId,
  sizes = "(max-width: 860px) 100vw, 50vw",
  priority = false,
  caption,
  aspectRatio,
  className = "",
}: ConceptFigureProps) {
  const asset = SITE_ASSETS[assetId];
  const note = caption ?? asset.conceptNote;

  return (
    <figure className={`concept-figure ${className}`.trim()}>
      <div
        className={`concept-frame${aspectRatio ? " concept-frame--cover" : ""}`}
        style={aspectRatio ? { aspectRatio } : undefined}
      >
        <img
          src={getDefaultSrc(asset)}
          srcSet={buildSrcSet(asset)}
          sizes={sizes}
          width={asset.width}
          height={asset.height}
          alt={asset.alt}
          loading={priority ? "eager" : "lazy"}
          decoding={priority ? "sync" : "async"}
          fetchPriority={priority ? "high" : undefined}
          style={{ objectPosition: asset.objectPosition }}
        />
      </div>
      <figcaption className="concept-caption">
        <span className="concept-badge">Concept illustration</span>
        <span>{note.replace(/^Concept illustration\s*[—–-]\s*/i, "")}</span>
      </figcaption>
    </figure>
  );
}
