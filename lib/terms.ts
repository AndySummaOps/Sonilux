/**
 * Algemene voorwaarden van Sonilux, letterlijk overgenomen van de oude website
 * en gelijk aan public/documenten/algemene-voorwaarden-sonilux.pdf.
 * Juridische tekst: alleen wijzigen in overleg met Sonilux, en dan ook de pdf vervangen.
 */
export type TermsArticle = {
  number: number
  title: string
  intro?: string
  clauses: { number: string; text: string }[]
}

export const termsIntro =
  "Deze algemene voorwaarden zijn van toepassing op alle werkzaamheden, aanbiedingen en huurovereenkomsten evenals op de uitvoering daarvan door Sonilux, alsook handelend onder de naam Sonilux verhuur, gedaan aan en/of aangegaan met derden. Daar waar Sonilux is vermeld is Sonilux verhuur inbegrepen"

export const termsArticles: TermsArticle[] = [
  {
    number: 1,
    title: "Definities",
    intro: "In deze algemene voorwaarden worden de volgende definities gehanteerd:",
    clauses: [
      {
        number: "1.1",
        text: "Daar waar Sonilux is vermeld is Sonilux verhuur inbegrepen, beiden de gebruiker van deze algemene voorwaarden.",
      },
      {
        number: "1.2",
        text: "Opdrachtgever/huurder: de natuurlijke persoon, rechtspersoon of organisatie die met Sonilux een overeenkomst is aangegaan.",
      },
      {
        number: "1.3",
        text: "Overeenkomst: de overeenkomst tussen de opdrachtgever/huurder en Sonilux.",
      },
      {
        number: "1.4",
        text: "Sonilux stelt zich ten doel het uitvoeren en/of ondersteunen van (inter)nationale projecten gericht op de evenementenbranche. Tevens biedt Sonilux technische ondersteuning, verzorgt Sonilux de inzet van Licht specialisten en ervaren personeel met betrekking tot elektrische energievoorziening en/of aansluitingen bij evenementen en verzorgt Sonilux de verhuur van apparatuur en/of party goederen.",
      },
      {
        number: "1.5",
        text: "In deze Algemene voorwaarden wordt onder 'opdrachtgever/huurder' verstaan: de natuurlijke persoon of rechtspersoon of het samenwerkingsverband van natuurlijke en/of rechtspersonen of de namens deze handelende tussenpersoon of vertegenwoordiger die gebruikt maakt van de diensten van Sonilux en Sonilux de opdracht geeft diensten te verlenen en/of zaken te verhuren.",
      },
      {
        number: "1.6",
        text: "In deze algemene voorwaarden wordt onder 'Apparatuur' verstaan: alle (elektrische) apparaten op het gebied van audio, video en belichtingstechniek, muziekinstrumenten en bijbehorende accessoires, bekabelingen, verpakkingsmaterialen en onder “partyartikelen” alle goederen die door Sonilux worden verhuurt.",
      },
      {
        number: "1.7",
        text: "In deze algemene voorwaarden wordt onder 'Overeenkomst' verstaan: de rechtsbetrekking tussen Sonilux en/of opdrachtgever/huurder in meest ruime zin.",
      },
      {
        number: "1.8",
        text: "In deze algemene voorwaarden wordt onder 'Diensten' verstaan: alle door Sonilux en/of door haar ingeschakelde derden aan opdrachtgever/huurder geleverde producten en diensten zoals vermeld in Lid 1.4, alsmede alle andere door Sonilux ten behoeve van opdrachtgever/huurder verrichte werkzaamheden, van welke aard ook, verricht in het kader van een opdracht, waaronder begrepen werkzaamheden die niet op uitdrukkelijk verzoek van opdrachtgever/huurder worden verricht.",
      },
    ],
  },
  {
    number: 2,
    title: "Toepasselijkheid algemene voorwaarden",
    clauses: [
      {
        number: "2.1",
        text: "De algemene voorwaarden zijn van toepassing op alle tussen opdrachtgever/huurder en Sonilux gesloten (huur)overeenkomsten, waarbij Sonilux diensten aanbiedt of levert.",
      },
      {
        number: "2.2",
        text: "Afwijkingen van de algemene voorwaarden zijn slechts geldig indien uitdrukkelijk en schriftelijk of elektronisch met Sonilux overeengekomen.",
      },
      {
        number: "2.3",
        text: "Toepasselijkheid van inkoop-of andere voorwaarden van de opdrachtgever/huurder worden uitdrukkelijk van de hand gewezen, tenzij uitdrukkelijk schriftelijk anders overeengekomen.",
      },
      {
        number: "2.4",
        text: "De algemene voorwaarden zijn ook van toepassing op aanvullende of gewijzigde opdrachten c.q. huurovereenkomsten van/met opdrachtgever/huurder.",
      },
      {
        number: "2.5",
        text: "Indien een of meerdere van de bepalingen in deze algemene voorwaarden nietig zijn of vernietigd mochten worden, blijven de overige bepalingen van deze algemene voorwaarden volledig van toepassing. De nietige of vernietigde bepalingen zullen door Sonilux vervangen worden, waarbij voor zoveel mogelijk het doel en de strekking van de oorspronkelijke bepaling(en) in acht wordt genomen.",
      },
    ],
  },
  {
    number: 3,
    title: "De overeenkomst",
    clauses: [
      {
        number: "3.1",
        text: "Alle offertes van Sonilux zijn vrijblijvend, tenzij uitdrukkelijk anders aangegeven.",
      },
      {
        number: "3.2",
        text: "De opdrachtgever/huurder kan contact opnemen met Sonilux via e-mail of telefoon voor een van de aangeboden diensten. Sonilux zal met opdrachtgever/huurder overleggen omtrent zijn verwachtingen en kan daarna een offerte opmaken die per brief of per e-mail verstuurd zal worden. De overeenkomst komt tot stand door ondertekening van de offerte.",
      },
      {
        number: "3.3",
        text: "Als Sonilux bevestiging naar opdrachtgever/huurder stuurt, is die beslissend voor de inhoud en uitleg van de overeenkomst, onder voorbehoud van kennelijke verschrijvingen. Sonilux kan niet aan zijn aanbod worden gehouden indien opdrachtgever/huurder redelijkerwijs kan begrijpen dat het aanbod, dan wel een onderdeel daarvan, een kennelijke vergissing of verschrijving bevat.",
      },
      {
        number: "3.4",
        text: "Indien opdrachtgever/huurder aantekeningen maakt of reacties geeft op de offerte van Sonilux, dan maken zij geen deel uit van de overeenkomst, tenzij Sonilux deze schriftelijk bevestigt.",
      },
      {
        number: "3.5",
        text: "Een opdracht door opdrachtgever/huurder waaraan geen schriftelijke offerte vooraf is gegaan, behoeft schriftelijke aanvaarding door Sonilux.",
      },
    ],
  },
  {
    number: 4,
    title: "Uitvoering overeenkomst",
    clauses: [
      {
        number: "4.1",
        text: "Sonilux zal zich inspannende diensten naar beste inzicht en vermogen en overeenkomstig de eisen van goed vakmanschap, alsmede zoveel mogelijk overeenkomstig de schriftelijk vastgelegde afspraken, uit te voeren.",
      },
      {
        number: "4.2",
        text: "Sonilux heeft het recht bepaalde werkzaamheden te laten verrichten door derden.",
      },
      {
        number: "4.3",
        text: "Bij het inschakelen van derden zal Sonilux de nodige zorgvuldigheid in acht nemen en bij de selectie van deze derden, zoveel als dit in de relatie tot opdrachtgever/huurder redelijkerwijs mogelijk en gebruikelijk is, met opdrachtgever/huurder overleggen. De kosten van het inschakelen van deze derden komen voor rekening van opdrachtgever/huurder.",
      },
      {
        number: "4.4",
        text: "De opdrachtgever/huurder draagt er zorg voor dat alle gegevens, waarvan Sonilux aangeeft dat deze noodzakelijk zijn of waarvan de opdrachtgever/huurder redelijkerwijs behoort te begrijpen dat deze noodzakelijk zijn voor het uitvoeren van de overeenkomst, tijdig aan Sonilux worden verstrekt. Indien de voor de uitvoering van de overeenkomst benodigde gegevens niet tijdig aan Sonilux zijn verstrekt, heeft Sonilux het recht de uitvoering van de overeenkomst op te schorten en/of de uit de vertraging voortvloeiende extra kosten volgens de alsdan gebruikelijke tarieven aan de opdrachtgever/huurder in rekening te brengen.",
      },
      {
        number: "4.5",
        text: "De opdrachtgever/huurder draagt er zorg voor dat Sonilux zijn diensten tijdig en deugdelijk kan verrichten. Indien opdrachtgever/huurder zijn afspraken hieromtrent niet nakomt, is hij gehouden de hieruit voortvloeiende schade te vergoeden.",
      },
      {
        number: "4.6",
        text: "Indien voor de uitvoering van diensten een termijn is overeengekomen of opgegeven, dan is dit nimmer een fatale termijn. Bij overschrijding van een termijn dient de opdrachtgever/huurder Sonilux hiervan schriftelijk in gebreke te stellen. Sonilux dient daarbij een redelijke termijn te worden geboden om alsnog uitvoering te geven aan de overeenkomst.",
      },
      {
        number: "4.7",
        text: "Klachten over de uitgevoerde werkzaamheden dienen, op straffe van verval van rechten, binnen 14 dagen na de oplevering via de e-mail aan Sonilux kenbaar te worden gemaakt. Na het verstrijken van deze klachttermijn wordt de opdrachtgever/huurder geacht volledig akkoord te zijn met de oplevering en met de uitgevoerde werkzaamheden en is de overeenkomst volledig afgerond.",
      },
    ],
  },
  {
    number: 5,
    title: "Wijziging van de overeenkomst",
    clauses: [
      {
        number: "5.1",
        text: "Indien tijdens de uitvoering van de overeenkomst blijkt dat het voor een behoorlijke uitvoering daarvan noodzakelijk is om deze te wijzigen of aan te vullen, zullen Sonilux en opdrachtgever/huurder tijdig en in onderling overleg tot aanpassing van de overeenkomst overgaan",
      },
      {
        number: "5.2",
        text: "Indien de overeenkomst wordt gewijzigd, daaronder begrepen een aanvulling, is er sprake van een aanvullende opdracht. Over deze aanvullende opdracht zal vooraf een aparte afspraak over de honorering worden gemaakt. Zonder aanvullende offerte gelden de oorspronkelijke voorwaarden, waarbij de extra diensten tegen het afgesproken tarief betaald worden.",
      },
      {
        number: "5.3",
        text: "Het niet of niet onmiddellijk uitvoeren van de gewijzigde overeenkomst levert geen wanprestatie van Sonilux op en is voor de opdrachtgever/huurder geen grond om de overeenkomst op te zeggen of te ontbinden.",
      },
      {
        number: "5.4",
        text: "Wijzigingen in de oorspronkelijk gesloten overeenkomst tussen Sonilux en opdrachtgever/huurder zijn pas geldig vanaf het moment dat deze wijzigingen door middel van een aanvullende of gewijzigde overeenkomst zijn aanvaard door beide partijen. De algemene voorwaarden zijn op deze wijziging van toepassing.",
      },
    ],
  },
  {
    number: 6,
    title: "Opschorting, ontbinding en tussentijdse opzegging van de overeenkomst",
    clauses: [
      {
        number: "6.1",
        text: "Sonilux is bevoegd de nakoming van de verplichtingen op te schorten of de overeenkomst te ontbinden, indien de opdrachtgever/huurder de verplichtingen uit de overeenkomst niet, niet volledig of niet tijdig nakomt, dan wel dat Sonilux goede grond heeft te vrezen dat de opdrachtgever/huurder in die verplichtingen zal tekortschieten.",
      },
      {
        number: "6.2",
        text: "Voorts is Sonilux bevoegd de overeenkomst te ontbinden indien zich omstandigheden voordoen welke van dien aard zijn dat nakoming van de overeenkomst onmogelijk is of ongewijzigde instandhouding van de overeenkomst in redelijkheid niet kan worden gevergd.",
      },
      {
        number: "6.3",
        text: "Indien tijdens de uitvoering van de overeenkomst blijkt dat Sonilux niet de gewenste kwaliteit kan leveren die haar gebruikelijk is, of indien blijkt dat de overeenkomst wegens zwaarwegende belangen niet voortgezet kan worden, zullen Sonilux en opdrachtgever/huurder in overleg tot een oplossing proberen te komen/een passende regeling treffen.",
      },
      {
        number: "6.4",
        text: "Indien de opdrachtgever/huurder zijn uit de overeenkomst voortvloeiende verplichtingen niet nakomt en deze niet-nakoming ontbinding rechtvaardigt, dan is Sonilux gerechtigd de overeenkomst terstond en met directe ingang te ontbinden zonder enige verplichting zijnerzijds tot betaling van enige schadevergoeding of schadeloosstelling, terwijl de opdrachtgever/huurder, uit hoofde van wanprestatie, wel tot schadevergoeding of schadeloosstelling is verplicht.",
      },
    ],
  },
  {
    number: 7,
    title: "Annulering",
    clauses: [
      {
        number: "7.1",
        text: "Annulering van de overeenkomst na ondertekening van de offerte is niet mogelijk, tenzij de werkzaamheden nog geen aanvang hebben genomen.",
      },
      {
        number: "7.2",
        text: "Annulering dient schriftelijk te geschieden en uitdrukkelijk te worden bevestigd door Sonilux.",
      },
      {
        number: "7.3",
        text: "Bij annulering na ondertekening van de offerte is Sonilux gerechtigd een boete van 50% van het overeengekomen bedrag in de offerte in rekening te brengen indien de werkzaamheden op locatie nog geen aanvang hebben genomen, en 100% indien de werkzaamheden wel aanvang hebben genomen.",
      },
    ],
  },
  {
    number: 8,
    title: "Kosten, honorering en betaling",
    clauses: [
      {
        number: "8.1",
        text: "Alle genoemde bedragen in de offerte zijn in euro’s en exclusief BTW, tenzij anders vermeld. Tevens is Sonilux bevoegd reiskosten in rekening te brengen.",
      },
      {
        number: "8.2",
        text: "Sonilux heeft het recht om kennelijk foutieve verschrijvingen in de prijsopgave te herstellen.",
      },
      {
        number: "8.3",
        text: "Betaling dient te geschieden middels bankoverschrijving, binnen 14 dagen na facturatie in de valuta die is gefactureerd, tenzij een andere termijn is overeengekomen.",
      },
      {
        number: "8.4",
        text: "De opdrachtgever/huurder heeft de plicht om onjuistheden in de vermelde of verstrekte betaalgegevens onverwijld aan Sonilux mede te delen.",
      },
      {
        number: "8.5",
        text: "Sonilux maakt gebruik van een aanbetalingsregeling. Indien niet anders overeengekomen dient opdrachtgever/huurder 50% van het bedrag in de offerte te voldoen voor aanvang van de opdracht. De overige 50% dient opdrachtgever/huurder te voldoen binnen 14 dagen na afronding van de diensten.",
      },
      {
        number: "8.6",
        text: "Sonilux zal termijnbetaling als bedoeld in lid 5 uitdrukkelijk vermelden in de offerte. De termijnbetaling dient binnen 14 dagen na de factuurdatum plaats te vinden. Indien betaling in termijnen is overeengekomen en Sonilux zijn verplichtingen inzake voortzetting van de diensten niet nakomt, heeft de opdrachtgever/huurder de bevoegdheid betaling op te schorten.",
      },
      {
        number: "8.7",
        text: "Opdrachtgever/huurder gaat akkoord met de mogelijkheid van digitale facturering, tenzij uitdrukkelijk schriftelijk anders overeengekomen.",
      },
      {
        number: "8.8",
        text: "Indien de opdrachtgever/huurder in gebreke blijft in de tijdige betaling van een factuur, dan is de opdrachtgever/huurder van rechtswege in verzuim, zonder dat daarvoor verdere ingebrekestelling is vereist. De opdrachtgever/huurder is alsdan de wettelijke rente verschuldigd. De rente over het opeisbare bedrag zal worden berekend vanaf het moment dat de opdrachtgever/huurder in verzuim is tot het moment van voldoening van het volledig verschuldigde bedrag.",
      },
      {
        number: "8.9",
        text: "Indien Sonilux besluit een vordering wegens niet-betaling van één of meer niet-betaalde facturen langs gerechtelijke weg te incasseren, is opdrachtgever/huurder, naast de verschuldigde hoofdsom en de in artikel 8.8 genoemde rente, tevens gehouden alle in redelijkheid gemaakte gerechtelijke en buitengerechtelijke kosten te vergoeden. De vergoeding van gemaakte gerechtelijke en buitengerechtelijke kosten wordt vastgesteld conform het alsdan geldende besluit dat ziet op vergoeding voor buitengerechtelijke incassokosten.",
      },
    ],
  },
  {
    number: 9,
    title: "Aansprakelijkheid",
    clauses: [
      {
        number: "9.1",
        text: "De opdrachtgever/huurder is verantwoordelijk voor het aandragen van correcte en representatieve gegevens en informatie die nodig zijn voor het uitvoeren van de overeenkomst. Sonilux is niet aansprakelijk voor schade indien opdrachtgever/huurder onjuiste of niet-representatieve gegevens heeft verstrekt.",
      },
      {
        number: "9.2",
        text: "Indien Sonilux voor het uitvoeren van de overeenkomst afhankelijk is van gegevens van derden, is Sonilux niet aansprakelijk voor het niet-nakomen van de overeenkomst indien derden desbetreffende gegevens weigeren of niet-representatieve gegevens verstrekken.",
      },
      {
        number: "9.3",
        text: "De opdrachtgever/huurder is te allen tijde zelf verantwoordelijk voor de beslissingen die hij maakt naar aanleiding van de dienstverlening van Sonilux.",
      },
      {
        number: "9.4",
        text: "Sonilux is niet aansprakelijk voor fouten of nalatigheden van door haar ingeschakelde derden. Indien Sonilux gebruik maakt van de diensten van derden, zijn/blijven deze jegens opdrachtgever/huurder aansprakelijk voor schade, waaronder begrepen maar niet uitsluitend gevolgschade",
      },
      {
        number: "9.5",
        text: "Sonilux is niet aansprakelijk voor indirecte schade, waaronder maar niet uitsluitend begrepen gevolgschade.",
      },
      {
        number: "9.6",
        text: "Sonilux is niet aansprakelijk voor het niet of niet tijdig voldoen aan de verplichtingen, voortvloeiend uit de overeenkomst, in geval dit veroorzaakt wordt door overmacht als bedoeld in artikel 10.",
      },
      {
        number: "9.7",
        text: "De opdrachtgever/huurder vrijwaart Sonilux voor aanspraken van derden, van welke aard ook, die verband houden met de diensten.",
      },
      {
        number: "9.8",
        text: "Indien Sonilux aansprakelijk wordt gehouden, zal zij uitsluitend aansprakelijk zijn voor directe schade die daadwerkelijk door de opdrachtgever/huurder is opgelopen, betaald of geleden is vanwege een aantoonbaar tekortschieten van Sonilux’s verplichtingen met betrekking tot haar diensten.",
      },
      {
        number: "9.9",
        text: "De aansprakelijkheid van Sonilux is beperkt tot het door de verzekeraar gedekte en uitgekeerde bedrag. Indien de verzekeraar niet tot uitkering overgaat, dan wel indien Sonilux niet voor deze is verzekerd, is de aansprakelijkheid beperkt tot het door opdrachtgever/huurder betaalde bedrag.",
      },
      {
        number: "9.10",
        text: "De beperking van de aansprakelijkheid zoals beschreven in dit artikel geldt niet indien sprake is van opzet of bewuste roekeloosheid aan de zijde van Sonilux.",
      },
      {
        number: "9.11",
        text: "Deze bepaling sluit geen aansprakelijkheid uit voor zover aansprakelijkheid bij Wet niet mag worden beperkt of uitgesloten.",
      },
    ],
  },
  {
    number: 10,
    title: "Overmacht",
    clauses: [
      {
        number: "10.1",
        text: "Onder overmacht wordt verstaan, alle van buiten komende oorzaken, buiten wil of toedoen van Sonilux, waardoor tijdige, volledige of juiste nakoming van de overeenkomst niet meer mogelijk is.",
      },
      {
        number: "10.2",
        text: "Onder overmacht zoals in Lid 1 bedoeld, wordt mede verstaan, maar is niet beperkt tot: niet nakoming van een derde, ziekte van personeel van Sonilux zelf of een derde, vertraging van verkeer en openbaar vervoer, abnormale weersomstandigheden, storingen in water- en energieleveringen, stakingen, ernstige storingen in de systemen van Sonilux, het falen van de techniek van Sonilux, brand, overstromingen, natuurrampen, rellen, oorlog of anderszins binnenlandse onrusten.",
      },
      {
        number: "10.3",
        text: "In geval van overmacht wordt nakoming van de overeenkomst opgeschort zolang de overmacht aanhoudt.",
      },
      {
        number: "10.4",
        text: "Indien de overmacht langer dan één maand aanhoudt, zijn beide partijen gerechtigd de overeenkomst zonder tussenkomst van de rechter te ontbinden. In een dergelijk geval zal Sonilux overgaan tot terugbetaling van eventueel betaalde bedragen, met daarop in mindering gebracht alle kosten/te declareren uren die Sonilux heeft gemaakt met betrekking tot de overeenkomst.",
      },
    ],
  },
  {
    number: 11,
    title: "Vertrouwelijkheid van gegevens",
    clauses: [
      {
        number: "11.1",
        text: "Elk der partijen garandeert dat alle van de andere partij ontvangen gegevens waarvan men weet of dient te weten dat deze van vertrouwelijke aard zijn, geheim blijven. De partij die vertrouwelijke gegevens ontvangt, zal deze slechts gebruiken voor het doel waarvoor deze verstrekt zijn. Gegevens worden in ieder geval als vertrouwelijk beschouwd indien deze door een der partijen als zodanig zijn aangeduid. Sonilux kan hieraan niet worden gehouden indien de verstrekking van gegevens aan een derde noodzakelijk is ingevolge een rechterlijke uitspraak, een wettelijk voorschrift of voor correcte uitvoering van de overeenkomst.",
      },
    ],
  },
  {
    number: 12,
    title: "Intellectuele eigendom",
    clauses: [
      {
        number: "12.1",
        text: "Sonilux behoudt zich de rechten en bevoegdheden voor die hem toekomen op grond van de Auteurswet.",
      },
      {
        number: "12.2",
        text: "Alle door Sonilux geleverde zaken, waaronder bedoeld maar niet uitsluitend: ontwerpen blijven eigendom van Sonilux en zijn uitsluitend bedoeld om te worden gebruikt door opdrachtgever/huurde in het kader van de diensten. De hiervoor genoemde gegevens/zaken ogen niet door opdrachtgever/huurder zonder uitdrukkelijke voorafgaande toestemming van Sonilux worden verveelvoudigd, openbaar gemaakt, geëxploiteerd of ter kennis van derden gebracht. Indien opdrachtgever/huurder zich niet houdt aan deze bepaling is Sonilux gerechtigd schadevergoeding te vorderen.",
      },
      {
        number: "12.3",
        text: "Opdrachtgever/huurder garandeert dat geen rechten van derden zich verzetten tegen beschikbaarstelling aan Sonilux van gegevens. Opdrachtgever/huurder zal Sonilux vrijwaren tegen elke actie die gebaseerd is op de bewering dat zodanig beschikbaar stellen, gebruiken, bewerken, installeren of incorporeren inbreuk maakt op enig recht van derden.",
      },
    ],
  },
  {
    number: 13,
    title: "Voorwaarden verhuur",
    intro: "Onverminderd hetgeen bepaald in overige artikelen geld voor de verhuur van goederen het navolgende",
    clauses: [
      {
        number: "13.1",
        text: "Het gehuurde blijft te allen tijde eigendom van Sonilux",
      },
      {
        number: "13.2",
        text: "Indien niet anders overeengekomen is de huurder gehouden, bij ondertekening van de huurovereenkomst, doch in ieder geval voordat de huurder de gehuurde goederen in ontvangst neemt de in de huurovereenkomst of (opdracht) bevestiging genoemde waarborgsom te voldoen. Na beëindiging van de huurovereenkomst en nadat de gehuurde goederen aan Sonilux zijn geretourneerd, wordt de waarborgsom terugbetaald onder aftrek van de nog onbetaalde rekeningen en/of schadevergoedingen, ook indien deze voortvloeien uit andere (huur)overeenkomsten.",
      },
      {
        number: "13.3",
        text: "De huurder wordt geadviseerd de risico’s tegen storm, diefstal, vernieling, brand, blikseminslag enz. te verzekeren.",
      },
      {
        number: "13.4",
        text: "Indien voor plaatsing van het gehuurde volgens de plaatselijke gemeentelijke instantie een vergunning is vereist, zal de huurder er zorg voor dragen dat een dergelijke vergunning aanwezig is op het moment dat met de montage van het gehuurde een aanvang wordt gemaakt. De uit de vergunningsaanvraag voortgekomen kosten komen geheel voor rekening van de huurder.",
      },
      {
        number: "13.5",
        text: "Huurder zal de gehuurde goederen gedurende de huurperiode als een goede huurder onder zich houden en in overeenstemming met de bestemming gebruiken. Het is de huurder niet toegestaan de gehuurde goederen zonder voorafgaande schriftelijke toestemming van Sonilux aan een ander onder te verhuren, weer te verhuren of aan de andere kant in gebruik te geven. Huurder is niet gerechtigd veranderingen in c.q. aan het gehuurde aan te brengen. Het beplakken of beschilderen van het gehuurde, alsmede het bevestigen/ophangen van materiaal door middel van spijkers, schroeven, nietjes, plakband e.d. is niet toegestaan. Het is de huurder niet toegestaan open vuur, zoals barbecue e.d., in houten constructies te gebruiken. Verwarmingsbronnen, zoals hete luchtbranders, straalkachels en verlichting dienen zodanig te worden geplaatst of opgehangen, dat geen schade aan de constructie kan worden toegebracht",
      },
      {
        number: "13.6",
        text: "De huurder is tijdens de huurperiode en zolang hij de goederen onder zich heeft aansprakelijk voor verlies, beschadiging, breuk van en elke kwaliteitsvermindering aan de goederen, door welke oorzaak dan ook. In deze gevallen blijft de huurprijs verschuldigd, daarnaast wordt de vervangingswaarde van de verloren gegane en beschadigde goederen aan de huurder in rekening gebracht",
      },
      {
        number: "13.7",
        text: "De goederen worden gehuurd voor de periode zoals vermeld in de huurovereenkomst of (opdracht)bevestiging van Sonilux. Indien de gehuurde goederen na het verstrijken van de huurperiode niet tijdig worden geretourneerd, dan wel niet op het afgesproken tijdstip voor transport gereed staan, zal voor iedere dag dat Sonilux de goederen niet tot haar beschikking heeft de normale huurprijs in rekening worden gebracht onverminderd het recht van Sonilux op schadevergoeding.",
      },
      {
        number: "13.8",
        text: "Bij verlies, diefstal, schade, beschadigingen, e.d. dient de huurder hiervan Sonilux onmiddellijk van op de hoogte te brengen. De huurder is aansprakelijk voor verlies, diefstal, beschadiging, breuk of het op enigerlei wijze onbruikbaar worden van de gehuurde goederen en zal dan de gehuurde goederen tegen nieuwwaarde dienen te vergoeden. Indien schade aan het verhuurde is geconstateerd, zal de schadevergoeding door Sonilux worden gebaseerd op de gebruikswaarde. Deze waardebepaling zal namens Sonilux worden vastgesteld en is voor de huurder bindend.",
      },
      {
        number: "13.9",
        text: "Indien zoekgeraakte goederen of onderdelen daarvan door de huurder worden teruggevonden, dient de huurder deze binnen 3 dagen nadat de goederen in overeenstemming met afspraak hadden moeten zijn geretourneerd alsnog aan Sonilux te retourneren. Een eventuele al door de huurder betaalde schadevergoeding zal, indien de teruggevonden goederen zich nog in dezelfde staat bevinden als bij aanvang van de huurperiode, door Sonilux aan huurder worden terugbetaald met eventuele mindering van inkomstenderving. Sonilux is hierover geen rente aan de huurder verschuldigd.",
      },
      {
        number: "13.10",
        text: "De huurder is gehouden de gehuurde goederen in dezelfde staat te retourneren als waarin de huurder de goederen bij aanvang van de huurovereenkomst heeft ontvangen. Sonilux is slechts gehouden tot restitueren van de waarborgsom op het moment dat de huurder aan al zijn verplichtingen heeft voldaan. Sonilux is over de waarborgsom geen rente verschuldigd.",
      },
      {
        number: "13.11",
        text: "Zodra Sonilux de gehuurde goederen heeft terugontvangen, worden deze goederen gecontroleerd en in aanwezigheid van de huurder geteld. De telling door Sonilux is bindend.",
      },
      {
        number: "13.12",
        text: "De administratie van Sonilux strekt tegenover de huurder tot volledig bewijs, behoudens het door de huurder te leveren tegenbewijs.",
      },
      {
        number: "13.13",
        text: "De expertisekosten ten behoeve van het vaststellen van schade, reparatie- en reinigingskosten komen voor rekening van de huurder. De huurder is te allen tijde gebonden aan de bevindingen van Sonilux dan wel aan de bevindingen van de door Sonilux ingeschakelde expert. Indien Sonilux de schade beneden de € 750,- begroot, zal de expertise door Sonilux zelf worden verricht",
      },
      {
        number: "13.14",
        text: "Indien de huurder zelf zorgdraagt voor het transport van de gehuurde goederen, geschiedt dit transport geheel voor rekening en risico van de huurder. De huurder is verplicht de gehuurde goederen te verpakken en te laden in overeenstemming met de aard van de goederen en de wijze van transport. Indien op verzoek van de huurder bij het laden/lossen van de gehuurde goederen gebruik wordt gemaakt van de diensten van Sonilux, geschiedt dit geheel voor rekening en risico van de huurder.",
      },
      {
        number: "13.15",
        text: "Indien Sonilux zorgdraagt voor het transport van de gehuurde goederen, vindt bezorging uitsluitend plaats op de begane grond. De huurder dient ervoor te zorgen dat iemand gedurende de afgesproken bezorgdag- en tijdstip aanwezig is voor het in ontvangst nemen van de gehuurde goederen, bij gebreke waarvan Sonilux het recht heeft om het gehuurde mee terug te nemen. De hierdoor ontstane kosten zijn voor rekening van de huurder.",
      },
      {
        number: "13.16",
        text: "De goederen dienen op de haaldag op de begane grond gereed te staan voor transport, op deze wijze en plek als door Sonilux is afgeleverd. Zijn de goederen niet in gereedheid gebracht voor transport, dan dient de huurder de extra kosten die hierdoor ontstaan te vergoeden. Deze extra kosten bestaan onder meer uit de huurprijs die per dag voor het gehuurde wordt berekend, extra transportkosten, extra arbeidsloon e.d.",
      },
      {
        number: "13.17",
        text: "Meubilair, inrichtingen, constructies etc. dienen aan het einde van een huurperiode zo dicht mogelijk bij elkaar opgestapeld te staan om zodoende een spoedig transport mogelijk te maken.",
      },
    ],
  },
  {
    number: 14,
    title: "Reclames",
    clauses: [
      {
        number: "14.1",
        text: "Opdrachtgever/huurder is verplicht direct bij het in ontvangst nemen van de dienst over te gaan op controle daarvan, tenzij is afgesproken dat Sonilux een conceptversie zou versturen. Fouten of onjuistheden die bij een eerste inspectie geconstateerd kunnen worden, in acht nemende De eisen van redelijkheid en billijkheid, dienen binnen drie (3) werkdagen na ontvangst van de diensten schriftelijk aan Sonilux te worden gemeld.",
      },
      {
        number: "14.2",
        text: "Overige klachten, waaronder begrepen klachten die niet bij een eerste inspectie geconstateerd konden worden, dienen uiterlijk binnen één (1) week schriftelijk te worden gemeld bij Sonilux.",
      },
    ],
  },
  {
    number: 15,
    title: "Identiteit van Sonilux",
    clauses: [
      {
        number: "15.1",
        text: "Sonilux en Sonilux verhuur zijn bij de KvK geregistreerd onder nummer 14080358 en draagt btw identificatie nummer NL002179825B92. Sonilux is gevestigd aan de Grensstraat 135(a) te 6374CR Landgraaf en is per e-mail te bereiken via sonilux@icloud.com of telefonisch op 0645240386.",
      },
    ],
  },
  {
    number: 16,
    title: "Verval van vorderingsrecht",
    clauses: [
      {
        number: "16.1",
        text: "Voor zover in deze algemene voorwaarden niet anders is bepaald, vervalt een vorderingsrecht in ieder geval binnen 1 jaar na het ontstaan van het vorderingsrecht.",
      },
    ],
  },
  {
    number: 17,
    title: "Toepasselijk recht en bevoegde rechter",
    clauses: [
      {
        number: "17.1",
        text: "Op de rechtsverhouding tussen Sonilux en haar opdrachtgever/huurder is uitsluitend onderworpen aan Nederlands recht.",
      },
      {
        number: "17.2",
        text: "De rechter in de vestigingsplaats van Sonilux is bij uitsluiting bevoegd van geschillen kennis te nemen. De opdrachtgever/huurder heeft 1 maand de tijd nadat Sonilux zich schriftelijk jegens de opdrachtgever/huurder op dit beding heeft beroepen om voor beslechting van het geschil voor de volgens de wet bevoegde rechter te kiezen.",
      },
    ],
  },
]
