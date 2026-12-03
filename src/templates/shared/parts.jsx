/** Building blocks shared by the Indonesian templates. */
import { siteConfig as c } from '../../config/siteConfig.js'

const SCAFFLD_WHATSAPP = 'https://wa.me/6285123637703'

/** Says plainly that this is a sample, so it is never mistaken for the real site. */
export const DemoRibbon = () => (
  <p className="t-ribbon">
    Contoh desain dari Scaffld untuk {c.business}. Bukan situs resmi, isi masih contoh.{' '}
    <a href={SCAFFLD_WHATSAPP} target="_blank" rel="noopener noreferrer">
      Hubungi Scaffld
    </a>
  </p>
)
