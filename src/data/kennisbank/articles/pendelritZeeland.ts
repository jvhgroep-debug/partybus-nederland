import type { KennisbankArticle } from '../types';
import { samenwerkingStarTransferZeeland as base } from './samenwerkingStarTransferZeeland';
import { buildStarTransferWhatsappHref } from '../../partners/starTransfer';
export const publication = {"website": "www.partybusnederland.nl", "slotId": "www.partybusnederland.nl|2026-12-14|1", "originalScheduledAt": "2026-12-14T04:00:00+04:00", "publishAt": "2026-12-14T04:00:00+04:00", "datePublished": "2026-12-14T04:03:41.051818+04:00", "type": "StarTransfer / Zeeland", "language": "nl-NL", "searchIntent": "Hoe vraag ik meerdere pendelritten tussen dezelfde evenementlocaties aan en hoe verdeel ik de reizigers per ronde?", "status": "public-verified", "published": true, "title": "Pendelbus voor een evenement: hoe maak je een rittenoverzicht?", "slug": "pendelbus-evenement-zeeland-ritschema-aanvragen", "url": "https://www.partybusnederland.nl/kennisbank/pendelbus-evenement-zeeland-ritschema-aanvragen/", "photoSource": "/images/partners/startransfer/partybus-buiten.webp", "photoGenerated": false, "photoApproval": "Bestaande toegestane StarTransfer-partnerfoto, visueel gecontroleerd 14 december; voorbeeld uit galerij, geen toegezegd pendelvoertuig.", "sources": ["https://startransfer.nl/offerte/", "https://startransfer.nl/mogelijkheden/", "src/data/partners/starTransfer.ts", "src/components/startransfer/RegionPage.astro", "src/data/kennisbank/articles/wachtenZeeland.ts", "src/data/kennisbank/articles/rondritAmsterdam.ts", "src/data/kennisbank/articles/tweeBussen.ts", "https://www.partybusnederland.nl/kennisbank/"], "sourcesCheckedAt": "2026-12-14T04:03:41.051818+04:00", "overlapReview": "Bestaande gidsen behandelen wachten tussen heen- en terugrit, rondrit, meerdere opstapplaatsen en twee bussen. Nieuw: herhaalde heen-en-weerbeweging tussen twee locaties, aantallen per ritronde versus totaal, bevestigde tijdvakken en afstemming als een ronde vol raakt. StarTransfer eigen offerteformulier noemt pendelbus uitdrukkelijk; geen voertuigcapaciteit, frequentie of beschikbaarheid gegarandeerd.", "priorPublicationCheck": {"main": "db2a80b35296c8ba592c85184d1a774064b43613", "previousProduction": "b9404a5b-2410-4522-8f9e-1410851c7023 completed/success via GitHub check-runs", "actions": 0, "openPRs": 0, "previousCentralRun": "14 december 03:00 afgerond; geen verschuldigde posities", "checkedAt": "2026-12-14T04:03:41.051818+04:00"}, "contentCommit": "f6cbd2890cfe9c03d758a2144a4eaa512653526e", "productionCommit": "b4cc2db5e64f9c368bafa82150798d10e749cedb", "deploymentId": "d57c14cb-a4af-41db-a87e-e69fcae43637", "previewDeploymentId": "9bcf379d-09dc-4baa-a45e-0cdccbab995f", "pullRequest": 63, "publicVerifiedAt": "2026-12-14T04:07:13.864933+04:00", "deploymentStatus": "completed/success", "verification": "Cloudflare preview/production succeeded. Real article one H1, title/meta/canonical, Article actual date, two loaded 1600px partner photo occurrences, StarTransfer 31684002350 and regional quote source verified; knowledge hub, Zeeland and XML sitemap all show article. 611-page build, SEO, link/assets and mocked partner routes/quote passed. No messages sent."};
const content = {
  "slug": "pendelbus-evenement-zeeland-ritschema-aanvragen",
  "path": "/kennisbank/pendelbus-evenement-zeeland-ritschema-aanvragen/",
  "canonical": "https://www.partybusnederland.nl/kennisbank/pendelbus-evenement-zeeland-ritschema-aanvragen/",
  "seoTitle": "Pendelbus evenement Zeeland: rittenoverzicht aanvragen",
  "metaDescription": "Pendelvervoer vanuit Zeeland aanvragen? Noteer per ritronde de richting, het aantal gasten en het gewenste tijdvak. Bespreek het rittenoverzicht met StarTransfer.",
  "h1": "Pendelbus voor een evenement: hoe maak je een rittenoverzicht?",
  "eyebrow": "PENDELVERVOER PLANNEN · ZEELAND",
  "lead": "Maak voor een pendelbusaanvraag een overzicht per gewenste ritronde: vertrekpunt, bestemming, tijdvak en aantal reizigers. Zet erbij welke rondes teruggaan en wie bij beide punten de gasten verzamelt. StarTransfer noemt pendelbus als vervoersoptie in het eigen offerteformulier. Vraag via de Zeeuwse route welk ritplan en voertuig voor jouw evenement mogelijk zijn.",
  "sections": [
    {
      "id": "verschil",
      "title": "Pendelritten zijn een ander ritplan dan één retour",
      "paragraphs": [
        "Bij een gewone retour reist je groep op een afgesproken moment heen en later terug. Bij pendelvervoer wil je herhaald vervoer tussen twee punten aanvragen, bijvoorbeeld tussen een hotel en de feestlocatie. Beschrijf die herhaling expliciet; bij alleen twee adressen en één tijd kan de vervoerder een andere ritopzet begrijpen.",
        "Wil je één gezamenlijke feestelijke rit en daarna herhaald vervoer tussen locaties? Benoem die onderdelen apart. Het is aan StarTransfer om het passende voertuig en de uitvoerbare planning voor te stellen."
      ]
    },
    {
      "id": "ritrondes",
      "title": "Maak een overzicht per ronde en per richting",
      "paragraphs": [
        "Gebruik een eenvoudige tabel in je eigen aanvraagdocument. Noteer per regel: ritnummer, richting, gewenste vertrekmarge, gewenste aankomst en verwacht aantal instappers. Als voorbeeld voor een fictieve planning: ronde 1 hotel naar feestlocatie, 18 gasten; ronde 2 dezelfde richting, 12 gasten; retour 1 feestlocatie naar hotel, 15 gasten; retour 2 dezelfde richting, 15 gasten.",
        "Dit voorbeeld gaat over 30 verschillende gasten heen en 30 terug; de aantallen zijn illustratief en zeggen niets over de beschikbare buscapaciteit. Meld ook wanneer terugkerende reizigers in een latere ronde opnieuw mee willen. Laat StarTransfer bepalen welke rondes, tijden en voertuigen haalbaar zijn."
      ]
    },
    {
      "id": "tijdvakken",
      "title": "Geef tijdvakken en het laatste gewenste vertrek door",
      "paragraphs": [
        "Zet de start van het evenement en het laatste gewenste vertrek naar het hotel in je overzicht. Maak onderscheid tussen een harde afspraak met de locatie en een voorkeur. Vraag de vervoerder hoeveel ritten binnen het gewenste tijdvak mogelijk zijn en wat het alternatief is wanneer dat niet past.",
        "Plan zelf nog geen vertrekinterval op basis van een routeplanner. Rijtijd, instappen en het gebruik van de beschikbare voertuigen moeten in het voorstel worden afgestemd. Deel pas na bevestiging concrete tijden met gasten."
      ]
    },
    {
      "id": "verzamelen",
      "title": "Spreek af wie aan beide kanten de groep opvangt",
      "paragraphs": [
        "Vraag de ontvangende locaties welke ontmoetingsplek je mag gebruiken. Geef het volledige adres en de bedoelde ingang door. Wijs per punt een contactpersoon aan die weet welke gasten in de volgende ronde verwacht worden.",
        "Vraag hoe jullie moeten handelen wanneer meer gasten tegelijk willen instappen dan voorzien. Laat een alternatief met de vervoerder afspreken, in plaats van spontaan extra ritten te beloven."
      ],
      "moreLink": {
        "label": "Een ophaalplek op afgesloten terrein voorbereiden",
        "href": "/kennisbank/partybus-slagboom-terreintoegang-voorbereiden/"
      }
    },
    {
      "id": "aanvraag",
      "title": "Controleer het voorstel op rondes en afzonderlijke afspraken",
      "paragraphs": [
        "Vraag om een voorstel waarin de gewenste richtingen, ritmomenten, voertuigen en eventuele wachttijd begrijpelijk zijn omschreven. Controleer of ook de laatste terugrit onderdeel is van het voorstel en welke prijs en voorwaarden voor de volledige uitvoering gelden.",
        "Je kunt de deelnemersaantallen, adressen, tijdvakken en contactrollen zelf voorbereiden. Via PartybusNederland.nl wordt de aanvraag voor Zeeland met StarTransfer afgestemd. Vraag de vervoerder om bevestiging voordat je het schema aan je gasten doorgeeft."
      ],
      "moreLink": {
        "label": "Bekijk de bestaande aanvraagroute voor Zeeland",
        "href": "/provincies/zeeland/#boek-je-rit"
      }
    }
  ],
  "checklist": {
    "title": "Dit zet je in het pendelrittenoverzicht",
    "lead": "Maak één overzicht van het gewenste vervoer, vóór de aanvraag.",
    "items": [
      "Datum en beide volledige adressen, inclusief gewenste ontmoetingsplekken.",
      "Gewenst tijdvak en richting per ritronde.",
      "Aantal verwachte reizigers per ronde en totaal aantal unieke gasten.",
      "Harde aankomstafspraak en laatst gewenst vertrek.",
      "Contactpersonen op beide locaties en open vragen over extra ritten.",
      "Bevestiging van de vervoerder over uitvoerbaar schema, voertuig, prijs en voorwaarden."
    ]
  },
  "faqs": [
    {
      "question": "Is een pendelbus automatisch meerdere ritten binnen een vast interval?",
      "answer": "Nee, geef het gewenste tijdvak en de rondes op. Vraag welk schema StarTransfer voor die datum kan aanbieden."
    },
    {
      "question": "Kan ik een partybus en pendelvervoer in één aanvraag bespreken?",
      "answer": "Beschrijf de twee gewenste onderdelen afzonderlijk. De vervoerder bevestigt welke uitvoering en voertuigen mogelijk zijn."
    }
  ],
  "summary": {
    "title": "Van gastenlijst naar een bevestigd pendelschema",
    "paragraphs": [
      "Maak eerst het verwachte aantal instappers per ritronde zichtbaar. Vraag daarna een voorstel voor het hele evenement en geef de bevestigde tijden en opstapplekken aan de gasten door."
    ]
  },
  "cta": {
    "title": "Bespreek je pendelvervoer vanuit Zeeland",
    "lead": "Geef de gewenste ritten, aantallen en tijdvakken door via de bestaande StarTransfer-route.",
    "primaryLabel": "Vraag een ritvoorstel aan",
    "whatsappLabel": "Bespreek het rittenoverzicht via WhatsApp"
  },
  "relatedLinks": [
    {
      "label": "Samenwerking met StarTransfer",
      "href": "/kennisbank/samenwerking-startransfer-zeeland/"
    },
    {
      "label": "Wachten tussen heen- en terugrit",
      "href": "/kennisbank/partybus-zeeland-wachten-tussen-heen-terugrit/"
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
  "trustNote": "De vervoerder bevestigt beschikbaarheid, voertuig, prijs en boekingsvoorwaarden voor jouw aanvraag."
};
const quote='/gratis-partybus-offertes-aanvragen/?'+new URLSearchParams({partner:'startransfer',city:'Zeeland',source:content.path}).toString();
export const pendelritZeeland:KennisbankArticle={...base,...content,heroPrimaryHref:quote,heroPrimaryLabel:'Vraag een pendelrittenvoorstel aan',cta:{...content.cta,primaryHref:quote,whatsappHref:buildStarTransferWhatsappHref('Zeeland')}};
