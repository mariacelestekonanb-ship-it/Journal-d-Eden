import type { QuestionItem } from "@/types";

export const questions: QuestionItem[] = [
  {
    slug: "qui-possede-l-espace",
    question: "Qui possède l'espace extra-atmosphérique ?",
    reponseCourte:
      "Personne : le Traité de l'espace de 1967 interdit toute appropriation nationale de l'espace, de la Lune et des autres corps célestes.",
    contexte: [
      "Depuis les débuts de la conquête spatiale, la question de la souveraineté sur l'espace a opposé deux logiques : celle, classique, de l'appropriation territoriale qui a présidé au partage des continents, et celle, nouvelle, d'un bien commun de l'humanité.",
      "Cette tension a resurgi avec l'essor du New Space : si aucun État ne peut posséder l'espace, qu'en est-il des ressources qu'on y trouve ou des positions orbitales qu'on y occupe ?",
    ],
    explication: [
      { type: "heading", text: "Le principe de non-appropriation" },
      {
        type: "paragraph",
        text: "L'article II du Traité de l'espace de 1967 est sans ambiguïté : l'espace extra-atmosphérique, la Lune et les autres corps célestes ne peuvent faire l'objet d'appropriation nationale, par proclamation de souveraineté, utilisation, occupation ou tout autre moyen.",
      },
      {
        type: "paragraph",
        text: "Ce principe rappelle les régimes de la haute mer et de l'Antarctique : certains espaces échappent à toute logique de possession étatique exclusive.",
      },
      {
        type: "callout",
        tone: "info",
        text: "Non-appropriation ne veut pas dire absence de droit : les objets spatiaux restent soumis à la juridiction de l'État sur le registre duquel ils sont inscrits, où qu'ils se trouvent.",
      },
      { type: "heading", text: "Un principe qui n'empêche pas la juridiction" },
      {
        type: "paragraph",
        text: "L'article VIII du même traité précise que l'État d'immatriculation conserve juridiction et contrôle sur son objet spatial et son personnel, même en orbite ou sur un corps céleste.",
      },
      {
        type: "list",
        items: [
          "Aucun drapeau planté ne vaut titre de propriété",
          "Un satellite reste soumis à la juridiction de son État d'immatriculation",
          "La Lune et les astéroïdes ne peuvent être revendiqués par un État",
        ],
      },
      { type: "heading", text: "Le débat sur les ressources" },
      {
        type: "paragraph",
        text: "Le sujet le plus disputé aujourd'hui ne porte plus sur le territoire, mais sur les ressources : extraire de la glace ou des minerais constitue-t-il une forme d'appropriation déguisée ? Les États-Unis, le Luxembourg ou le Japon ont tranché par la négative dans leur droit national.",
      },
    ],
    pointsCles: [
      "L'espace, la Lune et les corps célestes ne peuvent être revendiqués par aucun État.",
      "Un objet spatial reste sous la juridiction de son État d'immatriculation, même en orbite.",
      "Le débat actuel porte sur l'exploitation des ressources, pas sur le territoire lui-même.",
      "Plusieurs États autorisent déjà leurs opérateurs privés à s'approprier les ressources extraites.",
    ],
    references: [
      {
        type: "Traité",
        titre:
          "Traité sur les principes régissant les activités des États en matière d'exploration et d'utilisation de l'espace extra-atmosphérique",
        citation: "Articles II et VIII, 1967",
        organisme: "ONU / UNOOSA",
        url: "https://www.unoosa.org/oosa/fr/ourwork/spacelaw/treaties/outerspacetreaty.html",
      },
      {
        type: "Traité",
        titre:
          "Accord régissant les activités des États sur la Lune et les autres corps célestes",
        citation: "1979",
        organisme: "ONU / UNOOSA",
      },
      {
        type: "Loi",
        titre: "Space Resource Exploration and Utilization Act",
        citation: "51 U.S.C. § 51303, 2015",
        organisme: "Congrès des États-Unis",
      },
    ],
    domaine: "droit-spatial",
    categorie: "traites-spatiaux",
    niveau: "Débutant",
    tempsLecture: 4,
    dateMiseAJour: "2026-11-27",
  },
  {
    slug: "responsabilite-collision-satellites",
    question: "Qui est responsable en cas de collision entre deux satellites ?",
    reponseCourte:
      "La Convention sur la responsabilité de 1972 impose une responsabilité de l'État de lancement, objective au sol et pour faute en orbite.",
    contexte: [
      "Avec plus de 10 000 satellites actifs en orbite basse, le risque de collision n'est plus théorique. Quand deux objets appartenant à des États différents entrent en contact, la question de la réparation devient rapidement diplomatique autant que juridique.",
      "Le droit spatial a anticipé ce scénario dès les années 1970, avec un régime de responsabilité pensé pour un espace alors bien moins encombré qu'aujourd'hui.",
    ],
    explication: [
      { type: "heading", text: "Deux régimes selon le lieu du dommage" },
      {
        type: "paragraph",
        text: "La Convention sur la responsabilité de 1972 distingue les dommages causés au sol ou à un aéronef en vol de ceux causés en orbite à un autre objet spatial.",
      },
      {
        type: "callout",
        tone: "info",
        text: "Au sol, la responsabilité est objective : point besoin de prouver une faute, l'État de lancement répond automatiquement du dommage causé par son objet.",
      },
      { type: "heading", text: "En orbite, la faute doit être prouvée" },
      {
        type: "paragraph",
        text: "Pour un dommage causé en orbite, comme une collision entre deux satellites, l'État demandeur doit démontrer une faute de l'État de lancement responsable ou des personnes dont il doit répondre.",
      },
      {
        type: "paragraph",
        text: "Cette exigence de preuve, protectrice pour les opérateurs de bonne foi, complique en pratique l'indemnisation : établir une négligence dans une manœuvre d'évitement reste difficile à documenter.",
      },
      {
        type: "list",
        items: [
          "Dommage au sol : responsabilité automatique de l'État de lancement",
          "Dommage en orbite : la faute doit être prouvée",
          "Une seule réclamation a été présentée sur le fondement de la Convention (Cosmos 954, 1978), réglée par un accord négocié en 1981",
        ],
      },
      { type: "heading", text: "Un cadre sous tension" },
      {
        type: "paragraph",
        text: "La multiplication des constellations privées ravive le débat : faut-il durcir ce régime pour l'adapter à un trafic orbital devenu massif ?",
      },
    ],
    pointsCles: [
      "Le régime de responsabilité change selon que le dommage survient au sol ou en orbite.",
      "Au sol, l'État de lancement répond automatiquement, sans preuve de faute.",
      "En orbite, l'État demandeur doit démontrer une faute imputable à l'État responsable.",
      "Une seule réclamation a été présentée sur le fondement de la Convention (Cosmos 954), réglée à l'amiable sans décision sur le fond.",
    ],
    references: [
      {
        type: "Convention",
        titre:
          "Convention sur la responsabilité internationale pour les dommages causés par des objets spatiaux",
        citation: "Articles II et III, 1972",
        organisme: "ONU / UNOOSA",
      },
      {
        type: "Traité",
        titre: "Traité de l'espace",
        citation: "Article VII, 1967",
        organisme: "ONU / UNOOSA",
      },
      {
        type: "Décision",
        titre: "Règlement du différend Cosmos 954 (Canada c. URSS)",
        citation: "Protocole d'accord, 1981",
        organisme: "Canada / URSS",
      },
    ],
    domaine: "droit-spatial",
    categorie: "debris-spatiaux",
    niveau: "Intermédiaire",
    tempsLecture: 6,
    dateMiseAJour: "2026-11-27",
  },
  {
    slug: "peut-on-exploiter-lune",
    question:
      "Une entreprise privée peut-elle exploiter des ressources sur la Lune ?",
    reponseCourte:
      "Le droit international ne l'interdit pas explicitement, mais le régime juridique applicable à l'appropriation des ressources reste débattu entre États.",
    contexte: [
      "L'annonce de missions commerciales visant à extraire de la glace ou du régolithe lunaire a remis sur la table une question restée en suspens depuis 1967 : le droit international autorise-t-il vraiment l'appropriation de ressources spatiales par des acteurs privés ?",
      "En l'absence de règle explicite, plusieurs États ont choisi de légiférer unilatéralement, ouvrant la voie à un cadre juridique fragmenté.",
    ],
    explication: [
      { type: "heading", text: "Un silence du Traité de l'espace" },
      {
        type: "paragraph",
        text: "Le Traité de l'espace interdit l'appropriation nationale des corps célestes, mais ne précise pas le statut des ressources qui en sont extraites. Ce silence explique que la question reste débattue depuis plus de cinquante ans.",
      },
      { type: "heading", text: "Les législations nationales comblent le vide" },
      {
        type: "paragraph",
        text: "Les États-Unis (2015), le Luxembourg (2017), les Émirats arabes unis (2019) et le Japon (2021) ont adopté des lois autorisant leurs opérateurs à s'approprier les ressources extraites, sans revendiquer de souveraineté sur le corps céleste.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Ces lois n'engagent que leurs auteurs : elles ne créent pas, à elles seules, une règle de droit international opposable aux autres États.",
      },
      { type: "heading", text: "Les Accords Artemis, une voie bilatérale" },
      {
        type: "paragraph",
        text: "Portés par la NASA, les Accords Artemis reconnaissent que l'extraction et l'utilisation de ressources spatiales peuvent se faire en conformité avec le droit international existant, sans attendre un nouveau traité.",
      },
      {
        type: "list",
        items: [
          "L'Accord sur la Lune (1979) prévoit un régime international, mais reste très peu ratifié",
          "Les Accords Artemis privilégient des engagements politiques non contraignants, conclus hors du cadre onusien",
          "Le COPUOS discute d'un cadre multilatéral depuis plusieurs années",
        ],
      },
      {
        type: "paragraph",
        text: "Tant qu'aucun consensus multilatéral ne se dégage, la pratique des États précède la règle établie, ce qui n'est pas inhabituel lorsqu'un domaine du droit international est en formation.",
      },
    ],
    pointsCles: [
      "Le Traité de l'espace interdit l'appropriation des corps célestes, sans se prononcer expressément sur les ressources extraites.",
      "Plusieurs États autorisent déjà leurs opérateurs privés à s'approprier des ressources spatiales.",
      "Les Accords Artemis proposent une lecture non contraignante, hors du cadre onusien classique.",
      "Un régime multilatéral reste en discussion au sein du COPUOS.",
    ],
    references: [
      {
        type: "Traité",
        titre: "Traité de l'espace",
        citation: "Article II, 1967",
        organisme: "ONU / UNOOSA",
      },
      {
        type: "Loi",
        titre: "Space Resource Exploration and Utilization Act",
        citation: "51 U.S.C. § 51303, 2015",
        organisme: "Congrès des États-Unis",
      },
      {
        type: "Déclaration",
        titre: "Accords Artemis",
        citation: "Section 10, 2020 (engagement politique non contraignant)",
        organisme: "NASA",
        url: "https://www.nasa.gov/artemis-accords/",
      },
      {
        type: "Traité",
        titre: "Accord sur la Lune",
        citation: "1979",
        organisme: "ONU / UNOOSA",
      },
    ],
    domaine: "droit-spatial",
    categorie: "exploitation-ressources",
    niveau: "Avancé",
    tempsLecture: 7,
    dateMiseAJour: "2026-11-27",
  },
  {
    slug: "licence-lancement-fusee",
    question: "Faut-il une licence pour lancer une fusée privée ?",
    reponseCourte:
      "Oui : chaque État soumet à une autorisation nationale les opérations spatiales menées depuis son territoire ou par ses ressortissants, y compris par des opérateurs privés.",
    contexte: [
      "Un opérateur privé ne peut pas simplement construire une fusée et la lancer : le droit international impose aux États une responsabilité de principe pour toute activité spatiale menée depuis leur territoire ou sous leur juridiction.",
      "Cette responsabilité descend mécaniquement vers l'opérateur, via un régime national de licence propre à chaque pays.",
    ],
    explication: [
      {
        type: "heading",
        text: "Une obligation qui vient du droit international",
      },
      {
        type: "paragraph",
        text: "L'article VI du Traité de l'espace rend les États internationalement responsables des activités spatiales nationales, y compris celles des entités non gouvernementales, et impose que ces activités fassent l'objet d'une autorisation et d'une surveillance continue.",
      },
      { type: "heading", text: "Des régimes nationaux variés" },
      {
        type: "paragraph",
        text: "Aux États-Unis, la Federal Aviation Administration délivre les licences de lancement et de rentrée atmosphérique. En France, la loi relative aux opérations spatiales de 2008 soumet le lancement, la maîtrise en orbite et le retour d'un objet spatial à une autorisation délivrée par le ministre chargé de l'espace. Le CNES n'accorde pas cette autorisation : il exerce, pour le compte de l'État, le contrôle de la conformité technique des systèmes et procédures de l'opérateur, et tient le registre d'immatriculation des objets spatiaux.",
      },
      {
        type: "list",
        items: [
          "Étude de sécurité du lancement et des trajectoires",
          "Assurance ou garantie financière obligatoire",
          "Plan de fin de vie du satellite et de limitation des débris",
        ],
      },
      {
        type: "callout",
        tone: "info",
        text: "Sans autorisation préalable, l'État resterait internationalement responsable d'une activité dont il n'aurait contrôlé ni la sécurité ni la couverture financière : c'est la raison d'être des régimes nationaux d'autorisation.",
      },
      { type: "heading", text: "Un contrôle qui ne s'arrête pas au décollage" },
      {
        type: "paragraph",
        text: "La surveillance continue exigée par le traité se traduit par des obligations de suivi tout au long de la mission, jusqu'à la désorbitation ou la mise en orbite-cimetière du satellite.",
      },
    ],
    pointsCles: [
      "Le Traité de l'espace impose aux États d'autoriser et de surveiller les activités spatiales privées.",
      "Chaque État a son propre régime d'autorisation : la FAA aux États-Unis ; en France, le ministre chargé de l'espace, après contrôle technique du CNES.",
      "La licence couvre la sécurité du lancement, l'assurance et la fin de vie du satellite.",
      "La surveillance étatique se poursuit après le lancement, jusqu'à la fin de la mission.",
    ],
    references: [
      {
        type: "Traité",
        titre: "Traité de l'espace",
        citation: "Article VI, 1967",
        organisme: "ONU / UNOOSA",
      },
      {
        type: "Loi",
        titre: "Loi relative aux opérations spatiales",
        citation: "Loi n° 2008-518, 2008",
        organisme: "République française",
      },
      {
        type: "Loi",
        titre: "Commercial Space Launch Act",
        citation: "51 U.S.C. chapitre 509, 1984 (modifié)",
        organisme: "Congrès des États-Unis",
      },
    ],
    domaine: "droit-spatial",
    categorie: "new-space",
    niveau: "Débutant",
    tempsLecture: 5,
    dateMiseAJour: "2026-11-27",
  },
  {
    slug: "quest-ce-que-rgpd",
    question: "Qu'est-ce que le RGPD et à qui s'applique-t-il ?",
    reponseCourte:
      "Le Règlement général sur la protection des données encadre le traitement des données personnelles par les organismes établis dans l'Union, mais aussi par ceux qui ciblent des personnes se trouvant dans l'Union.",
    contexte: [
      "Avant 2018, chaque État membre de l'Union européenne appliquait ses propres règles de protection des données, issues d'une directive de 1995 pensée pour un monde sans smartphones ni réseaux sociaux.",
      "Le RGPD répond à ce décalage en unifiant les règles à l'échelle européenne et en leur donnant une portée qui dépasse les frontières de l'Union.",
    ],
    explication: [
      { type: "heading", text: "Un règlement directement applicable" },
      {
        type: "paragraph",
        text: "Contrairement à une directive, un règlement européen s'applique directement dans chaque État membre, sans loi de transposition. C'est ce qui a permis une harmonisation rapide des règles en 2018.",
      },
      { type: "heading", text: "Un champ d'application extraterritorial" },
      {
        type: "paragraph",
        text: "Le RGPD s'applique à tout responsable de traitement établi dans l'Union, mais aussi à toute entité hors UE qui cible des personnes se trouvant dans l'Union pour leur offrir des biens et services ou suivre leur comportement (article 3, paragraphe 2).",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Une entreprise américaine sans aucun établissement en Europe peut donc être pleinement soumise au RGPD dès lors qu'elle vise des personnes se trouvant dans l'Union.",
      },
      { type: "heading", text: "Les principes clés" },
      {
        type: "list",
        items: [
          "Licéité, loyauté et transparence du traitement",
          "Minimisation des données collectées",
          "Limitation de la finalité du traitement",
          "Droits renforcés : accès, rectification, effacement, portabilité",
        ],
      },
      {
        type: "paragraph",
        text: "Le non-respect de ces principes expose à des sanctions pouvant atteindre 20 millions d'euros ou 4 % du chiffre d'affaires mondial annuel, le montant le plus élevé étant retenu, ce qui en fait l'un des cadres les plus dissuasifs au monde.",
      },
    ],
    pointsCles: [
      "Le RGPD est un règlement européen directement applicable depuis mai 2018.",
      "Son champ d'application est extraterritorial : il vise aussi les entreprises non européennes ciblant des personnes se trouvant dans l'UE.",
      "Il repose sur des principes de licéité, minimisation et limitation de la finalité.",
      "Les sanctions peuvent atteindre 4 % du chiffre d'affaires mondial annuel.",
    ],
    references: [
      {
        type: "Règlement",
        titre: "Règlement général sur la protection des données",
        citation: "Règlement (UE) 2016/679",
        organisme: "Union européenne",
        url: "https://eur-lex.europa.eu/legal-content/FR/TXT/?uri=CELEX%3A32016R0679",
      },
      {
        type: "Site officiel",
        titre: "Le RGPD, en pratique",
        citation: "Guides et fiches pratiques",
        organisme: "CNIL",
        url: "https://www.cnil.fr/fr/reglement-europeen-protection-donnees",
      },
    ],
    domaine: "droit-numerique",
    categorie: "protection-donnees",
    niveau: "Débutant",
    tempsLecture: 4,
    dateMiseAJour: "2026-11-27",
  },
  {
    slug: "ia-act-systemes-haut-risque",
    question: "Qu'est-ce qu'un système d'IA « à haut risque » selon l'AI Act ?",
    reponseCourte:
      "Un système utilisé dans des domaines sensibles (recrutement, crédit, éducation, justice…) ou intégré comme composant de sécurité à un produit réglementé (dispositif médical, machine…), soumis à des obligations renforcées de conformité et de surveillance.",
    contexte: [
      "Les usages de l'intelligence artificielle sont très divers, du simple filtre anti-spam à l'algorithme de recrutement. L'Union européenne a donc choisi de ne pas les encadrer tous de la même manière.",
      "L'AI Act introduit une classification par niveau de risque, où les obligations croissent avec la sensibilité de l'usage.",
    ],
    explication: [
      { type: "heading", text: "Une approche fondée sur le risque" },
      {
        type: "paragraph",
        text: "Plus l'usage d'un système d'IA est susceptible d'affecter les droits fondamentaux d'une personne, plus les obligations imposées à son fournisseur sont strictes.",
      },
      { type: "heading", text: "Ce que couvre le « haut risque »" },
      {
        type: "paragraph",
        text: "Les systèmes à haut risque relèvent de deux catégories. L'annexe III liste des usages sensibles : biométrie, infrastructures critiques, éducation, emploi et recrutement, accès aux services essentiels (dont l'évaluation de la solvabilité), répression, migration et administration de la justice. L'annexe I vise les systèmes d'IA qui sont des composants de sécurité de produits déjà réglementés par l'Union, comme les dispositifs médicaux ou les machines.",
      },
      {
        type: "list",
        items: [
          "Évaluation de conformité avant mise sur le marché",
          "Documentation technique détaillée",
          "Supervision humaine effective",
          "Gestion continue des risques tout au long du cycle de vie",
        ],
      },
      {
        type: "callout",
        tone: "info",
        text: "Un système à haut risque n'est pas interdit : il est soumis à des conditions. L'interdiction ne vise que quelques usages jugés inacceptables, comme la notation sociale ou la manipulation subliminale.",
      },
      { type: "heading", text: "Une transparence renforcée" },
      {
        type: "paragraph",
        text: "Les fournisseurs des systèmes listés à l'annexe III doivent également les enregistrer dans une base de données européenne dédiée, afin de garantir un niveau minimal de transparence pour les autorités et le public.",
      },
      { type: "heading", text: "Un calendrier repoussé" },
      {
        type: "paragraph",
        text: "Le règlement (UE) 2026/1744 a reporté l'application de ces obligations : elles s'appliqueront le 2 décembre 2027 pour les systèmes de l'annexe III, et le 2 août 2028 pour les systèmes intégrés à des produits relevant de la législation d'harmonisation listée à l'annexe I.",
      },
    ],
    pointsCles: [
      "L'AI Act classe les systèmes d'IA par niveau de risque, pas par technologie.",
      "Les systèmes à haut risque couvrent des usages sensibles (annexe III : recrutement, crédit, justice…) et des composants de sécurité de produits réglementés (annexe I).",
      "Ils restent autorisés, mais sous conditions strictes de conformité et de supervision humaine.",
      "Les systèmes de l'annexe III doivent être enregistrés dans une base de données européenne avant leur mise sur le marché.",
    ],
    references: [
      {
        type: "Règlement",
        titre: "Règlement sur l'intelligence artificielle",
        citation: "Règlement (UE) 2024/1689, Annexe III",
        organisme: "Union européenne",
      },
      {
        type: "Site officiel",
        titre: "AI Act : cadre réglementaire",
        citation: "Ressources officielles",
        organisme: "Commission européenne",
        url: "https://digital-strategy.ec.europa.eu/fr/policies/regulatory-framework-ai",
      },
    ],
    domaine: "droit-numerique",
    categorie: "intelligence-artificielle",
    niveau: "Intermédiaire",
    tempsLecture: 6,
    dateMiseAJour: "2026-11-27",
  },
  {
    slug: "obligation-notification-incident",
    question: "Quand faut-il notifier un incident de cybersécurité ?",
    reponseCourte:
      "La directive NIS 2 impose une notification initiale sous 24 heures, puis un rapport complet sous un mois pour les entités concernées.",
    contexte: [
      "Un incident de cybersécurité non signalé à temps peut se propager bien au-delà de sa victime initiale, notamment lorsque l'entité touchée fournit des services essentiels à d'autres organisations.",
      "La directive NIS 2 impose un calendrier de notification strict, pensé pour permettre une réaction rapide des autorités compétentes.",
    ],
    explication: [
      { type: "heading", text: "Un périmètre élargi" },
      {
        type: "paragraph",
        text: "La directive (UE) 2022/2555, dite NIS 2, élargit le champ des entités soumises à des obligations de cybersécurité, en distinguant entités essentielles et entités importantes.",
      },
      { type: "heading", text: "Trois étapes, trois délais" },
      {
        type: "list",
        items: [
          "Alerte précoce sous 24 heures après connaissance de l'incident",
          "Notification détaillée sous 72 heures, avec une première évaluation de gravité",
          "Rapport final sous un mois, incluant causes et mesures correctives",
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Le délai court à partir du moment où l'entité a connaissance de l'incident, et non à partir de sa survenance, qui peut être découverte plus tard.",
      },
      {
        type: "callout",
        tone: "info",
        text: "Ces obligations ne s'imposent aux entreprises qu'une fois la directive transposée en droit national. En France, le projet de loi relatif à la résilience des infrastructures critiques et au renforcement de la cybersécurité a été adopté par l'Assemblée nationale le 17 novembre 2026, mais n'est pas encore promulgué : d'ici là, le régime issu de NIS 1 (loi du 26 février 2018) continue de s'appliquer.",
      },
      { type: "heading", text: "Pourquoi un calendrier aussi serré ?" },
      {
        type: "paragraph",
        text: "Ce séquençage permet aux autorités nationales de réagir vite sans attendre une analyse complète, tout en laissant le temps d'un diagnostic approfondi pour le rapport final.",
      },
    ],
    pointsCles: [
      "NIS 2 distingue entités essentielles et entités importantes, avec un périmètre élargi.",
      "La notification se fait en trois temps : 24 heures, 72 heures, puis un mois.",
      "Le délai part de la connaissance de l'incident, pas de sa survenance.",
      "L'objectif est une réaction rapide des autorités, sans attendre une analyse complète.",
    ],
    references: [
      {
        type: "Directive",
        titre: "Directive sur la cybersécurité",
        citation: "Directive (UE) 2022/2555, Article 23",
        organisme: "Union européenne",
      },
      {
        type: "Site officiel",
        titre: "NIS 2 : mise en œuvre",
        citation: "Ressources officielles",
        organisme: "ENISA",
        url: "https://www.enisa.europa.eu/",
      },
    ],
    domaine: "droit-numerique",
    categorie: "cybersecurite",
    niveau: "Intermédiaire",
    tempsLecture: 5,
    dateMiseAJour: "2026-11-27",
  },
  {
    slug: "dsa-obligations-plateformes",
    question:
      "Quelles obligations le DSA impose-t-il aux grandes plateformes ?",
    reponseCourte:
      "Le Digital Services Act impose transparence algorithmique, modération renforcée et audits indépendants aux très grandes plateformes en ligne.",
    contexte: [
      "Les grandes plateformes en ligne occupent une place si centrale dans l'accès à l'information que l'Union européenne a choisi de leur imposer des obligations spécifiques, proportionnées à leur influence.",
      "Le Digital Services Act gradue ces obligations selon la taille et le rôle de chaque intermédiaire, des plus petits hébergeurs aux très grandes plateformes.",
    ],
    explication: [
      { type: "heading", text: "Des obligations graduées" },
      {
        type: "paragraph",
        text: "Le Règlement (UE) 2022/2065, dit DSA, instaure des obligations proportionnées à la taille et au rôle de l'intermédiaire en ligne, des simples hébergeurs aux très grandes plateformes.",
      },
      {
        type: "heading",
        text: "Le régime le plus strict pour les très grandes plateformes",
      },
      {
        type: "paragraph",
        text: "Les plateformes et moteurs de recherche dépassant 45 millions d'utilisateurs actifs mensuels dans l'Union sont soumis aux obligations les plus exigeantes.",
      },
      {
        type: "list",
        items: [
          "Évaluation annuelle des risques systémiques",
          "Option de recommandation de contenu non fondée sur le profilage",
          "Audits indépendants réguliers",
          "Transparence renforcée sur la publicité ciblée",
        ],
      },
      {
        type: "callout",
        tone: "info",
        text: "Le DSA n'a pas pour objet de déterminer quels contenus sont licites. Il impose surtout aux plateformes de rendre leurs décisions de modération visibles et contestables.",
      },
      { type: "heading", text: "Un mécanisme de signalement accessible" },
      {
        type: "paragraph",
        text: "Le texte impose des mécanismes accessibles de signalement des contenus illicites, ainsi qu'un droit de recours pour les utilisateurs dont le contenu a été retiré.",
      },
    ],
    pointsCles: [
      "Le DSA gradue ses obligations selon la taille et le rôle de l'intermédiaire en ligne.",
      "Les très grandes plateformes (45M+ d'utilisateurs dans l'UE) ont le régime le plus strict.",
      "Elles doivent évaluer leurs risques systémiques et se soumettre à des audits indépendants.",
      "Les utilisateurs disposent d'un droit de recours contre le retrait de leur contenu.",
    ],
    references: [
      {
        type: "Règlement",
        titre: "Règlement sur les services numériques",
        citation: "Règlement (UE) 2022/2065, Articles 34-35",
        organisme: "Union européenne",
      },
      {
        type: "Site officiel",
        titre: "Digital Services Act : texte et ressources",
        citation: "Ressources officielles",
        organisme: "Commission européenne",
      },
    ],
    domaine: "droit-numerique",
    categorie: "plateformes-numeriques",
    niveau: "Avancé",
    tempsLecture: 6,
    dateMiseAJour: "2026-07-25",
  },
  {
    slug: "attribution-frequences-satellites",
    question:
      "Comment les fréquences satellites sont-elles attribuées au niveau international ?",
    reponseCourte:
      "L'Union internationale des télécommunications coordonne l'attribution des fréquences et des positions orbitales entre États pour prévenir les interférences.",
    contexte: [
      "Deux satellites de communication utilisant la même fréquence depuis des positions orbitales proches produiraient des interférences rendant leurs signaux inutilisables. Le droit international encadre ce risque depuis les débuts des télécommunications spatiales.",
      "L'attribution des fréquences relève ainsi d'une coordination technique internationale, distincte des autorisations nationales de lancement.",
    ],
    explication: [
      { type: "heading", text: "Un rôle central pour l'UIT" },
      {
        type: "paragraph",
        text: "Le Règlement des radiocommunications de l'Union internationale des télécommunications répartit le spectre en bandes allouées à différents services, dont les services spatiaux.",
      },
      { type: "heading", text: "Une procédure d'enregistrement précise" },
      {
        type: "paragraph",
        text: "Tout opérateur souhaitant exploiter un satellite doit faire enregistrer sa fréquence et sa position orbitale auprès du Bureau des radiocommunications de l'UIT, via son administration nationale.",
      },
      {
        type: "list",
        items: [
          "Dépôt de la demande par l'administration nationale, pas directement par l'opérateur",
          "Coordination avec les systèmes satellitaires voisins",
          "Priorité tempérée par un objectif d'accès équitable entre États",
        ],
      },
      {
        type: "callout",
        tone: "info",
        text: "Le principe du « premier arrivé, premier servi » ne s'applique pas de façon absolue : l'UIT veille aussi à ce que les pays n'ayant pas encore de programme spatial conservent un accès équitable au spectre et aux positions orbitales.",
      },
      { type: "heading", text: "Un double niveau d'autorisation" },
      {
        type: "paragraph",
        text: "Ce cadre technique international se double d'autorisations nationales de station spatiale et de station terrienne, qui relèvent du droit interne de chaque État concerné.",
      },
    ],
    pointsCles: [
      "L'UIT coordonne l'attribution des fréquences et positions orbitales entre États.",
      "L'enregistrement passe par l'administration nationale, pas directement par l'opérateur privé.",
      "La coordination vise à prévenir les interférences entre systèmes satellitaires voisins.",
      "La Constitution de l'UIT impose de tenir compte d'un accès équitable, y compris pour les États sans programme spatial établi.",
    ],
    references: [
      {
        type: "Traité",
        titre:
          "Constitution et Convention de l'Union internationale des télécommunications",
        citation: "Constitution, art. 44 ; Règlement des radiocommunications",
        organisme: "UIT",
      },
      {
        type: "Site officiel",
        titre: "Bureau des radiocommunications",
        citation: "Procédures d'enregistrement des fréquences",
        organisme: "UIT",
        url: "https://www.itu.int/fr/ITU-R/Pages/default.aspx",
      },
    ],
    domaine: "droit-spatial",
    categorie: "telecommunications",
    niveau: "Intermédiaire",
    tempsLecture: 5,
    dateMiseAJour: "2026-11-27",
  },
];
