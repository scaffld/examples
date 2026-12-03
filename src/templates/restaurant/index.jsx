/**
 * Restaurant template, sized to the Starter package:
 * one page, WhatsApp button, gallery and Google Maps.
 */
import './restaurant.css'
import { siteConfig as c } from '../../config/siteConfig.js'
import { DemoRibbon, MapFrame, PhotoSlot, SiteLogo, WaButton, WhatsAppFloat } from '../shared/parts.jsx'
import { gallery, menuGroups, navLinks, SAMPLE_HOURS } from './content.js'

const reserveMessage = `Halo ${c.business}, saya mau reservasi untuk ... orang pada tanggal ... jam ...`

const Header = () => (
  <header className="r-header">
    <div className="r-wrap r-header__bar">
      <a href="#atas" className="r-header__brand">
        <SiteLogo />
      </a>
      <nav aria-label="Utama" className="r-header__nav">
        {navLinks.map((link) => (
          <a key={link.id} href={`#${link.id}`}>
            {link.label}
          </a>
        ))}
      </nav>
      <WaButton className="r-btn r-btn--small" message={reserveMessage}>
        Reservasi
      </WaButton>
    </div>
  </header>
)

const Hero = () => (
  <section className="r-hero" aria-labelledby="r-title">
    <div className="r-wrap r-hero__grid">
      <div>
        <h1 id="r-title" className="r-hero__title">
          {c.tagline}
        </h1>
        <p className="r-hero__intro">{c.intro}</p>
        <div className="r-actions">
          <WaButton className="r-btn" message={reserveMessage}>
            {c.cta}
          </WaButton>
          <a className="r-btn r-btn--line" href="#menu">
            Lihat menu
          </a>
        </div>
        <p className="r-hero__facts">
          {c.hours || `${SAMPLE_HOURS} (contoh)`}
          {c.hasLocation && <span>{c.location}</span>}
        </p>
      </div>
      <PhotoSlot slot="hero" label="Hidangan andalan" art="plate" className="r-hero__photo" priority />
    </div>
  </section>
)

const Menu = () => (
  <section id="menu" className="r-menu" aria-labelledby="r-menu-title">
    <div className="r-wrap">
      <div className="r-menu__board">
        <h2 id="r-menu-title" className="r-h2">
          Menu pilihan
        </h2>
        <p className="r-menu__note">Contoh menu. Nama hidangan dan harga diganti sesuai daftar {c.business}.</p>
        <div className="r-menu__groups">
          {menuGroups.map((group) => (
            <div key={group.title}>
              <h3 className="r-menu__group">{group.title}</h3>
              <ul>
                {group.items.map((item) => (
                  <li key={item.name} className="r-dish">
                    <span className="r-dish__line">
                      <span className="r-dish__name">{item.name}</span>
                      <span className="r-dish__dots" aria-hidden="true" />
                      <span className="r-dish__price">Rp —</span>
                    </span>
                    <span className="r-dish__note">{item.note}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <WaButton className="r-btn r-btn--gold" message={`Halo ${c.business}, boleh minta daftar menu lengkapnya?`}>
          Tanya menu lengkap
        </WaButton>
      </div>
    </div>
  </section>
)

const Gallery = () => (
  <section id="galeri" className="r-section" aria-labelledby="r-gallery-title">
    <div className="r-wrap">
      <h2 id="r-gallery-title" className="r-h2">
        Galeri
      </h2>
      <ul className="r-gallery">
        {gallery.map((item) => (
          <li key={item.slot}>
            <PhotoSlot slot={item.slot} label={item.label} art={item.art} />
          </li>
        ))}
      </ul>
    </div>
  </section>
)

const Visit = () => (
  <section id="lokasi" className="r-section r-visit" aria-labelledby="r-visit-title">
    <div className="r-wrap r-visit__grid">
      <div id="kontak">
        <h2 id="r-visit-title" className="r-h2">
          Mampir ke {c.business}
        </h2>
        <dl className="r-info">
          <div>
            <dt>Jam buka</dt>
            <dd>{c.hours || `${SAMPLE_HOURS} (contoh)`}</dd>
          </div>
          <div>
            <dt>Alamat</dt>
            <dd>{c.address || c.location || 'Alamat lengkap diisi di sini'}</dd>
          </div>
          <div>
            <dt>Kontak</dt>
            <dd>
              {c.phone ? <a href={c.telUrl}>{c.phone}</a> : 'Nomor WhatsApp diisi di sini'}
              {c.email && (
                <>
                  <br />
                  <a href={`mailto:${c.email}`}>{c.email}</a>
                </>
              )}
            </dd>
          </div>
        </dl>
        <p>Datang rombongan atau mau mengadakan acara? Tanyakan ketersediaan tempat lebih dulu.</p>
        <WaButton className="r-btn" message={reserveMessage}>
          {c.cta}
        </WaButton>
      </div>
      <MapFrame />
    </div>
  </section>
)

const RestaurantTemplate = () => (
  <div id="atas">
    <a className="t-skip" href="#isi">
      Langsung ke isi
    </a>
    <DemoRibbon />
    <Header />
    <main id="isi">
      <Hero />
      <Menu />
      <Gallery />
      <Visit />
    </main>
    <footer className="r-footer">
      <div className="r-wrap">
        <p>
          &copy; {c.year} {c.business}
        </p>
        <a href="#atas">Kembali ke atas</a>
      </div>
    </footer>
    <WhatsAppFloat message={reserveMessage} />
  </div>
)

export default RestaurantTemplate
