/**
 * Image asset map: every photograph used on the page, by semantic key.
 * To replace one, drop a file into ./assets/images/ and change its import below.
 *
 * Defaults: Unsplash photos (Unsplash License), re-encoded locally as WebP.
 * With ?bundle=<id> a themed set from src/bundles/service.js replaces them,
 * key by key; any key the bundle lacks keeps its default.
 */
import { siteConfig as c } from '../../../config/siteConfig.js'
import { bundlePhotos, unsplashUrl } from '../../../bundles/index.js'
import heroRoboticAssemblyLine from '../assets/images/hero-robotic-assembly-line.webp'
import featureDataCenterRacks from '../assets/images/feature-data-center-racks.webp'
import featureEngineerAssetDiagnostics from '../assets/images/feature-engineer-asset-diagnostics.webp'
import featureNetworkCablingRecovery from '../assets/images/feature-network-cabling-recovery.webp'
import aboutLabEngineeringTeam from '../assets/images/about-lab-engineering-team.webp'
import aboutHandsSeedling from '../assets/images/about-hands-seedling.webp'
import globalEarthNightNetwork from '../assets/images/global-earth-night-network.webp'
import ctaWindTurbinesHills from '../assets/images/cta-wind-turbines-hills.webp'
import menuIndustrialPipework from '../assets/images/menu-industrial-pipework.webp'
import menuFieldTechnician from '../assets/images/menu-field-technician.webp'
import menuPowerGridSunset from '../assets/images/menu-power-grid-sunset.webp'
import menuTeamCollaboration from '../assets/images/menu-team-collaboration.webp'
import menuAerialSolarFarm from '../assets/images/menu-aerial-solar-farm.webp'
import resourceSolarArray from '../assets/images/resource-solar-array.webp'
import industryWeldingFabrication from '../assets/images/industry-welding-fabrication.webp'
import industryCorporateTowers from '../assets/images/industry-corporate-towers.webp'
import industryWindSunset from '../assets/images/industry-wind-sunset.webp'

const defaults = {
  heroRoboticAssemblyLine,
  featureDataCenterRacks,
  featureEngineerAssetDiagnostics,
  featureNetworkCablingRecovery,
  aboutLabEngineeringTeam,
  aboutHandsSeedling,
  globalEarthNightNetwork,
  ctaWindTurbinesHills,
  menuIndustrialPipework,
  menuFieldTechnician,
  menuPowerGridSunset,
  menuTeamCollaboration,
  menuAerialSolarFarm,
  resourceSolarArray,
  industryWeldingFabrication,
  industryCorporateTowers,
  industryWindSunset,
}

const bundle = bundlePhotos(c.templateId, c.bundle) ?? {}

/** key → { src, alt? }; alt is only set for bundle photos (content.js keeps its own otherwise). */
export const photo = (key) =>
  bundle[key] ? { src: unsplashUrl(bundle[key].id, { w: 1800, q: 72 }), alt: bundle[key].alt } : { src: defaults[key] }
