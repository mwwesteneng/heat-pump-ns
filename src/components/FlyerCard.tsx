// Blok met de flyer voor verhuurders. Met slug de flyer van die branch, anders de algemene.
// De bestanden in public/downloads maakt scripts/flyers.mjs.
export function FlyerCard({ slug }: { slug?: string }) {
  const file = `/downloads/heat-pumps-rus-${slug ? `${slug}-` : ""}landlords`;
  return (
    <section className="wrap flyer">
      <div className="card">
        <a className="cover" href={`${file}.pdf`} download tabIndex={-1} aria-hidden="true">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`${file}.webp`} alt="" width={720} height={1018} loading="lazy" />
        </a>
        <div>
          <div className="kicker">For landlords, HMO owners and developers</div>
          <h2>Rented homes need EPC C by October 2030</h2>
          <p>See which grant fits your property and how we handle a whole portfolio, on two pages.</p>
          <a className="btn btn-cta" href={`${file}.pdf`} download>Download the flyer</a>
          <small>PDF, 2 pages, 0.5 MB</small>
        </div>
      </div>
    </section>
  );
}
