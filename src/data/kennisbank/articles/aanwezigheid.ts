import type { KennisbankArticle } from '../types';
import { whatsapp } from '../../settings/whatsapp';
import { buildPartnerWhatsappHref } from '../../../lib/partnerWhatsappMessage';
export const publication = {"website":"www.partybusnederland.nl","slotId":"www.partybusnederland.nl|2026-11-30|1","originalScheduledAt":"2026-11-30T04:00:00+04:00","publishAt":"2026-11-30T04:00:00+04:00","datePublished":"2026-11-30T04:04:59.943755+04:00","type":"Algemeen","language":"nl-NL","searchIntent":"Hoe maakt de organisator vóór de partybusrit een aanwezigheids- en contactplan voor een ontbrekende of vertraagde deelnemer?","status":"public-verified","published":true,"title":"Iemand ontbreekt bij vertrek van de partybus: welk plan spreek je af?","url":"https://www.partybusnederland.nl/kennisbank/partybus-deelnemer-ontbreekt-bij-vertrek/","photoSource":"/images/partners/prestige-coach-service/prestige-coach-service-hero.webp","photoGenerated":false,"photoApproval":"Bestaande partnerfoto door Johan toegestaan;1920x1280visueel bekeken30November. Algemene illustratie, geen toegewezen voertuig of bewezen rit; geen herkomstbijschrift.","sources":["src/data/kennisbank/articles/organisatorBrabant.ts","src/data/kennisbank/articles/tweeBussen.ts","src/data/kennisbank/articles/groepsgrootteWijzigen.ts","src/data/kennisbank/articles/terugritGroepskeuze.ts","src/data/kennisbank/articles/wachtenZeeland.ts","src/data/gidsen/content/index.ts","src/data/provinces/zeelandLocalContent.ts","https://www.partybusnederland.nl/kennisbank/"],"sourcesCheckedAt":"2026-11-30T04:04:59.943755+04:00","overlapReview":"All current knowledgehub articles and relevant service/landing/guide sources compared. Existing guides cover roles, changed booking totals, two-bus allocation and generic buffer/reminder advice. Narrowed to departure roll-call status reconciliation: present, cancelled, absent-contacted and unresolved, with26person example and explicit separate request to wait/change pickup. Existing FAQ only advises reminders. No promised waiting, extra pickup, price/refund, transport policy or participant outcome.","priorPublicationCheck":{"main":"d67aac0599ab1780174b71fab20e4417e3b75e58","previousProduction":"683f3cf9-6094-4504-b083-bb9f018825a9 completed/success fresh check","actions":0,"openPRs":0,"previousRun":"5d900517-6058-8330-97b1-15e5717dd262 completed","ownRun":"6e892e8b-494c-8322-857a-872b615806d9","sharedLockClaimed":false},"contentCommit":"f4f0dfa69193051b4b81457b7aa2bfafa351edbb","productionCommit":"190954f59f56f69ca9b393344a3249aed0162cb1","deploymentId":"e659a2ad-5a4d-45cd-9cb1-05692d01a18a","deploymentStatus":"completed/success","verifiedAt":"2026-11-30T04:13:15+04:00","publicChecks":["article URL and single H1/selfcanonical/Article actual date","loaded approved photo and OG","knowledge hub and homepage context","robots.txt -> actual sitemap.xml contains URL","WhatsApp dialog opened, phone 31684002350 and article source confirmed; nothing sent"],"checks":"npm ci/build 606 pages; SEO; 0 missing internal links/assets; partner WhatsApp and quote tests; 602 existing page titles/H1/canonicals preserved; cancelled slots preserved"};
const content: KennisbankArticle = {
  "slug": "partybus-deelnemer-ontbreekt-bij-vertrek",
  "path": "/kennisbank/partybus-deelnemer-ontbreekt-bij-vertrek/",
  "canonical": "https://www.partybusnederland.nl/kennisbank/partybus-deelnemer-ontbreekt-bij-vertrek/",
  "seoTitle": "Deelnemer ontbreekt bij partybusvertrek: contactplan",
  "metaDescription": "Iemand nog niet bij de partybus? Maak vooraf afspraken over aanwezigheid, afmelden, groepscontact en overleg met de vervoerder. Met concreet telvoorbeeld.",
  "h1": "Iemand ontbreekt bij vertrek van de partybus: welk plan spreek je af?",
  "eyebrow": "ALGEMENE PLANNING · AANWEZIGHEID",
  "lead": "Maak vóór de rit één aanwezigheidslijst en spreek af wie ontbrekende deelnemers benadert. Houd een afmelding apart van iemand die nog onderweg of onbereikbaar is. Vraag de vervoerder vooraf hoe je een vertraging of verzoek om te wachten doorgeeft; beloof de groep geen extra wachttijd of ophaalstop. Met onderstaand overzicht kun je zelf de telling voorbereiden en de echte ritafspraken laten bevestigen.",
  "heroImage": {
    "src": "/images/partners/prestige-coach-service/prestige-coach-service-hero.webp",
    "filename": "prestige-coach-service-hero.webp",
    "baseName": "prestige-coach-service-hero",
    "width": 1920,
    "height": 1280,
    "alt": "Bestaande exterieurfoto van een zwarte partybus van Prestige Coach Service",
    "title": "Partybus voor groepsvervoer"
  },
  "ctaImage": {
    "src": "/images/partners/prestige-coach-service/prestige-coach-service-hero.webp",
    "filename": "prestige-coach-service-hero.webp",
    "baseName": "prestige-coach-service-hero",
    "width": 1920,
    "height": 1280,
    "alt": "Bestaande exterieurfoto van een zwarte partybus van Prestige Coach Service",
    "title": "Partybus voor groepsvervoer"
  },
  "sections": [
    {
      "id": "afspraken-vooraf",
      "title": "Leg het contactplan vast vóór de vertrekdag",
      "paragraphs": [
        "Gebruik de bevestigde verzamelplek en de afgesproken verzamel- en vertrektijd als uitgangspunt. Spreek binnen de groep af aan wie een deelnemer meldt dat die later komt of niet meegaat. Kies één persoon die de aanwezigheid controleert en één vervanger als dat nodig is.",
        "Vraag bij je bestaande boeking welke contactroute je gebruikt voor een vertraging bij vertrek. Bespreek hoe een verzoek om te wachten wordt beoordeeld en welke gevolgen voor de rest van de rit of kosten moeten worden bevestigd. Een door de groep bedachte speling verandert de vervoersafspraak niet."
      ],
      "moreLink": {
        "href": "/kennisbank/partybus-brabant-organisator-reist-niet-mee/",
        "label": "Rollen van organisator en meerijdend aanspreekpunt afspreken"
      }
    },
    {
      "id": "statuslijst",
      "title": "Geef iedere verwachte deelnemer één status",
      "paragraphs": [
        "Begin met de mensen die voor dit ritdeel worden verwacht. Gebruik bijvoorbeeld: aanwezig bij de groep; afgemeld; ontbreekt maar gesproken; ontbreekt en nog geen contact. Noteer bij een terugrit afzonderlijk wie die rit gebruikt. Iemand die alleen heen meereist is geen ontbrekende terugreiziger.",
        "Werk met namen of eigen herkenbare labels en houd de lijst bij de organisator. Een bericht van een vriend dat iemand “vast onderweg is” is nog geen antwoord van die deelnemer. Zet onduidelijkheid als open punt op de lijst, zodat een vermoeden niet in een bevestigde afmelding verandert."
      ]
    },
    {
      "id": "telvoorbeeld",
      "title": "Telvoorbeeld:26 verwacht betekent niet26 aanwezig",
      "paragraphs": [
        "Stel als planningsvoorbeeld: er werden26 mensen verwacht. Bij het verzamelpunt zijn24 mensen aanwezig. Eén persoon heeft zich afgemeld; van één persoon weet je nog niet wat het plan is. Je overzicht is dan24 aanwezig,1 afgemeld en1 onduidelijk. Alleen “we zijn met25” verbergt de vraag die nog moet worden opgelost.",
        "Deze cijfers zijn geen buscapaciteit of boekingsvoorbeeld van een klant. Controleer wie de onduidelijke persoon benadert en welke informatie nog nodig is. Bespreek veranderingen in het afgesproken aantal of de uitvoering met de vervoerder; de aanwezigheidstelling bepaalt niet zelfstandig de ritprijs."
      ],
      "moreLink": {
        "href": "/kennisbank/groepsgrootte-wijzigen-na-partybus-offerte/",
        "label": "Een gewijzigd groepsaantal bij de boeking doorgeven"
      }
    },
    {
      "id": "contact",
      "title": "Laat één contactpersoon de vraag verduidelijken",
      "paragraphs": [
        "Vraag de ontbrekende deelnemer eerst of die nog wil meereizen en naar de juiste bevestigde plek komt. Noteer een doorgegeven aankomstverwachting als diens inschatting, niet als nieuwe vertrektijd voor de bus. Vraag bij een afmelding ook voor welk ritdeel die geldt.",
        "De groepscontactpersoon bundelt wat bekend is voordat die met de vervoerder overlegt. Geef het boekingskenmerk, het afgesproken vertrek, de huidige stand en de concrete vraag door. Laat niet meerdere deelnemers tegelijk verschillende wachttijden of nieuwe adressen afspreken."
      ]
    },
    {
      "id": "geen-automatische-wijziging",
      "title": "Wachten en elders ophalen zijn afzonderlijke verzoeken",
      "paragraphs": [
        "Een deelnemer vraagt of de bus die later bij een ander adres kan meenemen. Dat is een gewenste routewijziging. Een andere deelnemer vraagt om later te vertrekken. Dat is een tijdwijziging. Leg beide voor via de afgesproken contactroute en wacht op een duidelijk antwoord.",
        "Ga niet uit van een inbegrepen wachttijd, gratis omrijden, beschikbare taxi of tweede bus. Ook een plan van de deelnemers om op eigen gelegenheid te reizen moet door de betrokkenen zelf worden geregeld. Deel met de groep wat daadwerkelijk is bevestigd en wat nog openstaat."
      ],
      "moreLink": {
        "href": "/kennisbank/partybus-zuid-holland-verschillende-vertrektijden-terugrit/",
        "label": "Verschillende terugreisplannen vooraf uit elkaar houden"
      }
    },
    {
      "id": "bijwerken",
      "title": "Werk de lijst bij na een bevestigd antwoord",
      "paragraphs": [
        "Schrijf op wat de deelnemer heeft laten weten en welke eventuele ritwijziging is bevestigd. Laat de groepscontactpersoon dezelfde versie gebruiken bij het instappen en bij overleg. Bij een tussenstop of terugreis controleer je opnieuw de mensen die voor dát ritdeel worden verwacht.",
        "Je kunt zelf de telling en bereikbaarheid organiseren. De uitvoerende vervoerder bevestigt of wachten, een ander ophaalpunt of een gewijzigde rit mogelijk is en welke afspraken daarbij gelden. Heb je al geboekt, gebruik dan het bestaande contact; een nieuwe offerteaanvraag is geen directe melding over een vertrekkende bus."
      ]
    }
  ],
  "checklist": {
    "title": "Voorbereiding voor de organisator",
    "lead": "Houd dit bij de bevestigde ritgegevens.",
    "items": [
      "Verzamelplek, verzameltijd en vertrektijd duidelijk overgenomen.",
      "Verwachte deelnemers per ritdeel bekend.",
      "Eén aanwezigheidscontroleur en afgesproken vervanger.",
      "Afmelding onderscheiden van onderweg of nog onduidelijk.",
      "Contactroute bij de bestaande boeking beschikbaar.",
      "Eventueel wachten of elders ophalen afzonderlijk laten bevestigen."
    ]
  },
  "faqs": [
    {
      "question": "Moet de partybus wachten als iemand te laat is?",
      "answer": "Ga daar niet van uit. Vraag vooraf welke afspraken voor jullie boeking gelden en hoe je bij vertraging overlegt. Een wens van de groep verandert de bevestigde vertrektijd niet automatisch."
    },
    {
      "question": "Kan de bus een ontbrekende deelnemer onderweg ophalen?",
      "answer": "Leg dat als afzonderlijk routeverzoek voor aan de vervoerder. Neem niet aan dat een extra stop mogelijk of inbegrepen is."
    },
    {
      "question": "Telt een afmelding ook voor de terugreis?",
      "answer": "Vraag de deelnemer expliciet voor welk ritdeel de afmelding geldt en werk het overzicht daarop bij. Stem gevolgen voor de boeking met de vervoerder af."
    }
  ],
  "summary": {
    "title": "Eerst de stand duidelijk maken, daarna overleggen",
    "paragraphs": [
      "Een aanwezigheidslijst maakt zichtbaar wie er is, wie heeft afgezegd en wie nog een open vraag oplevert. Bundel het contact en laat iedere gewenste verandering in de rit bevestigen voordat je een nieuw plan met de groep deelt."
    ]
  },
  "cta": {
    "title": "Nog vervoer voor je groep aanvragen?",
    "lead": "Gebruik voor een nieuwe rit je datum, opstapplaats, aantallen en contactwensen. Een vraag bij een bestaande boeking bespreek je via het bestaande contact met de vervoerder.",
    "primaryLabel": "Start een nieuwe ritaanvraag",
    "whatsappLabel": "Vraag over een nieuwe rit via WhatsApp",
    "onDark": true
  },
  "relatedLinks": [
    {
      "href": "/kennisbank/twee-partybussen-groep-indeling-heen-terugrit/",
      "label": "Groepsindeling per bus en ritdeel maken"
    },
    {
      "href": "/kennisbank/partybus-huren-complete-gids/",
      "label": "De complete voorbereiding van een partybusaanvraag"
    }
  ],
  "cityLinks": [],
  "trustNote": "Partybus Nederland is een vergelijkingsplatform. De uitvoerende vervoerder bevestigt de concrete rit, wachtafspraken, wijzigingen en kosten."
};
const quote='/gratis-partybus-offertes-aanvragen/?'+new URLSearchParams({source:content.path}).toString();
export const aanwezigheid:KennisbankArticle={...content,heroPrimaryHref:quote,heroPrimaryLabel:'Een nieuwe rit aanvragen',cta:{...content.cta,primaryHref:quote,whatsappHref:buildPartnerWhatsappHref(whatsapp.phone,'Partybus Nederland','Nederland')}};
