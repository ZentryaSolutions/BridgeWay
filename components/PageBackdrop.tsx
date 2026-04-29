/**
 * Global ambience: animated aurora blobs + subtle grain.
 * Keeps visuals unmistakably modern without raster images.
 */
export default function PageBackdrop() {
  return (
    <div className="page-backdrop" aria-hidden>
      <span className="page-backdrop-blob page-backdrop-blob--gold" />
      <span className="page-backdrop-blob page-backdrop-blob--crimson" />
      <span className="page-backdrop-blob page-backdrop-blob--ember" />
      <span className="page-backdrop-ring" />
      <span className="page-backdrop-noise" />
    </div>
  );
}
