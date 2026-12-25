import type { KennisbankArticle } from '../types';
import { samenwerkingStarTransferZeeland as base } from './samenwerkingStarTransferZeeland';
import { buildStarTransferWhatsappHref } from '../../partners/starTransfer';
export const publication = {"website": "www.partybusnederland.nl", "slotId": "www.partybusnederland.nl|2026-12-25|1", "originalScheduledAt": "2026-12-25T04:00:00+04:00", "publishAt": "2026-12-25T04:00:00+04:00", "datePublished": "2026-12-25T04:00:08.095547+04:00", "type": "StarTransfer / Zeeland", "language": "nl-NL", "searchIntent": "Hoe geef ik een vervoerder afzonderlijke ritten en aantallen door voor twee programmadagen die allebei doorgaan?", "status": "public-verified", "published": true, "title": "Twee dagen evenement: hoe vraag je het groepsvervoer per dag aan?", "slug": "groepsvervoer-tweedaags-evenement-zeeland-aanvragen", "url": "https://www.partybusnederland.nl/kennisbank/groepsvervoer-tweedaags-evenement-zeeland-aanvragen/", "photoSource": "/images/partners/startransfer/partybus-buiten.webp", "photoGenerated": false, "photoApproval": "Bestaande toegestane StarTransfer-partnerfoto uit de galerij, toestemming Johan 30 oktober; geen toezegging welk voertuig rijdt.", "sources": ["https://startransfer.nl/mogelijkheden/", "https://startransfer.nl/offerte/", "https://www.partybusnederland.nl/provincies/zeeland/", "src/data/kennisbank/articles/pendelritZeeland.ts", "src/data/kennisbank/articles/datumOpties.ts", "src/data/kennisbank/articles/nachtDatum.ts", "src/data/kennisbank/articles/weekendBagageZuidHolland.ts", "src/data/kennisbank/articles/samenwerkingStarTransferZeeland.ts"], "sourcesCheckedAt": "2026-12-25T04:00:08.095547+04:00", "overlapReview": "Compared provider, Zeeland and all current knowledge base subjects. Existing date options guide is mutually exclusive; midnight guide resolves a single late return; pendel guide repeats routes in one schedule; weekend luggage guide concerns baggage at a different departure. New workflow covers both confirmed program days with distinct journeys, changing per-leg counts and no implied standby or same vehicle. Existing provider condition and request routes retained.", "priorPublicationCheck": {"main": "0cf34686466173d3a9ca95d4dcccc33d36bbe5b0", "previousProduction": "8175bc6e407e73da9482f7b59145eedc12d6b464 / d9b46417-27d5-47f6-b7e3-44bb57a8f5b0 Cloudflare completed/success", "openPRs": 0, "activeActions": 0, "previousCentralRun": "25 december: eerdere wachtrij afgesloten, geen ouder werk actief.", "checkedAt": "2026-12-25T04:00:08.095547+04:00"}, "contentCommit": "03f21b465a2483607ec65fc347899f6ab3bcb67a", "productionCommit": "7264e55e7f77483914272bb8893deb6fcc642bc0", "deploymentId": "7493f0af-3804-4e7a-aaea-fdf1e4878a08", "previewDeploymentId": "cbb94a4f-bbae-4ee0-b0f4-7f8a60d2aafd", "deploymentStatus": "completed/success", "pullRequest": 71, "publicVerifiedAt": "2026-12-25T04:03:10.633601+04:00", "verification": "Cloudflare preview and production succeeded. Real domain Article date, H1, canonical, image and OG, knowledge hub, Zeeland context, existing quote and WhatsApp destinations, and XML sitemap verified. Build 616 pages and local SEO, links/assets and mocked requests passed; no live requests sent."};
const content = {
  "slug": "groepsvervoer-tweedaags-evenement-zeeland-aanvragen",
  "path": "/kennisbank/groepsvervoer-tweedaags-evenement-zeeland-aanvragen/",
  "canonical": "https://www.partybusnederland.nl/kennisbank/groepsvervoer-tweedaags-evenement-zeeland-aanvragen/",
  "seoTitle": "Groepsvervoer voor een tweedaags evenement in Zeeland",
  "metaDescription": "Vraag groepsvervoer voor twee programmadagen aan. Noteer per dag de ritten, aantallen en adressen en controleer wat StarTransfer bevestigt.",
  "h1": "Twee dagen evenement: hoe vraag je het groepsvervoer per dag aan?",
  "eyebrow": "EVENEMENTVERVOER PLANNEN · ZEELAND",
  "lead": "Zet beide programmadagen in één ritoverzicht en schrijf per dag welke ritten je wilt aanvragen. Noteer per rit de datum, adressen, gewenste aankomsttijd en het aantal reizigers. Geef aan of je tussen de dagen vervoer nodig hebt. Vraag StarTransfer daarna welke ritten, voertuigen en afspraken in het voorstel zijn opgenomen.",
  "sections": [
    {
      "id": "twee-dagen",
      "title": "Schrijf op dat beide dagen doorgaan",
      "paragraphs": [
        "Zet boven je overzicht: “Vervoer nodig op beide dagen.” Als je alleen twee datums noemt, is niet duidelijk of het om twee ritdagen gaat of om twee opties waaruit je later kiest. Gebruik de kalenderdatum bij elke rit, ook wanneer je programma een aanduiding als “dag 1” gebruikt.",
        "Begin bij de start van het programma: moet de groep op een bepaald moment binnen zijn, of wil je vooral binnen een ruim tijdvak aankomen? Vul de gewenste aankomsttijd in met wat de locatie heeft doorgegeven. Vraag de vervoerder welk vertrekmoment daarbij past."
      ],
      "moreLink": {
        "label": "Nog maar één van twee datums nodig? Bekijk de gids voor datumopties.",
        "href": "/kennisbank/partybus-offerte-twee-mogelijke-datums/"
      }
    },
    {
      "id": "regels-per-rit",
      "title": "Maak één regel per rit, ook bij dezelfde adressen",
      "paragraphs": [
        "Een voorbeeld: dag 1 rijden 26 personen van een Zeeuws verzamelpunt naar het evenement en daarna 20 naar het hotel. Op dag 2 rijden 18 personen vanaf het hotel naar de locatie. Na afloop vragen 24 personen een rit terug naar het Zeeuwse verzamelpunt. De aantallen zijn een voorbeeld, geen indicatie van buscapaciteit.",
        "Herhaal het volledige adres per regel, ook als het gelijk blijft. Is er naast de hoofdgroep iemand die alleen op dag 2 instapt? Verwerk die persoon in het aantal voor de juiste rit. Geef apart aan als er materiaal of bagage op een andere rit mee moet dan de mensen."
      ]
    },
    {
      "id": "ruimte-tussen-dagen",
      "title": "Maak duidelijk wat je tussen de dagen nodig hebt",
      "paragraphs": [
        "Als de groep na de eerste dag bij het hotel wordt afgezet en pas de volgende ochtend weer reist, schrijf dan dat je in de tussentijd geen vervoer vraagt. Heb je wel een aparte avondrit nodig, zet die op een eigen regel. Zo hoeft niemand uit de woorden “hele weekend” af te leiden wat de opdracht is.",
        "Vraag niet op basis van je ritlijst alleen om dezelfde bus voor beide dagen. Is dezelfde inrichting belangrijk, bijvoorbeeld omdat je vaste zitplaatsen wilt afspreken? Noteer de reden als voorkeur en vraag wat de vervoerder kan bevestigen. Laat ook afspreken waar de groep op dag 2 verzamelt als het afzetpunt van de vorige avond daarvoor niet geschikt is."
      ]
    },
    {
      "id": "bevestiging",
      "title": "Leg het voorstel naast je ritoverzicht",
      "paragraphs": [
        "Controleer iedere regel: datum, opstap, bestemming, tijd en aantal. Een bevestigde heenrit op dag 1 zegt nog niets over de terugrit op dag 2. Vraag om verduidelijking als een rit of afspraak over bagage ontbreekt. Laat ook bevestigen op welke ritten de genoemde prijs en voorwaarden van toepassing zijn.",
        "Wijs één organisator aan die de versie van het overzicht bewaakt. Je kunt zelf het programma, de reizigers per rit en de contactpersonen invullen. Gebruik daarna de bestaande aanvraagroute voor Zeeland om de ritten te bespreken. Deel met de groep pas concrete vertrekdetails zodra die bevestigd zijn."
      ],
      "moreLink": {
        "label": "Bekijk de aanvraagroute voor Zeeland",
        "href": "/provincies/zeeland/#boek-je-rit"
      }
    }
  ],
  "checklist": {
    "title": "Dit zet je klaar voor de aanvraag",
    "lead": "Gebruik een aparte regel voor elke rit die je wilt laten beoordelen.",
    "items": [
      "Beide kalenderdatums met de vermelding dat jullie op beide dagen vervoer zoeken.",
      "Volledige adressen, gewenste tijden en aantallen per rit.",
      "Vervoer dat wel of juist niet nodig is tussen de programmadagen.",
      "Bagage, materiaal en voorkeuren per rit, plus het aanspreekpunt per dag.",
      "Controle van de bevestigde ritten, prijs en voorwaarden vóór je de planning deelt."
    ]
  },
  "faqs": [
    {
      "question": "Telt het totale aantal gasten als groepsgrootte voor beide dagen?",
      "answer": "Geef het aantal instappers per rit door. Een totaal over het hele evenement zegt niet hoeveel mensen tegelijk vervoer nodig hebben."
    },
    {
      "question": "Kan dezelfde bus op beide dagen rijden?",
      "answer": "Zet het als voorkeur in je aanvraag als dit voor de groep van belang is. Laat StarTransfer per dag bevestigen welke uitvoering mogelijk is."
    }
  ],
  "summary": {
    "title": "Vraag twee ritdagen aan met één duidelijk overzicht",
    "paragraphs": [
      "Schrijf de gewenste ritten per datum uit en maak zichtbaar waar aantallen, adressen of tijden verschillen. Vergelijk het voorstel met die lijst voordat je de tijden met deelnemers deelt."
    ]
  },
  "cta": {
    "title": "Bespreek vervoer voor beide dagen met StarTransfer",
    "lead": "Geef de ritten en aantallen per datum door via de bestaande route voor Zeeland.",
    "primaryLabel": "Vraag een voorstel voor beide dagen aan",
    "whatsappLabel": "Bespreek het ritoverzicht via WhatsApp"
  },
  "relatedLinks": [
    {
      "label": "Pendelritten tussen twee locaties plannen",
      "href": "/kennisbank/pendelbus-evenement-zeeland-ritschema-aanvragen/"
    },
    {
      "label": "Een ritwijziging doorgeven",
      "href": "/kennisbank/partybus-zeeland-ritwijziging-doorgeven/"
    }
  ],
  "cityLinks": [
    {
      "label": "Groepsvervoer vanuit Zeeland",
      "href": "/provincies/zeeland/"
    }
  ],
  "trustNote": "De vervoerder bevestigt de ritten, het voertuig, de prijs en de voorwaarden voor jullie aanvraag."
};
const quote = '/gratis-partybus-offertes-aanvragen/?' + new URLSearchParams({partner:'startransfer',city:'Zeeland',source:content.path}).toString();
export const tweeProgrammadagenZeeland: KennisbankArticle = {...base, ...content, heroPrimaryHref: quote, heroPrimaryLabel: content.cta.primaryLabel, cta: {...content.cta, primaryHref: quote, whatsappHref: buildStarTransferWhatsappHref('Zeeland')}};
