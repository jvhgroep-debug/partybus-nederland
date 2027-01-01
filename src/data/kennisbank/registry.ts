import { tourgoTussenstop } from './articles/tourgoTussenstop';
import { ophaaltijdNaEvenementBrabant } from './articles/ophaaltijdNaEvenementBrabant';
import { offerteDelenGroep } from './articles/offerteDelenGroep';
import { tweeProgrammadagenZeeland } from './articles/tweeProgrammadagenZeeland';
import { amsterdamGroepsfoto } from './articles/amsterdamGroepsfoto';
import { tourgoKaraoke } from './articles/tourgoKaraoke';
import { treinAansluitingBrabant } from './articles/treinAansluitingBrabant';
import { datumOpties } from './articles/datumOpties';
import { pendelritZeeland } from './articles/pendelritZeeland';
import { westlandHeenTerugVoertuig } from './articles/westlandHeenTerugVoertuig';
import { tourgoDjApparatuur } from './articles/tourgoDjApparatuur';
import { brandingBrief } from './articles/brandingBrief';
import { aanwezigheid } from './articles/aanwezigheid';
import { evenementAfgelast } from './articles/evenementAfgelast';
import { toiletPauze } from './articles/toiletPauze';
import { maaltijdstop } from './articles/maaltijdstop';
import { tweeBussen } from './articles/tweeBussen';
import { zelfVersieren } from './articles/zelfVersieren';
import { terreinToegang } from './articles/terreinToegang';
import { nachtDatum } from './articles/nachtDatum';
import { dubbeleAanvraag } from './articles/dubbeleAanvraag';
import { gevondenSpullen } from './articles/gevondenSpullen';
import { vertrekadressen } from './articles/vertrekadressen';
import { bedrijfsgegevensZeeland } from './articles/bedrijfsgegevensZeeland';
import { rondritAmsterdam } from './articles/rondritAmsterdam';
import { busVoorkeur } from './articles/busVoorkeur';
import { verrassingsritBrabant } from './articles/verrassingsritBrabant';
import { afspeellijst } from './articles/afspeellijst';
import { tijdslotUtrecht } from './articles/tijdslotUtrecht';
import { organisatorBrabant } from './articles/organisatorBrabant';
import { wachtenZeeland } from './articles/wachtenZeeland';
import { terugritGroepskeuze } from './articles/terugritGroepskeuze';
import { mobiliteitswensen } from './articles/mobiliteitswensen';
import { ritWijzigenZeeland } from './articles/ritWijzigenZeeland';
import { samenwerkingStarTransferZeeland } from './articles/samenwerkingStarTransferZeeland';
import { samenwerkingWestland } from './articles/samenwerkingWestland';
import type { KennisbankArticle } from './types';
import { regionalPlanningArticles } from './regionalPlanning';
import { bruiloftBrabantGasten } from './articles/bruiloftBrabantGasten';
import { weekendBagageZuidHolland } from './articles/weekendBagageZuidHolland';
import { groepsgrootteWijzigen } from './articles/groepsgrootteWijzigen';
import { partybusHurenCompleteGids } from './articles/partybusHurenCompleteGids';
import { samenwerkingPrestigeNoordBrabant } from './articles/samenwerkingPrestigeNoordBrabant';
import { samenwerkingTourgoZuidHolland } from './articles/samenwerkingTourgoZuidHolland';

/** Registry for Star Local pSEO Suite — kennisbank master articles. */
export const kennisbankArticles: readonly KennisbankArticle[] = [
  tourgoTussenstop,
  ophaaltijdNaEvenementBrabant,
  offerteDelenGroep,
  tweeProgrammadagenZeeland,
  amsterdamGroepsfoto,
  tourgoKaraoke,
  treinAansluitingBrabant,
  datumOpties,
  pendelritZeeland,
  westlandHeenTerugVoertuig,
  tourgoDjApparatuur,
  brandingBrief,
  aanwezigheid,
  evenementAfgelast,
  toiletPauze,
  maaltijdstop,
  tweeBussen,
  zelfVersieren,
  terreinToegang,
  nachtDatum,
  dubbeleAanvraag,
  gevondenSpullen,
  vertrekadressen,
  bedrijfsgegevensZeeland,
  rondritAmsterdam,
  busVoorkeur,
  verrassingsritBrabant,
  afspeellijst,
  tijdslotUtrecht,
  organisatorBrabant,
  wachtenZeeland,
  terugritGroepskeuze,
  mobiliteitswensen,
  ritWijzigenZeeland,
  weekendBagageZuidHolland,
  bruiloftBrabantGasten,
  ...regionalPlanningArticles.map(item => item.article),
  groepsgrootteWijzigen,
	samenwerkingStarTransferZeeland,
	partybusHurenCompleteGids,
	samenwerkingWestland,
	samenwerkingPrestigeNoordBrabant,
	samenwerkingTourgoZuidHolland,
];

export function getKennisbankArticle(slug: string): KennisbankArticle | undefined {
	return kennisbankArticles.find((article) => article.slug === slug);
}

export const kennisbankHubMeta = {
	title: 'Kennisbank | Partybus Nederland',
	description:
		'Praktische kennisbankartikelen over partybus huren: groepsgrootte, kostenfactoren, festivals, veiligheid en boekingstips.',
	canonical: 'https://www.partybusnederland.nl/kennisbank/',
	h1: 'Kennisbank Partybus Nederland',
	lead: 'Diepgaande artikelen die je helpen een partybus te vergelijken en boeken — zonder vaste prijzen of beschikbaarheidsgaranties.',
} as const;
