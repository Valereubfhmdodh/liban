export const LOCALES = ["fr", "nl", "da", "de"] as const;
export const LOCALE_PREFERENCES = [...LOCALES, "auto"] as const;

export type Locale = (typeof LOCALES)[number];
export type LocalePreference = (typeof LOCALE_PREFERENCES)[number];

export function isLocalePreference(value: string | undefined): value is LocalePreference {
  return LOCALE_PREFERENCES.some((preference) => preference === value);
}

const translations: Record<Locale, Record<string, string>> = {
  fr: {},
  nl: {
    "Votre accompagnement personnalisé pour créer, suivre et obtenir votre permis de conduire.":
      "Persoonlijke begeleiding bij het aanvragen, volgen en behalen van uw rijbewijs.",
    "Obtenez votre permis de conduire sereinement, avec un suivi direct et humain.":
      "Haal uw rijbewijs met vertrouwen, met persoonlijke en directe begeleiding.",
    "De la constitution de votre dossier administratif jusqu'à la délivrance du titre, échangez en temps réel avec nos conseillers par texte, message vocal ou photo.":
      "Van het samenstellen van uw aanvraag tot de uitgifte van uw rijbewijs: neem via tekst, spraakbericht of foto direct contact op met onze adviseurs.",
    "Messagerie instantanée directe": "Directe berichtenservice",
    "3 formats": "3 formaten",
    "Bienvenue sur PermisPro": "Welkom bij PermisPro",
    "Votre espace personnel est prêt. Démarrez une demande de permis ou écrivez à un conseiller.":
      "Uw persoonlijke omgeving is klaar. Start een rijbewijsaanvraag of stuur een bericht aan een adviseur.",
    "Conductrice au volant durant une formation professionnelle":
      "Bestuurder tijdens een professionele rijles",
    "J'ai pu envoyer mes justificatifs directement en photo et poser mes questions en message vocal. Dossier validé sans aucune erreur !":
      "Ik kon mijn documenten direct als foto versturen en vragen stellen via spraakberichten. Mijn dossier werd foutloos goedgekeurd!",
    "Le suivi étape par étape m'a énormément rassuré. Dès qu'il manquait un document, j'ai reçu une notification immédiate.":
      "De stapsgewijze opvolging gaf me veel vertrouwen. Zodra er een document ontbrak, kreeg ik direct een melding.",
    "Interface très claire, réponse de l'administration en quelques minutes et suivi impeccable jusqu'à la clôture du dossier.":
      "Zeer duidelijke interface, binnen enkele minuten antwoord van de administratie en uitstekende opvolging tot de afronding.",
    "Candidate Permis B": "Kandidaat rijbewijs B",
    "Échange permis étranger": "Omwisseling buitenlands rijbewijs",
    "Renouvellement de titre": "Rijbewijsverlenging",
    "PermisPro SAS — Capital social : 25 000 € — SIRET : 912 458 320 00019 — Siège social : 48 Avenue de la République, 75011 Paris — Directeur de publication : Direction PermisPro.":
      "PermisPro SAS — Maatschappelijk kapitaal: € 25.000 — SIRET: 912 458 320 00019 — Vestigingsadres: 48 Avenue de la République, 75011 Parijs — Verantwoordelijke uitgever: Directie PermisPro.",
    "Lun - Sam : 08h30 à 19h00": "Ma - za: 08.30 tot 19.00 uur",
    "Accompagnement Permis": "Rijbewijsbegeleiding",
    Accueil: "Home",
    "À propos": "Over ons",
    "Nos services": "Onze diensten",
    Administration: "Beheer",
    "Mon espace": "Mijn omgeving",
    "Panneau Admin": "Beheerpaneel",
    "Mon tableau de bord": "Mijn dashboard",
    Déconnexion: "Uitloggen",
    Connexion: "Inloggen",
    Inscription: "Registreren",
    "Inscription gratuite": "Gratis registreren",
    "Ouvrir le menu": "Menu openen",
    "Fermer le menu": "Menu sluiten",
    "Navigation principale": "Hoofdnavigatie",
    Navigation: "Navigatie",
    Informations: "Informatie",
    "Conditions d'utilisation": "Gebruiksvoorwaarden",
    "Politique de confidentialité": "Privacybeleid",
    "Mentions légales": "Juridische informatie",
    "Créer un compte": "Account aanmaken",
    "Contact & Réseaux": "Contact en sociale media",
    "Tous droits réservés.": "Alle rechten voorbehouden.",
    "Plateforme d'accompagnement permis de conduire":
      "Platform voor begeleiding bij het rijbewijs",
    "Accompagnement personnalisé": "Persoonlijke begeleiding",
    "Une équipe à vos côtés à chaque étape": "Een team dat u bij elke stap begeleidt",
    "Messages vocaux & photos": "Spraakberichten en foto's",
    "Suivi transparent en 5 étapes": "Transparante opvolging in 5 stappen",
    "Espace personnel sécurisé": "Beveiligde persoonlijke omgeving",
    "Dialoguez en temps réel avec nos conseillers sans attente téléphonique interminable.":
      "Chat in realtime met onze adviseurs, zonder lange wachttijden aan de telefoon.",
    "Enregistrez un audio pour poser votre question ou envoyez vos justificatifs en photo en un clic.":
      "Neem een spraakbericht op met uw vraag of stuur met één klik foto's van uw documenten.",
    "Consultez à tout moment l'avancement exact de votre dossier et les observations de l'équipe.":
      "Bekijk op elk moment de voortgang van uw dossier en de opmerkingen van ons team.",
    "Vos données personnelles, documents et conversations sont protégés et strictement privés.":
      "Uw persoonsgegevens, documenten en gesprekken zijn beschermd en strikt vertrouwelijk.",
    "Demande reçue": "Aanvraag ontvangen",
    "Enregistrement instantané": "Direct geregistreerd",
    "En traitement": "In behandeling",
    "Vérification par un conseiller": "Controle door een adviseur",
    "Pièces & échanges": "Documenten en communicatie",
    "Envoi photo/vocal sécurisé": "Veilig foto's en spraakberichten versturen",
    "Démarche en cours": "Aanvraag in behandeling",
    "Transmission officielle": "Officiële indiening",
    "Dossier terminé": "Dossier afgerond",
    "Validation finale": "Laatste controle",
    "Création dossier Permis B": "Aanvraag rijbewijs B",
    "Montage complet de votre dossier NEPH, vérification des pièces justificatives et suivi jusqu'à la convocation.":
      "Uw NEPH-dossier volledig samenstellen, documenten controleren en opvolgen tot de oproep.",
    Populaire: "Populair",
    "Dossier validé sous 48h": "Dossier binnen 48 uur gecontroleerd",
    "Vérification photo & justificatifs": "Controle van foto's en documenten",
    "Suivi en temps réel": "Realtime opvolging",
    "Support messagerie directe": "Directe ondersteuning via berichten",
    "Permis A / Moto & Scooter": "Rijbewijs A / motor en scooter",
    "Accompagnement dédié aux catégories A1, A2 et passerelle A avec contrôle des attestations requises.":
      "Begeleiding voor categorieën A1, A2 en de overstap naar A, inclusief controle van vereiste certificaten.",
    "Deux-roues": "Tweewielers",
    "Prise en charge immédiate": "Direct in behandeling",
    "Contrôle attestation ASSR/ASR": "Controle van ASSR/ASR-certificaat",
    "Validation rapide des pièces": "Snelle controle van documenten",
    "Rappels et notifications": "Herinneringen en meldingen",
    "Renouvellement & Duplicata": "Verlenging en duplicaat",
    "Démarches simplifiées en cas de perte, vol, détérioration, fin de validité ou changement d'état civil.":
      "Eenvoudige procedures bij verlies, diefstal, beschadiging, verlopen geldigheid of wijziging van persoonsgegevens.",
    Rapide: "Snel",
    "Accompagnement express": "Versnelde begeleiding",
    "Liste personnalisée des pièces": "Persoonlijke documentenlijst",
    "Envoi sécurisé par photo": "Veilig foto's versturen",
    "Suivi de fabrication du titre": "Opvolging van de productie",
    "Échange de permis étranger": "Buitenlands rijbewijs omwisselen",
    "Assistance complète pour la traduction, la conformité des justificatifs et le suivi administratif de votre échange.":
      "Volledige hulp bij vertalingen, controle van documenten en administratieve opvolging van uw omwisseling.",
    "Sur mesure": "Op maat",
    "Suivi dédié pas à pas": "Persoonlijke stap-voor-stapopvolging",
    "Analyse de recevabilité": "Controle van de toelatingseisen",
    "Échanges vocaux avec un expert": "Spraakberichten met een expert",
    "Suivi des observations admin": "Opvolging van opmerkingen van de administratie",
    "Fondée par des spécialistes de la mobilité et des démarches administratives routières, PermisPro est née d'un constat simple : obtenir ou renouveler un permis de conduire ne devrait jamais être un parcours du combattant. Depuis notre lancement, nous accompagnons chaque candidat avec clarté, réactivité et transparence.":
      "PermisPro is opgericht door specialisten in mobiliteit en administratieve procedures. Een rijbewijs aanvragen of verlengen hoort niet ingewikkeld te zijn. Sinds onze start begeleiden we iedere kandidaat helder, snel en transparant.",
    "Simplifier chaque étape administrative de l'obtention du permis de conduire grâce à une plateforme numérique fluide, sécurisée et reliée en direct à des conseillers dédiés.":
      "Elke administratieve stap rond het rijbewijs eenvoudiger maken met een gebruiksvriendelijk, beveiligd platform en direct contact met vaste adviseurs.",
    "Devenir la référence de l'accompagnement digital pour les démarches de permis de conduire, en alliant la rapidité du temps réel (écrit, audio, photo) à la fiabilité d'un suivi de dossier rigoureux.":
      "De toonaangevende digitale begeleider worden voor rijbewijsaanvragen, met snelle communicatie via tekst, audio en foto's en betrouwbare dossieropvolging.",
    "Transparence totale sur l'avancement de chaque dossier": "Volledige transparantie over de voortgang van ieder dossier",
    "Réactivité grâce à la messagerie instantanée multiformat": "Snelle reacties via berichten in meerdere formaten",
    "Confidentialité et protection stricte des documents personnels": "Strikte privacy en bescherming van persoonlijke documenten",
    "Accompagnement humain adapté à chaque profil": "Persoonlijke begeleiding op maat",
    "Chaque dossier est vérifié avec soin afin d'éviter les rejets pour pièce manquante. Nos conseillers vous répondent directement depuis votre espace personnel et vous informent à chaque changement de statut.":
      "We controleren elk dossier zorgvuldig om afwijzing door ontbrekende documenten te voorkomen. Onze adviseurs beantwoorden uw vragen via uw persoonlijke omgeving en houden u op de hoogte van elke statuswijziging.",
    "Directrice des Opérations": "Operationeel directeur",
    "Responsable Accompagnement Candidats": "Hoofd kandidaatbegeleiding",
    "Experte Conformité & Dossiers Internationaux": "Expert internationale dossiers en naleving",
    "12 ans d'expérience dans la gestion administrative des titres de conduite et le suivi réglementaire.":
      "12 jaar ervaring met de administratie van rijbewijzen en toezicht op regelgeving.",
    "Supervise les conseillers et veille à la fluidité des échanges multiformats avec chaque utilisateur.":
      "Begeleidt adviseurs en zorgt voor soepel contact met iedere gebruiker via verschillende kanalen.",
    "Spécialisée dans l'échange de permis étrangers, les duplicatas et la conformité documentaire.":
      "Gespecialiseerd in het omwisselen van buitenlandse rijbewijzen, duplicaten en documentcontrole.",
    "Vérification initiale": "Eerste controle",
    "Écrit, vocal & photo": "Tekst, spraak en foto's",
    "Suivi en ligne": "Online voortgang",
    "Nos prestations": "Onze diensten",
    "Un accompagnement adapté à chaque catégorie de permis":
      "Begeleiding op maat voor elke rijbewijscategorie",
    "Voir tous les services": "Bekijk alle diensten",
    "Démarrer cette démarche": "Start deze aanvraag",
    "Pourquoi choisir": "Waarom kiezen voor",
    "Une plateforme pensée pour la rapidité et la sérénité":
      "Een platform voor snelheid en gemoedsrust",
    "Fini les démarches confuses : centralisez vos documents, échanges et alertes au même endroit.":
      "Geen verwarrende procedures meer: beheer uw documenten, gesprekken en meldingen op één plek.",
    "Suivi de dossier structuré en 5 étapes claires":
      "Dossier volgen in 5 duidelijke stappen",
    "Vous recevez une notification à chaque évolution de votre demande.":
      "U ontvangt een melding bij elke wijziging in uw aanvraag.",
    "Ouvrir mon dossier": "Mijn dossier openen",
    "Témoignages clients": "Klantbeoordelingen",
    "Ils ont obtenu leur dossier en toute confiance":
      "Zij hebben hun aanvraag met vertrouwen afgerond",
    "Prêt à lancer votre démarche de permis ?":
      "Klaar om uw rijbewijsaanvraag te starten?",
    "Créez votre compte en moins d'une minute et échangez immédiatement avec notre administration.":
      "Maak in minder dan een minuut een account aan en neem direct contact op met ons team.",
    "Créer mon compte": "Account aanmaken",
    "Créer mon espace": "Mijn account aanmaken",
    "Découvrir nos services": "Ontdek onze diensten",
    "Des solutions complètes pour chaque démarche de permis de conduire":
      "Complete oplossingen voor elke rijbewijsaanvraag",
    "Chaque service inclut un dossier personnel dédié, le contrôle de vos pièces justificatives et une ligne directe avec l'administration.":
      "Elke dienst omvat een persoonlijk dossier, controle van uw documenten en direct contact met ons team.",
    "Messagerie texte, vocale & photo incluse":
      "Berichten via tekst, spraak en foto's inbegrepen",
    Commencer: "Beginnen",
    "Besoin d'un avis avant de déposer votre dossier ?":
      "Wilt u advies voordat u uw dossier indient?",
    "Ouvrez votre compte pour suivre votre dossier et échanger directement avec notre équipe.":
      "Maak een account aan om uw dossier te volgen en rechtstreeks met ons team te communiceren.",
    "À propos de": "Over",
    "Une équipe engagée pour simplifier l'accès au permis de conduire":
      "Een toegewijd team dat het behalen van uw rijbewijs eenvoudiger maakt",
    "Notre mission": "Onze missie",
    "Notre vision": "Onze visie",
    "Nos objectifs & valeurs": "Onze doelen en waarden",
    "Notre engagement envers nos clients": "Onze inzet voor onze klanten",
    "L'équipe d'accompagnement": "Ons begeleidingsteam",
    "Cadre légal & confidentialité": "Juridisch kader en privacy",
    "Conditions d'utilisation & Politique de confidentialité":
      "Gebruiksvoorwaarden en privacybeleid",
    "Dernière mise à jour :": "Laatst bijgewerkt:",
    "1. Conditions générales d'utilisation (CGU)":
      "1. Algemene gebruiksvoorwaarden",
    "2. Responsabilités des utilisateurs": "2. Verantwoordelijkheden van gebruikers",
    "3. Règles d'utilisation de la messagerie (écrit, audio, photo)":
      "3. Regels voor het gebruik van berichten (tekst, audio, foto's)",
    "4. Politique de confidentialité & Données personnelles":
      "4. Privacybeleid en persoonsgegevens",
    "5. Mentions légales": "5. Juridische informatie",
    "L'accès à la plateforme {companyName} et la création d'un espace personnel impliquent l'acceptation pleine et entière des présentes conditions générales. La plateforme a pour objet l'accompagnement administratif des candidats dans la constitution, le suivi et la gestion de leurs demandes de permis de conduire.":
      "Toegang tot het platform {companyName} en het aanmaken van een persoonlijk account betekenen dat u deze algemene voorwaarden volledig accepteert. Het platform ondersteunt kandidaten bij het samenstellen, volgen en beheren van hun rijbewijsaanvragen.",
    "Fournir des informations exactes, à jour et véridiques lors de l'inscription et du dépôt de dossier.":
      "Geef bij registratie en het indienen van uw dossier juiste, actuele en volledige informatie op.",
    "Conserver la confidentialité de ses identifiants de connexion et signaler immédiatement toute utilisation non autorisée.":
      "Houd uw inloggegevens vertrouwelijk en meld ongeoorloofd gebruik onmiddellijk.",
    "Transmettre uniquement des documents officiels, lisibles et authentiques. Tout document falsifié entraîne la suspension immédiate du compte.":
      "Dien uitsluitend officiële, leesbare en authentieke documenten in. Vervalste documenten leiden tot onmiddellijke opschorting van het account.",
    "La messagerie intégrée est strictement dédiée aux échanges professionnels entre le titulaire du compte et l'administration.":
      "De ingebouwde berichtenfunctie is uitsluitend bedoeld voor professioneel contact tussen de accounthouder en de administratie.",
    "Les photos envoyées (maximum 5 Mo, formats JPG/PNG/WebP/GIF) et les messages vocaux (maximum 10 Mo) doivent rester pertinents vis-à-vis de la démarche de permis.":
      "Verstuur alleen foto's (maximaal 5 MB, JPG/PNG/WebP/GIF) en spraakberichten (maximaal 10 MB) die relevant zijn voor uw rijbewijsaanvraag.",
    "Tout propos injurieux, contenu illicite ou fichier malveillant est interdit et expose l'utilisateur à la suspension ou suppression de son compte.":
      "Beledigende uitingen, illegale inhoud en schadelijke bestanden zijn verboden en kunnen leiden tot opschorting of verwijdering van uw account.",
    "Les données collectées (nom, prénom, e-mail, téléphone, messages, fichiers audio, photos de pièces justificatives et dossiers de permis) sont traitées exclusivement pour le suivi administratif de votre demande et la communication avec nos conseillers.":
      "Verzamelde gegevens (naam, e-mailadres, telefoonnummer, berichten, audiobestanden, foto's van documenten en rijbewijsaanvragen) worden uitsluitend verwerkt voor de administratieve opvolging van uw aanvraag en het contact met onze adviseurs.",
    "Les mots de passe sont protégés par hachage cryptographique sécurisé (scrypt) et les fichiers déposés dans la messagerie sont stockés dans un espace privé accessible uniquement au titulaire de la conversation et aux administrateurs habilités. Conformément à la réglementation en vigueur, vous disposez d'un droit d'accès, de rectification et de suppression en contactant":
      "Wachtwoorden worden beschermd met een veilige cryptografische hash (scrypt). Bestanden in de berichtenfunctie worden opgeslagen in een privégedeelte dat alleen toegankelijk is voor deelnemers aan het gesprek en bevoegde beheerders. Volgens de geldende regelgeving kunt u verzoeken om inzage, correctie of verwijdering door contact op te nemen met",
    Contact: "Contact",
    "Adresse e-mail": "E-mailadres",
    "Mot de passe": "Wachtwoord",
    "Mot de passe oublié ?": "Wachtwoord vergeten?",
    "Connexion...": "Inloggen...",
    "Se connecter": "Inloggen",
    "Pas encore de compte ?": "Nog geen account?",
    "Connexion à votre espace": "Inloggen op uw account",
    "Accédez à vos dossiers de permis et à votre messagerie sécurisée.":
      "Bekijk uw rijbewijsdossiers en beveiligde berichten.",
    "Créer votre espace personnel": "Maak uw persoonlijke account aan",
    "Déposez votre dossier de permis et échangez en direct avec nos conseillers.":
      "Dien uw rijbewijsdossier in en chat rechtstreeks met onze adviseurs.",
    "Nom et prénom": "Voor- en achternaam",
    "Numéro de téléphone": "Telefoonnummer",
    "Mot de passe (8 caractères min.)": "Wachtwoord (minimaal 8 tekens)",
    "Confirmer le mot de passe": "Wachtwoord bevestigen",
    "J'accepte les": "Ik ga akkoord met de",
    "conditions d'utilisation": "gebruiksvoorwaarden",
    "et la": "en het",
    "politique de confidentialité": "privacybeleid",
    "Création du compte...": "Account wordt aangemaakt...",
    "Déjà inscrit ?": "Heeft u al een account?",
    "Votre compte est créé. Consultez votre boîte e-mail et confirmez votre adresse avant de vous connecter.":
      "Uw account is aangemaakt. Controleer uw e-mail en bevestig uw adres voordat u inlogt.",
    "Mot de passe oublié": "Wachtwoord vergeten",
    "Saisissez votre adresse e-mail pour recevoir un lien de réinitialisation.":
      "Vul uw e-mailadres in om een herstellink te ontvangen.",
    "Envoyer le lien de réinitialisation": "Herstellink versturen",
    "Envoi...": "Verzenden...",
    "Retour à la connexion": "Terug naar inloggen",
    "Nouveau mot de passe": "Nieuw wachtwoord",
    "Mot de passe modifié": "Wachtwoord gewijzigd",
    "Vous pouvez maintenant vous connecter avec votre nouveau mot de passe.":
      "U kunt nu inloggen met uw nieuwe wachtwoord.",
    "Aller à la connexion": "Naar inloggen",
    "Nouveau mot de passe (8 caractères min.)":
      "Nieuw wachtwoord (minimaal 8 tekens)",
    "Confirmer le nouveau mot de passe": "Nieuw wachtwoord bevestigen",
    "Enregistrement...": "Opslaan...",
    "Réinitialiser le mot de passe": "Wachtwoord opnieuw instellen",
    "Automatique (navigateur)": "Automatisch (browser)",
    Français: "Frans",
    Néerlandais: "Nederlands",
    Danois: "Deens",
    Allemand: "Duits",
    Langue: "Taal",
    "Espace Candidat": "Kandidatenomgeving",
    "Tableau de bord Administrateur": "Beheerdersdashboard",
    "Mon Espace Personnel": "Mijn persoonlijke omgeving",
    "Connecté en tant que": "Ingelogd als",
    Messagerie: "Berichten",
    "Voir le site": "Website bekijken",
    "Vue générale": "Overzicht",
    Utilisateurs: "Gebruikers",
    "Demandes de permis": "Rijbewijsaanvragen",
    "Gestion du site": "Websitebeheer",
    "Mon profil": "Mijn profiel",
    "Ma messagerie": "Mijn berichten",
    Notifications: "Meldingen",
    "Mes demandes": "Mijn aanvragen",
    Paramètres: "Instellingen",
    "Mes demandes de permis": "Mijn rijbewijsaanvragen",
    "Suivez l'évolution détaillée de vos dossiers et consultez les retours de l'administration.":
      "Volg de voortgang van uw dossiers en bekijk de reacties van de administratie.",
    "Nouvelle demande": "Nieuwe aanvraag",
    "Aucune demande de permis enregistrée.": "Geen rijbewijsaanvraag geregistreerd.",
    "Déposer un dossier": "Een dossier indienen",
    "Créé le": "Aangemaakt op",
    "Votre précision initiale": "Uw eerste toelichting",
    "Observations de l'administration": "Opmerkingen van de administratie",
    "Aucune observation complémentaire pour le moment.":
      "Er zijn momenteel geen aanvullende opmerkingen.",
    "Des pièces complémentaires sont attendues. Envoyez-les directement en photo via la messagerie.":
      "Er zijn aanvullende documenten nodig. Stuur deze als foto via de berichten.",
    "Envoyer mes documents": "Mijn documenten versturen",
    "Nouvelle demande de permis": "Nieuwe rijbewijsaanvraag",
    "Catégorie / Démarche souhaitée": "Gewenste categorie / aanvraag",
    "Précisions sur votre dossier": "Toelichting bij uw dossier",
    "Ex : Première demande, code de la route obtenu, pièces prêtes à envoyer...":
      "Bijv.: eerste aanvraag, theorie-examen behaald, documenten klaar om te versturen...",
    Annuler: "Annuleren",
    "Déposer ma demande": "Mijn aanvraag indienen",
    "Mes notifications": "Mijn meldingen",
    "Restez informé en temps réel de chaque message et changement de statut de dossier.":
      "Blijf direct op de hoogte van berichten en wijzigingen in de status van uw dossier.",
    "Tout marquer comme lu": "Alles als gelezen markeren",
    "Vous n'avez aucune notification pour le moment.":
      "U heeft momenteel geen meldingen.",
    Nouveau: "Nieuw",
    Ouvrir: "Openen",
    "Consultez et mettez à jour votre photo de profil et vos coordonnées personnelles.":
      "Bekijk en wijzig uw profielfoto en persoonlijke gegevens.",
    "Photo de profil": "Profielfoto",
    "Visible par l'administration pour vous identifier dans la messagerie et vos dossiers.":
      "Zichtbaar voor de administratie om u te herkennen in berichten en dossiers.",
    "Envoi en cours...": "Wordt verzonden...",
    "Modifier ma photo": "Mijn foto wijzigen",
    "L'adresse e-mail identifie votre compte. Contactez l'administration pour la modifier.":
      "Uw e-mailadres identificeert uw account. Neem contact op met de administratie om het te wijzigen.",
    "Enregistrer les modifications": "Wijzigingen opslaan",
    "Gérez vos préférences de notification et la sécurité de votre compte.":
      "Beheer uw meldingsvoorkeuren en accountbeveiliging.",
    "Alertes & Notifications": "Meldingen",
    "Préférences enregistrées.": "Voorkeuren opgeslagen.",
    "Alertes par e-mail": "E-mailmeldingen",
    "Recevoir un récapitulatif lors des mises à jour importantes de dossier.":
      "Ontvang een overzicht bij belangrijke updates van uw dossier.",
    "Alertes visuelles temps réel": "Directe visuele meldingen",
    "Notification instantanée à l'arrivée d'un message de l'administration.":
      "Ontvang direct een melding wanneer de administratie u een bericht stuurt.",
    Sauvegarder: "Opslaan",
    "Modifier mon mot de passe": "Mijn wachtwoord wijzigen",
    "Mot de passe actuel": "Huidig wachtwoord",
    Confirmer: "Bevestigen",
    "Mise à jour...": "Wordt bijgewerkt...",
    "Changer le mot de passe": "Wachtwoord wijzigen",
    "Impossible de déposer la demande.": "De aanvraag kon niet worden ingediend.",
    "La photo ne doit pas dépasser 5 Mo.": "De foto mag niet groter zijn dan 5 MB.",
    "Impossible de mettre à jour la photo.": "De foto kon niet worden bijgewerkt.",
    "Photo de profil mise à jour avec succès.": "Profielfoto bijgewerkt.",
    "Erreur réseau lors de l'envoi de la photo.": "Netwerkfout bij het versturen van de foto.",
    "Impossible de mettre à jour le profil.": "Het profiel kon niet worden bijgewerkt.",
    "Vos informations ont été mises à jour avec succès.":
      "Uw gegevens zijn bijgewerkt.",
    "Erreur réseau lors de l'envoi.": "Netwerkfout tijdens het versturen.",
    "Ajoutez votre photo de profil": "Voeg uw profielfoto toe",
    "Cette étape obligatoire permet à l'administration de vous reconnaître facilement dans la messagerie et vos dossiers.":
      "Deze verplichte stap helpt de administratie u te herkennen in berichten en dossiers.",
    "Aperçu photo de profil": "Voorbeeld profielfoto",
    "Choisir une photo": "Een foto kiezen",
    "Changer de photo": "Foto wijzigen",
    "Importer depuis l'appareil": "Vanaf apparaat importeren",
    "Formats acceptés : JPG, PNG, WebP (5 Mo maximum)":
      "Toegestane formaten: JPG, PNG, WebP (maximaal 5 MB)",
    "Valider et accéder à mon espace": "Bevestigen en naar mijn account",
    "Se déconnecter": "Uitloggen",
    "Veuillez choisir une photo de profil pour continuer.":
      "Kies een profielfoto om door te gaan.",
    "Échec de l'envoi de la photo.": "Foto verzenden mislukt.",
    "Vérification de votre compte...": "Uw account wordt gecontroleerd...",
    "L'enregistrement micro direct n'est pas disponible sur ce navigateur. Vous pouvez importer un fichier audio à la place.":
      "Directe microfoonopname wordt niet ondersteund door deze browser. U kunt in plaats daarvan een audiobestand importeren.",
    "Accès au microphone refusé ou indisponible. Vous pouvez importer un fichier audio.":
      "Geen toegang tot de microfoon. U kunt een audiobestand importeren.",
    "Échec de l'envoi du message vocal.": "Spraakbericht verzenden mislukt.",
    "Échec de l'envoi du message.": "Bericht verzenden mislukt.",
    "Joindre une photo (5 Mo max)": "Een foto toevoegen (max. 5 MB)",
    "Importer un fichier audio": "Een audiobestand importeren",
    "Réponses de l'administration": "Reacties van de administratie",
    "Actif & Vérifié": "Actief en geverifieerd",
    "Suivi de votre dernier dossier": "Voortgang van uw laatste dossier",
    "Tous mes dossiers": "Al mijn dossiers",
    Étape: "Stap",
    "Observation de l'administration :": "Opmerking van de administratie:",
    "Vous n'avez pas encore déposé de demande de permis.":
      "U heeft nog geen rijbewijsaanvraag ingediend.",
    "Créer ma première demande": "Mijn eerste aanvraag starten",
    "Dernières notifications": "Laatste meldingen",
    "Tout voir": "Alles bekijken",
    "Aucune notification récente.": "Geen recente meldingen.",
    Bonjour: "Hallo",
    "Suivez l'avancement de vos dossiers de permis et échangez directement avec votre conseiller.":
      "Volg uw rijbewijsaanvragen en neem rechtstreeks contact op met uw adviseur.",
    "Ouvrir ma messagerie": "Mijn berichten openen",
    "Demandes enregistrées": "Geregistreerde aanvragen",
    "Alertes en attente": "Openstaande meldingen",
    "Statut du compte": "Accountstatus",
    "Conversations clients": "Klantgesprekken",
    "Rechercher un utilisateur...": "Een gebruiker zoeken...",
    "Chargement des discussions...": "Gesprekken laden...",
    "Aucune conversation trouvée.": "Geen gesprekken gevonden.",
    "Démarrer la conversation": "Gesprek starten",
    "Chargement de votre conversation...": "Uw gesprek laden...",
    "Retour à la liste des utilisateurs": "Terug naar de gebruikerslijst",
    Retour: "Terug",
    "Administration PermisPro": "PermisPro-administratie",
    "Votre conversation directe et sécurisée avec nos conseillers":
      "Uw directe en beveiligde gesprek met onze adviseurs",
    "Temps réel": "Realtime",
    "Chargement des messages...": "Berichten laden...",
    "Aucun message pour le moment. Envoyez un texte, un vocal ou une photo ci-dessous.":
      "Er zijn nog geen berichten. Stuur hieronder een tekstbericht, spraakbericht of foto.",
    Candidat: "Kandidaat",
    "Image partagée": "Gedeelde afbeelding",
    "Message vocal": "Spraakbericht",
    Lu: "Gelezen",
    Envoyé: "Verzonden",
    Aperçu: "Voorbeeld",
    "Photo prête à être envoyée": "Foto klaar om te verzenden",
    "Enregistrement vocal en cours": "Spraakopname bezig",
    Arrêter: "Stoppen",
    "Arrêter l'enregistrement": "Opname stoppen",
    "Enregistrer un message vocal": "Spraakbericht opnemen",
    "Ajouter une légende à la photo (optionnel)...":
      "Bijschrift toevoegen aan foto (optioneel)...",
    "Ajouter une note au message vocal (optionnel)...":
      "Notitie toevoegen aan spraakbericht (optioneel)...",
    "Écrivez votre message à l'administration...":
      "Schrijf uw bericht aan de administratie...",
    Envoyer: "Verzenden",
    "Sélectionnez une conversation pour consulter les échanges.":
      "Selecteer een gesprek om de berichten te bekijken.",
    "Identifiants incorrects.": "Onjuiste inloggegevens.",
    "Identifiants invalides.": "Ongeldige inloggegevens.",
    "E-mail ou mot de passe incorrect.": "E-mailadres of wachtwoord is onjuist.",
    "Erreur réseau. Veuillez réessayer.": "Netwerkfout. Probeer het opnieuw.",
    "Erreur lors de l'inscription.": "Er is een fout opgetreden bij het registreren.",
    "Une erreur est survenue.": "Er is een fout opgetreden.",
    "Erreur réseau.": "Netwerkfout.",
    "Impossible de réinitialiser le mot de passe.": "Het wachtwoord kan niet opnieuw worden ingesteld.",
    "Si un compte correspond à cette adresse e-mail, un lien de réinitialisation va être envoyé.":
      "Als er een account bij dit e-mailadres hoort, ontvangt u een link om het wachtwoord opnieuw in te stellen.",
  },
  da: {
    "Votre accompagnement personnalisé pour créer, suivre et obtenir votre permis de conduire.":
      "Personlig hjælp til at ansøge om, følge og få dit kørekort.",
    "Obtenez votre permis de conduire sereinement, avec un suivi direct et humain.":
      "Få dit kørekort med ro i sindet og personlig, direkte opfølgning.",
    "De la constitution de votre dossier administratif jusqu'à la délivrance du titre, échangez en temps réel avec nos conseillers par texte, message vocal ou photo.":
      "Fra oprettelsen af din sag til udstedelsen af kørekortet kan du skrive, sende talebeskeder eller fotos direkte til vores rådgivere.",
    "Messagerie instantanée directe": "Direkte beskeder",
    "Messages vocaux & photos": "Talebeskeder og fotos",
    "J'ai pu envoyer mes justificatifs directement en photo et poser mes questions en message vocal. Dossier validé sans aucune erreur !":
      "Jeg kunne sende mine dokumenter som fotos og stille spørgsmål med talebeskeder. Min sag blev godkendt uden fejl!",
    "Le suivi étape par étape m'a énormément rassuré. Dès qu'il manquait un document, j'ai reçu une notification immédiate.":
      "Trin-for-trin-opfølgningen gjorde mig meget tryg. Jeg fik straks besked, hvis der manglede et dokument.",
    "Interface très claire, réponse de l'administration en quelques minutes et suivi impeccable jusqu'à la clôture du dossier.":
      "Meget overskuelig brugerflade, svar fra administrationen efter få minutter og god opfølgning helt til sagen var afsluttet.",
    "Candidate Permis B": "Kørekort B-ansøger",
    "Échange permis étranger": "Ombytning af udenlandsk kørekort",
    "Renouvellement de titre": "Fornyelse af kørekort",
    "PermisPro SAS — Capital social : 25 000 € — SIRET : 912 458 320 00019 — Siège social : 48 Avenue de la République, 75011 Paris — Directeur de publication : Direction PermisPro.":
      "PermisPro SAS — Selskabskapital: € 25.000 — SIRET: 912 458 320 00019 — Adresse: 48 Avenue de la République, 75011 Paris — Ansvarshavende udgiver: PermisPros ledelse.",
    "Lun - Sam : 08h30 à 19h00": "Man - lør: 08.30-19.00",
    "Accompagnement Permis": "Kørekortshjælp",
    Accueil: "Forside",
    "À propos": "Om os",
    "Nos services": "Vores ydelser",
    Administration: "Administration",
    "Mon espace": "Mit område",
    "Panneau Admin": "Adminpanel",
    "Mon tableau de bord": "Mit kontrolpanel",
    Déconnexion: "Log ud",
    Connexion: "Log ind",
    Inscription: "Opret konto",
    "Inscription gratuite": "Opret gratis konto",
    "Ouvrir le menu": "Åbn menuen",
    "Fermer le menu": "Luk menuen",
    "Navigation principale": "Hovednavigation",
    Navigation: "Navigation",
    Informations: "Information",
    "Conditions d'utilisation": "Vilkår for brug",
    "Politique de confidentialité": "Privatlivspolitik",
    "Mentions légales": "Juridiske oplysninger",
    "Créer un compte": "Opret en konto",
    "Contact & Réseaux": "Kontakt og sociale medier",
    "Tous droits réservés.": "Alle rettigheder forbeholdes.",
    "Plateforme d'accompagnement permis de conduire":
      "Platform til hjælp med kørekort",
    "Accompagnement personnalisé": "Personlig rådgivning",
    "3 formats": "3 formater",
    "Bienvenue sur PermisPro": "Velkommen til PermisPro",
    "Votre espace personnel est prêt. Démarrez une demande de permis ou écrivez à un conseiller.":
      "Dit personlige område er klar. Start en kørekortansøgning, eller skriv til en rådgiver.",
    "Conductrice au volant durant une formation professionnelle":
      "Fører under professionel køreundervisning",
    "Une équipe à vos côtés à chaque étape": "Et team ved din side hele vejen",
    "Suivi transparent en 5 étapes": "Gennemsigtig opfølgning i 5 trin",
    "Espace personnel sécurisé": "Sikkert personligt område",
    "Dialoguez en temps réel avec nos conseillers sans attente téléphonique interminable.":
      "Chat med vores rådgivere i realtid uden lange telefonkøer.",
    "Enregistrez un audio pour poser votre question ou envoyez vos justificatifs en photo en un clic.":
      "Optag en talebesked med dit spørgsmål, eller send fotos af dine dokumenter med ét klik.",
    "Consultez à tout moment l'avancement exact de votre dossier et les observations de l'équipe.":
      "Se altid status på din sag og teamets kommentarer.",
    "Vos données personnelles, documents et conversations sont protégés et strictement privés.":
      "Dine personoplysninger, dokumenter og samtaler er beskyttet og fortrolige.",
    "Demande reçue": "Ansøgning modtaget",
    "Enregistrement instantané": "Registreret med det samme",
    "En traitement": "Under behandling",
    "Vérification par un conseiller": "Kontrolleres af en rådgiver",
    "Pièces & échanges": "Dokumenter og dialog",
    "Envoi photo/vocal sécurisé": "Sikker afsendelse af fotos og talebeskeder",
    "Démarche en cours": "Ansøgning i gang",
    "Transmission officielle": "Officiel indsendelse",
    "Dossier terminé": "Sag afsluttet",
    "Validation finale": "Endelig godkendelse",
    "Création dossier Permis B": "Ansøgning om kørekort B",
    "Montage complet de votre dossier NEPH, vérification des pièces justificatives et suivi jusqu'à la convocation.":
      "Vi samler din NEPH-sag, kontrollerer dokumenterne og følger op frem til indkaldelsen.",
    Populaire: "Populær",
    "Dossier validé sous 48h": "Sag kontrolleret inden for 48 timer",
    "Vérification photo & justificatifs": "Kontrol af fotos og dokumenter",
    "Suivi en temps réel": "Opfølgning i realtid",
    "Support messagerie directe": "Direkte hjælp via beskeder",
    "Permis A / Moto & Scooter": "Kørekort A / motorcykel og scooter",
    "Accompagnement dédié aux catégories A1, A2 et passerelle A avec contrôle des attestations requises.":
      "Hjælp til kategorierne A1, A2 og overgang til A, inklusive kontrol af nødvendige attester.",
    "Deux-roues": "Tohjulere",
    "Prise en charge immédiate": "Behandles med det samme",
    "Contrôle attestation ASSR/ASR": "Kontrol af ASSR/ASR-attest",
    "Validation rapide des pièces": "Hurtig kontrol af dokumenter",
    "Rappels et notifications": "Påmindelser og notifikationer",
    "Renouvellement & Duplicata": "Fornyelse og duplikat",
    "Démarches simplifiées en cas de perte, vol, détérioration, fin de validité ou changement d'état civil.":
      "Enkle procedurer ved bortkomst, tyveri, skade, udløb eller ændring af personoplysninger.",
    Rapide: "Hurtig",
    "Accompagnement express": "Hurtig hjælp",
    "Liste personnalisée des pièces": "Personlig dokumentliste",
    "Envoi sécurisé par photo": "Sikker afsendelse af fotos",
    "Suivi de fabrication du titre": "Opfølgning på produktionen",
    "Échange de permis étranger": "Ombytning af udenlandsk kørekort",
    "Assistance complète pour la traduction, la conformité des justificatifs et le suivi administratif de votre échange.":
      "Fuld hjælp med oversættelse, dokumentkontrol og administrativ opfølgning på ombytningen.",
    "Sur mesure": "Skræddersyet",
    "Suivi dédié pas à pas": "Personlig opfølgning trin for trin",
    "Analyse de recevabilité": "Kontrol af adgangskrav",
    "Échanges vocaux avec un expert": "Talebeskeder med en ekspert",
    "Suivi des observations admin": "Opfølgning på myndighedernes bemærkninger",
    "Fondée par des spécialistes de la mobilité et des démarches administratives routières, PermisPro est née d'un constat simple : obtenir ou renouveler un permis de conduire ne devrait jamais être un parcours du combattant. Depuis notre lancement, nous accompagnons chaque candidat avec clarté, réactivité et transparence.":
      "PermisPro blev grundlagt af specialister i mobilitet og administrative kørekortprocesser. Det skal ikke være besværligt at få eller forny et kørekort. Vi hjælper hver ansøger med klare svar, hurtig respons og gennemsigtighed.",
    "Simplifier chaque étape administrative de l'obtention du permis de conduire grâce à une plateforme numérique fluide, sécurisée et reliée en direct à des conseillers dédiés.":
      "Gøre alle administrative trin omkring kørekortet enklere med en brugervenlig og sikker platform med direkte adgang til rådgivere.",
    "Devenir la référence de l'accompagnement digital pour les démarches de permis de conduire, en alliant la rapidité du temps réel (écrit, audio, photo) à la fiabilité d'un suivi de dossier rigoureux.":
      "Blive den foretrukne digitale hjælp til kørekortprocesser med hurtig kommunikation via tekst, lyd og fotos samt pålidelig sagsopfølgning.",
    "Transparence totale sur l'avancement de chaque dossier": "Fuld gennemsigtighed om alle sagers status",
    "Réactivité grâce à la messagerie instantanée multiformat": "Hurtige svar via beskeder i flere formater",
    "Confidentialité et protection stricte des documents personnels": "Fortrolighed og sikker beskyttelse af personlige dokumenter",
    "Accompagnement humain adapté à chaque profil": "Personlig hjælp tilpasset den enkelte",
    "Chaque dossier est vérifié avec soin afin d'éviter les rejets pour pièce manquante. Nos conseillers vous répondent directement depuis votre espace personnel et vous informent à chaque changement de statut.":
      "Vi kontrollerer alle sager omhyggeligt for at undgå afslag på grund af manglende dokumenter. Vores rådgivere svarer dig direkte i dit personlige område og informerer dig ved hver statusændring.",
    "Directrice des Opérations": "Driftsdirektør",
    "Responsable Accompagnement Candidats": "Leder af ansøgervejledning",
    "Experte Conformité & Dossiers Internationaux": "Ekspert i internationale sager og dokumentkontrol",
    "12 ans d'expérience dans la gestion administrative des titres de conduite et le suivi réglementaire.":
      "12 års erfaring med administration af kørekort og myndighedskrav.",
    "Supervise les conseillers et veille à la fluidité des échanges multiformats avec chaque utilisateur.":
      "Leder rådgiverne og sikrer en smidig dialog med hver bruger på tværs af formater.",
    "Spécialisée dans l'échange de permis étrangers, les duplicatas et la conformité documentaire.":
      "Specialiseret i ombytning af udenlandske kørekort, duplikater og dokumentkontrol.",
    "Vérification initiale": "Indledende kontrol",
    "Écrit, vocal & photo": "Tekst, tale og fotos",
    "Suivi en ligne": "Online status",
    "Nos prestations": "Vores ydelser",
    "Un accompagnement adapté à chaque catégorie de permis":
      "Hjælp tilpasset hver kørekortkategori",
    "Voir tous les services": "Se alle ydelser",
    "Démarrer cette démarche": "Start denne proces",
    "Pourquoi choisir": "Hvorfor vælge",
    "Une plateforme pensée pour la rapidité et la sérénité":
      "En platform skabt til hurtighed og tryghed",
    "Fini les démarches confuses : centralisez vos documents, échanges et alertes au même endroit.":
      "Slip for forvirrende processer: saml dokumenter, beskeder og notifikationer ét sted.",
    "Suivi de dossier structuré en 5 étapes claires":
      "Følg din sag i 5 overskuelige trin",
    "Vous recevez une notification à chaque évolution de votre demande.":
      "Du får en besked, hver gang der sker noget med din ansøgning.",
    "Ouvrir mon dossier": "Åbn min sag",
    "Témoignages clients": "Kundeudtalelser",
    "Ils ont obtenu leur dossier en toute confiance":
      "De fik deres sag behandlet med ro i sindet",
    "Prêt à lancer votre démarche de permis ?":
      "Klar til at starte din kørekortansøgning?",
    "Créez votre compte en moins d'une minute et échangez immédiatement avec notre administration.":
      "Opret en konto på under et minut, og kontakt vores team med det samme.",
    "Créer mon compte": "Opret min konto",
    "Créer mon espace": "Opret mit område",
    "Découvrir nos services": "Se vores ydelser",
    "Des solutions complètes pour chaque démarche de permis de conduire":
      "Komplette løsninger til alle kørekortprocesser",
    "Chaque service inclut un dossier personnel dédié, le contrôle de vos pièces justificatives et une ligne directe avec l'administration.":
      "Alle ydelser omfatter en personlig sag, kontrol af dine dokumenter og direkte kontakt til vores team.",
    "Messagerie texte, vocale & photo incluse":
      "Beskeder med tekst, tale og fotos er inkluderet",
    Commencer: "Kom i gang",
    "Besoin d'un avis avant de déposer votre dossier ?":
      "Har du brug for rådgivning, før du indsender din sag?",
    "Ouvrez votre compte pour suivre votre dossier et échanger directement avec notre équipe.":
      "Opret en konto for at følge din sag og tale direkte med vores team.",
    "À propos de": "Om",
    "Une équipe engagée pour simplifier l'accès au permis de conduire":
      "Et engageret team, der gør det nemmere at få kørekort",
    "Notre mission": "Vores mission",
    "Notre vision": "Vores vision",
    "Nos objectifs & valeurs": "Vores mål og værdier",
    "Notre engagement envers nos clients": "Vores engagement over for kunderne",
    "L'équipe d'accompagnement": "Vores rådgivningsteam",
    "Cadre légal & confidentialité": "Juridiske rammer og privatliv",
    "Conditions d'utilisation & Politique de confidentialité":
      "Vilkår for brug og privatlivspolitik",
    "Dernière mise à jour :": "Senest opdateret:",
    "1. Conditions générales d'utilisation (CGU)":
      "1. Generelle vilkår for brug",
    "2. Responsabilités des utilisateurs": "2. Brugernes ansvar",
    "3. Règles d'utilisation de la messagerie (écrit, audio, photo)":
      "3. Regler for beskeder (tekst, lyd og fotos)",
    "4. Politique de confidentialité & Données personnelles":
      "4. Privatlivspolitik og personoplysninger",
    "5. Mentions légales": "5. Juridiske oplysninger",
    "L'accès à la plateforme {companyName} et la création d'un espace personnel impliquent l'acceptation pleine et entière des présentes conditions générales. La plateforme a pour objet l'accompagnement administratif des candidats dans la constitution, le suivi et la gestion de leurs demandes de permis de conduire.":
      "Når du bruger {companyName} og opretter en personlig konto, accepterer du disse vilkår fuldt ud. Platformen hjælper ansøgere med at oprette, følge og administrere deres kørekortansøgninger.",
    "Fournir des informations exactes, à jour et véridiques lors de l'inscription et du dépôt de dossier.":
      "Angiv korrekte, opdaterede og sandfærdige oplysninger ved oprettelse og indsendelse af din sag.",
    "Conserver la confidentialité de ses identifiants de connexion et signaler immédiatement toute utilisation non autorisée.":
      "Hold dine loginoplysninger fortrolige, og meld straks enhver uautoriseret brug.",
    "Transmettre uniquement des documents officiels, lisibles et authentiques. Tout document falsifié entraîne la suspension immédiate du compte.":
      "Indsend kun officielle, læsbare og ægte dokumenter. Forfalskede dokumenter medfører øjeblikkelig suspendering af kontoen.",
    "La messagerie intégrée est strictement dédiée aux échanges professionnels entre le titulaire du compte et l'administration.":
      "Beskedsystemet må kun bruges til professionel kommunikation mellem kontohaveren og administrationen.",
    "Les photos envoyées (maximum 5 Mo, formats JPG/PNG/WebP/GIF) et les messages vocaux (maximum 10 Mo) doivent rester pertinents vis-à-vis de la démarche de permis.":
      "Fotos (maks. 5 MB, JPG/PNG/WebP/GIF) og talebeskeder (maks. 10 MB) skal være relevante for kørekortsagen.",
    "Tout propos injurieux, contenu illicite ou fichier malveillant est interdit et expose l'utilisateur à la suspension ou suppression de son compte.":
      "Krænkende sprog, ulovligt indhold og skadelige filer er forbudt og kan føre til suspendering eller lukning af kontoen.",
    "Les données collectées (nom, prénom, e-mail, téléphone, messages, fichiers audio, photos de pièces justificatives et dossiers de permis) sont traitées exclusivement pour le suivi administratif de votre demande et la communication avec nos conseillers.":
      "Indsamlede oplysninger (navn, e-mail, telefon, beskeder, lydfiler, fotos af dokumenter og kørekortansøgninger) behandles kun for at administrere din ansøgning og kommunikere med vores rådgivere.",
    "Les mots de passe sont protégés par hachage cryptographique sécurisé (scrypt) et les fichiers déposés dans la messagerie sont stockés dans un espace privé accessible uniquement au titulaire de la conversation et aux administrateurs habilités. Conformément à la réglementation en vigueur, vous disposez d'un droit d'accès, de rectification et de suppression en contactant":
      "Adgangskoder beskyttes med sikker kryptografisk hashing (scrypt). Filer i beskedsystemet gemmes privat og er kun tilgængelige for samtalens deltagere og autoriserede administratorer. Du har efter gældende regler ret til indsigt, rettelse og sletning ved at kontakte",
    Contact: "Kontakt",
    "Adresse e-mail": "E-mailadresse",
    "Mot de passe": "Adgangskode",
    "Mot de passe oublié ?": "Glemt adgangskode?",
    "Connexion...": "Logger ind...",
    "Se connecter": "Log ind",
    "Pas encore de compte ?": "Har du ikke en konto endnu?",
    "Connexion à votre espace": "Log ind på din konto",
    "Accédez à vos dossiers de permis et à votre messagerie sécurisée.":
      "Få adgang til dine kørekortsager og sikre beskeder.",
    "Créer votre espace personnel": "Opret din personlige konto",
    "Déposez votre dossier de permis et échangez en direct avec nos conseillers.":
      "Indsend din kørekortsag, og tal direkte med vores rådgivere.",
    "Nom et prénom": "Fulde navn",
    "Numéro de téléphone": "Telefonnummer",
    "Mot de passe (8 caractères min.)": "Adgangskode (mindst 8 tegn)",
    "Confirmer le mot de passe": "Bekræft adgangskode",
    "J'accepte les": "Jeg accepterer",
    "conditions d'utilisation": "vilkårene for brug",
    "et la": "og",
    "politique de confidentialité": "privatlivspolitikken",
    "Création du compte...": "Opretter konto...",
    "Déjà inscrit ?": "Har du allerede en konto?",
    "Votre compte est créé. Consultez votre boîte e-mail et confirmez votre adresse avant de vous connecter.":
      "Din konto er oprettet. Tjek din e-mail, og bekræft din adresse, før du logger ind.",
    "Mot de passe oublié": "Glemt adgangskode",
    "Saisissez votre adresse e-mail pour recevoir un lien de réinitialisation.":
      "Indtast din e-mailadresse for at få tilsendt et nulstillingslink.",
    "Envoyer le lien de réinitialisation": "Send nulstillingslink",
    "Envoi...": "Sender...",
    "Retour à la connexion": "Tilbage til login",
    "Nouveau mot de passe": "Ny adgangskode",
    "Mot de passe modifié": "Adgangskode ændret",
    "Vous pouvez maintenant vous connecter avec votre nouveau mot de passe.":
      "Du kan nu logge ind med din nye adgangskode.",
    "Aller à la connexion": "Gå til login",
    "Nouveau mot de passe (8 caractères min.)":
      "Ny adgangskode (mindst 8 tegn)",
    "Confirmer le nouveau mot de passe": "Bekræft ny adgangskode",
    "Enregistrement...": "Gemmer...",
    "Réinitialiser le mot de passe": "Nulstil adgangskode",
    "Automatique (navigateur)": "Automatisk (browser)",
    Français: "Fransk",
    Néerlandais: "Hollandsk",
    Danois: "Dansk",
    Allemand: "Tysk",
    Langue: "Sprog",
    "Espace Candidat": "Kandidatportal",
    "Tableau de bord Administrateur": "Administratorkontrolpanel",
    "Mon Espace Personnel": "Mit personlige område",
    "Connecté en tant que": "Logget ind som",
    Messagerie: "Beskeder",
    "Voir le site": "Se hjemmesiden",
    "Vue générale": "Oversigt",
    Utilisateurs: "Brugere",
    "Demandes de permis": "Kørekortsager",
    "Gestion du site": "Hjemmesideadministration",
    "Mon profil": "Min profil",
    "Ma messagerie": "Mine beskeder",
    Notifications: "Notifikationer",
    "Mes demandes": "Mine ansøgninger",
    Paramètres: "Indstillinger",
    "Mes demandes de permis": "Mine kørekortsager",
    "Suivez l'évolution détaillée de vos dossiers et consultez les retours de l'administration.":
      "Følg dine sagers status, og læs tilbagemeldinger fra myndighederne.",
    "Nouvelle demande": "Ny ansøgning",
    "Aucune demande de permis enregistrée.": "Ingen kørekortsager registreret.",
    "Déposer un dossier": "Indsend en sag",
    "Créé le": "Oprettet den",
    "Votre précision initiale": "Din første bemærkning",
    "Observations de l'administration": "Myndighedernes bemærkninger",
    "Aucune observation complémentaire pour le moment.":
      "Der er ingen yderligere bemærkninger i øjeblikket.",
    "Des pièces complémentaires sont attendues. Envoyez-les directement en photo via la messagerie.":
      "Vi mangler yderligere dokumenter. Send dem som fotos via beskeder.",
    "Envoyer mes documents": "Send mine dokumenter",
    "Nouvelle demande de permis": "Ny kørekortansøgning",
    "Catégorie / Démarche souhaitée": "Ønsket kategori / proces",
    "Précisions sur votre dossier": "Bemærkninger til din sag",
    "Ex : Première demande, code de la route obtenu, pièces prêtes à envoyer...":
      "Fx: Første ansøgning, teoriprøve bestået, dokumenter klar til afsendelse...",
    Annuler: "Annuller",
    "Déposer ma demande": "Indsend min ansøgning",
    "Mes notifications": "Mine notifikationer",
    "Restez informé en temps réel de chaque message et changement de statut de dossier.":
      "Få besked med det samme om nye beskeder og ændringer i din sags status.",
    "Tout marquer comme lu": "Markér alle som læst",
    "Vous n'avez aucune notification pour le moment.":
      "Du har ingen notifikationer lige nu.",
    Nouveau: "Ny",
    Ouvrir: "Åbn",
    "Consultez et mettez à jour votre photo de profil et vos coordonnées personnelles.":
      "Se og opdater dit profilfoto og dine kontaktoplysninger.",
    "Photo de profil": "Profilfoto",
    "Visible par l'administration pour vous identifier dans la messagerie et vos dossiers.":
      "Synligt for administrationen, så du kan genkendes i beskeder og sager.",
    "Envoi en cours...": "Sender...",
    "Modifier ma photo": "Skift mit foto",
    "L'adresse e-mail identifie votre compte. Contactez l'administration pour la modifier.":
      "Din e-mailadresse identificerer din konto. Kontakt administrationen for at ændre den.",
    "Enregistrer les modifications": "Gem ændringer",
    "Gérez vos préférences de notification et la sécurité de votre compte.":
      "Administrer dine notifikationsindstillinger og kontosikkerhed.",
    "Alertes & Notifications": "Notifikationer",
    "Préférences enregistrées.": "Indstillinger gemt.",
    "Alertes par e-mail": "E-mailnotifikationer",
    "Recevoir un récapitulatif lors des mises à jour importantes de dossier.":
      "Modtag en oversigt ved vigtige opdateringer af din sag.",
    "Alertes visuelles temps réel": "Øjeblikkelige notifikationer",
    "Notification instantanée à l'arrivée d'un message de l'administration.":
      "Få straks besked, når administrationen sender dig en besked.",
    Sauvegarder: "Gem",
    "Modifier mon mot de passe": "Skift min adgangskode",
    "Mot de passe actuel": "Nuværende adgangskode",
    Confirmer: "Bekræft",
    "Mise à jour...": "Opdaterer...",
    "Changer le mot de passe": "Skift adgangskode",
    "Impossible de déposer la demande.": "Ansøgningen kunne ikke indsendes.",
    "La photo ne doit pas dépasser 5 Mo.": "Fotoet må højst være 5 MB.",
    "Impossible de mettre à jour la photo.": "Fotoet kunne ikke opdateres.",
    "Photo de profil mise à jour avec succès.": "Profilfoto opdateret.",
    "Erreur réseau lors de l'envoi de la photo.": "Netværksfejl ved afsendelse af foto.",
    "Impossible de mettre à jour le profil.": "Profilen kunne ikke opdateres.",
    "Vos informations ont été mises à jour avec succès.":
      "Dine oplysninger er blevet opdateret.",
    "Erreur réseau lors de l'envoi.": "Netværksfejl under afsendelsen.",
    "Ajoutez votre photo de profil": "Tilføj dit profilfoto",
    "Cette étape obligatoire permet à l'administration de vous reconnaître facilement dans la messagerie et vos dossiers.":
      "Dette obligatoriske trin gør det lettere for administrationen at genkende dig i beskeder og sager.",
    "Aperçu photo de profil": "Forhåndsvisning af profilfoto",
    "Choisir une photo": "Vælg et foto",
    "Changer de photo": "Skift foto",
    "Importer depuis l'appareil": "Importer fra enheden",
    "Formats acceptés : JPG, PNG, WebP (5 Mo maximum)":
      "Accepterede formater: JPG, PNG, WebP (maks. 5 MB)",
    "Valider et accéder à mon espace": "Bekræft og gå til mit område",
    "Se déconnecter": "Log ud",
    "Veuillez choisir une photo de profil pour continuer.":
      "Vælg et profilfoto for at fortsætte.",
    "Échec de l'envoi de la photo.": "Fotoet kunne ikke sendes.",
    "Vérification de votre compte...": "Kontrollerer din konto...",
    "L'enregistrement micro direct n'est pas disponible sur ce navigateur. Vous pouvez importer un fichier audio à la place.":
      "Direkte mikrofonoptagelse understøttes ikke i denne browser. Du kan importere en lydfil i stedet.",
    "Accès au microphone refusé ou indisponible. Vous pouvez importer un fichier audio.":
      "Mikrofonadgang blev afvist eller er ikke tilgængelig. Du kan importere en lydfil.",
    "Échec de l'envoi du message vocal.": "Talebeskeden kunne ikke sendes.",
    "Échec de l'envoi du message.": "Beskeden kunne ikke sendes.",
    "Joindre une photo (5 Mo max)": "Vedhæft et foto (maks. 5 MB)",
    "Importer un fichier audio": "Importer en lydfil",
    "Réponses de l'administration": "Svar fra myndighederne",
    "Actif & Vérifié": "Aktiv og bekræftet",
    "Suivi de votre dernier dossier": "Status på din seneste sag",
    "Tous mes dossiers": "Alle mine sager",
    Étape: "Trin",
    "Observation de l'administration :": "Myndighedernes bemærkning:",
    "Vous n'avez pas encore déposé de demande de permis.":
      "Du har endnu ikke indsendt en kørekortansøgning.",
    "Créer ma première demande": "Opret min første ansøgning",
    "Dernières notifications": "Seneste notifikationer",
    "Tout voir": "Se alle",
    "Aucune notification récente.": "Ingen nye notifikationer.",
    Bonjour: "Hej",
    "Suivez l'avancement de vos dossiers de permis et échangez directement avec votre conseiller.":
      "Følg dine kørekortsager, og skriv direkte til din rådgiver.",
    "Ouvrir ma messagerie": "Åbn mine beskeder",
    "Demandes enregistrées": "Registrerede ansøgninger",
    "Alertes en attente": "Afventende notifikationer",
    "Statut du compte": "Kontostatus",
    "Conversations clients": "Kundesamtaler",
    "Rechercher un utilisateur...": "Søg efter en bruger...",
    "Chargement des discussions...": "Indlæser samtaler...",
    "Aucune conversation trouvée.": "Ingen samtaler fundet.",
    "Démarrer la conversation": "Start samtalen",
    "Chargement de votre conversation...": "Indlæser din samtale...",
    "Retour à la liste des utilisateurs": "Tilbage til brugerlisten",
    Retour: "Tilbage",
    "Administration PermisPro": "PermisPro-administration",
    "Votre conversation directe et sécurisée avec nos conseillers":
      "Din direkte og sikre samtale med vores rådgivere",
    "Temps réel": "Realtid",
    "Chargement des messages...": "Indlæser beskeder...",
    "Aucun message pour le moment. Envoyez un texte, un vocal ou une photo ci-dessous.":
      "Der er ingen beskeder endnu. Send en tekst, talebesked eller et foto nedenfor.",
    Candidat: "Ansøger",
    "Image partagée": "Delt billede",
    "Message vocal": "Talebesked",
    Lu: "Læst",
    Envoyé: "Sendt",
    Aperçu: "Forhåndsvisning",
    "Photo prête à être envoyée": "Foto klar til afsendelse",
    "Enregistrement vocal en cours": "Optager talebesked",
    Arrêter: "Stop",
    "Arrêter l'enregistrement": "Stop optagelsen",
    "Enregistrer un message vocal": "Optag en talebesked",
    "Ajouter une légende à la photo (optionnel)...":
      "Tilføj billedtekst (valgfrit)...",
    "Ajouter une note au message vocal (optionnel)...":
      "Tilføj en note til talebeskeden (valgfrit)...",
    "Écrivez votre message à l'administration...":
      "Skriv din besked til administrationen...",
    Envoyer: "Send",
    "Sélectionnez une conversation pour consulter les échanges.":
      "Vælg en samtale for at se beskederne.",
    "Identifiants incorrects.": "Forkerte loginoplysninger.",
    "Identifiants invalides.": "Ugyldige loginoplysninger.",
    "E-mail ou mot de passe incorrect.": "E-mailadresse eller adgangskode er forkert.",
    "Erreur réseau. Veuillez réessayer.": "Netværksfejl. Prøv igen.",
    "Erreur lors de l'inscription.": "Der opstod en fejl under oprettelsen.",
    "Une erreur est survenue.": "Der opstod en fejl.",
    "Erreur réseau.": "Netværksfejl.",
    "Impossible de réinitialiser le mot de passe.": "Adgangskoden kunne ikke nulstilles.",
    "Si un compte correspond à cette adresse e-mail, un lien de réinitialisation va être envoyé.":
      "Hvis der findes en konto med denne e-mailadresse, sender vi et link til nulstilling af adgangskoden.",
  },
  de: {
    "Votre accompagnement personnalisé pour créer, suivre et obtenir votre permis de conduire.":
      "Persönliche Unterstützung bei der Beantragung und Nachverfolgung Ihres Führerscheins.",
    "Obtenez votre permis de conduire sereinement, avec un suivi direct et humain.":
      "Erhalten Sie Ihren Führerschein mit persönlicher Betreuung und direkter Begleitung.",
    "De la constitution de votre dossier administratif jusqu'à la délivrance du titre, échangez en temps réel avec nos conseillers par texte, message vocal ou photo.":
      "Von der Zusammenstellung Ihrer Unterlagen bis zur Ausstellung des Führerscheins: Schreiben Sie direkt mit unseren Beratern oder senden Sie Sprachnachrichten und Fotos.",
    "Messagerie instantanée directe": "Direkter Nachrichtenaustausch",
    "J'ai pu envoyer mes justificatifs directement en photo et poser mes questions en message vocal. Dossier validé sans aucune erreur !":
      "Ich konnte meine Unterlagen direkt als Foto senden und Fragen per Sprachnachricht stellen. Mein Antrag wurde fehlerfrei genehmigt!",
    "Le suivi étape par étape m'a énormément rassuré. Dès qu'il manquait un document, j'ai reçu une notification immédiate.":
      "Die schrittweise Begleitung hat mir viel Sicherheit gegeben. Sobald ein Dokument fehlte, erhielt ich eine Benachrichtigung.",
    "Interface très claire, réponse de l'administration en quelques minutes et suivi impeccable jusqu'à la clôture du dossier.":
      "Sehr übersichtliche Oberfläche, Antwort der Verwaltung in wenigen Minuten und zuverlässige Begleitung bis zum Abschluss.",
    "Candidate Permis B": "Bewerber für Klasse B",
    "Échange permis étranger": "Umtausch eines ausländischen Führerscheins",
    "Renouvellement de titre": "Führerscheinverlängerung",
    "PermisPro SAS — Capital social : 25 000 € — SIRET : 912 458 320 00019 — Siège social : 48 Avenue de la République, 75011 Paris — Directeur de publication : Direction PermisPro.":
      "PermisPro SAS — Stammkapital: 25.000 € — SIRET: 912 458 320 00019 — Sitz: 48 Avenue de la République, 75011 Paris — Verantwortlich für den Inhalt: Geschäftsleitung PermisPro.",
    "Lun - Sam : 08h30 à 19h00": "Mo - Sa: 08:30–19:00 Uhr",
    "Accompagnement Permis": "Führerscheinberatung",
    Accueil: "Startseite",
    "À propos": "Über uns",
    "Nos services": "Unsere Leistungen",
    Administration: "Administration",
    "Mon espace": "Mein Bereich",
    "Panneau Admin": "Adminbereich",
    "Mon tableau de bord": "Mein Dashboard",
    Déconnexion: "Abmelden",
    Connexion: "Anmelden",
    Inscription: "Registrieren",
    "Inscription gratuite": "Kostenlos registrieren",
    "Ouvrir le menu": "Menü öffnen",
    "Fermer le menu": "Menü schließen",
    "Navigation principale": "Hauptnavigation",
    Navigation: "Navigation",
    Informations: "Informationen",
    "Conditions d'utilisation": "Nutzungsbedingungen",
    "Politique de confidentialité": "Datenschutzerklärung",
    "Mentions légales": "Impressum",
    "Créer un compte": "Konto erstellen",
    "Contact & Réseaux": "Kontakt und soziale Medien",
    "Tous droits réservés.": "Alle Rechte vorbehalten.",
    "Plateforme d'accompagnement permis de conduire":
      "Plattform für Unterstützung rund um den Führerschein",
    "Accompagnement personnalisé": "Persönliche Betreuung",
    "3 formats": "3 Formate",
    "Bienvenue sur PermisPro": "Willkommen bei PermisPro",
    "Votre espace personnel est prêt. Démarrez une demande de permis ou écrivez à un conseiller.":
      "Ihr persönlicher Bereich ist bereit. Starten Sie einen Führerscheinantrag oder schreiben Sie einem Berater.",
    "Conductrice au volant durant une formation professionnelle":
      "Fahrerin während einer professionellen Fahrstunde",
    "Une équipe à vos côtés à chaque étape": "Ein Team an Ihrer Seite – bei jedem Schritt",
    "Messages vocaux & photos": "Sprachnachrichten und Fotos",
    "Suivi transparent en 5 étapes": "Transparente Nachverfolgung in 5 Schritten",
    "Espace personnel sécurisé": "Sicherer persönlicher Bereich",
    "Dialoguez en temps réel avec nos conseillers sans attente téléphonique interminable.":
      "Chatten Sie in Echtzeit mit unseren Beratern, ohne lange Wartezeiten am Telefon.",
    "Enregistrez un audio pour poser votre question ou envoyez vos justificatifs en photo en un clic.":
      "Nehmen Sie eine Sprachnachricht mit Ihrer Frage auf oder senden Sie Ihre Unterlagen mit einem Klick als Foto.",
    "Consultez à tout moment l'avancement exact de votre dossier et les observations de l'équipe.":
      "Sehen Sie jederzeit den aktuellen Stand Ihres Antrags und die Hinweise unseres Teams.",
    "Vos données personnelles, documents et conversations sont protégés et strictement privés.":
      "Ihre persönlichen Daten, Dokumente und Nachrichten sind geschützt und vertraulich.",
    "Demande reçue": "Antrag eingegangen",
    "Enregistrement instantané": "Sofort erfasst",
    "En traitement": "In Bearbeitung",
    "Vérification par un conseiller": "Prüfung durch einen Berater",
    "Pièces & échanges": "Unterlagen und Austausch",
    "Envoi photo/vocal sécurisé": "Sicherer Versand von Fotos und Sprachnachrichten",
    "Démarche en cours": "Antrag läuft",
    "Transmission officielle": "Offizielle Übermittlung",
    "Dossier terminé": "Antrag abgeschlossen",
    "Validation finale": "Abschließende Prüfung",
    "Création dossier Permis B": "Antrag für Führerschein Klasse B",
    "Montage complet de votre dossier NEPH, vérification des pièces justificatives et suivi jusqu'à la convocation.":
      "Wir erstellen Ihren NEPH-Antrag, prüfen Ihre Unterlagen und begleiten Sie bis zur Einladung.",
    Populaire: "Beliebt",
    "Dossier validé sous 48h": "Prüfung innerhalb von 48 Stunden",
    "Vérification photo & justificatifs": "Prüfung von Fotos und Nachweisen",
    "Suivi en temps réel": "Echtzeit-Status",
    "Support messagerie directe": "Direkter Nachrichtensupport",
    "Permis A / Moto & Scooter": "Führerschein A / Motorrad und Roller",
    "Accompagnement dédié aux catégories A1, A2 et passerelle A avec contrôle des attestations requises.":
      "Unterstützung für die Klassen A1, A2 und den Aufstieg zu A, einschließlich Prüfung der erforderlichen Nachweise.",
    "Deux-roues": "Zweiräder",
    "Prise en charge immédiate": "Sofortige Bearbeitung",
    "Contrôle attestation ASSR/ASR": "Prüfung der ASSR/ASR-Bescheinigung",
    "Validation rapide des pièces": "Schnelle Prüfung der Unterlagen",
    "Rappels et notifications": "Erinnerungen und Benachrichtigungen",
    "Renouvellement & Duplicata": "Verlängerung und Ersatzdokument",
    "Démarches simplifiées en cas de perte, vol, détérioration, fin de validité ou changement d'état civil.":
      "Einfache Verfahren bei Verlust, Diebstahl, Beschädigung, Ablauf oder Änderung des Personenstands.",
    Rapide: "Schnell",
    "Accompagnement express": "Express-Betreuung",
    "Liste personnalisée des pièces": "Individuelle Unterlagenliste",
    "Envoi sécurisé par photo": "Sicherer Versand per Foto",
    "Suivi de fabrication du titre": "Nachverfolgung der Dokumentenherstellung",
    "Échange de permis étranger": "Umtausch eines ausländischen Führerscheins",
    "Assistance complète pour la traduction, la conformité des justificatifs et le suivi administratif de votre échange.":
      "Umfassende Unterstützung bei Übersetzungen, Prüfung der Unterlagen und administrativer Begleitung des Umtauschs.",
    "Sur mesure": "Individuell",
    "Suivi dédié pas à pas": "Persönliche Schritt-für-Schritt-Begleitung",
    "Analyse de recevabilité": "Prüfung der Voraussetzungen",
    "Échanges vocaux avec un expert": "Sprachnachrichten mit einem Experten",
    "Suivi des observations admin": "Nachverfolgung behördlicher Hinweise",
    "Fondée par des spécialistes de la mobilité et des démarches administratives routières, PermisPro est née d'un constat simple : obtenir ou renouveler un permis de conduire ne devrait jamais être un parcours du combattant. Depuis notre lancement, nous accompagnons chaque candidat avec clarté, réactivité et transparence.":
      "PermisPro wurde von Fachleuten für Mobilität und Führerscheinverfahren gegründet. Einen Führerschein zu beantragen oder zu verlängern sollte kein Hürdenlauf sein. Wir begleiten alle Antragsteller klar, schnell und transparent.",
    "Simplifier chaque étape administrative de l'obtention du permis de conduire grâce à une plateforme numérique fluide, sécurisée et reliée en direct à des conseillers dédiés.":
      "Wir vereinfachen jeden Verwaltungsschritt rund um den Führerschein – mit einer benutzerfreundlichen, sicheren Plattform und direktem Kontakt zu festen Beratern.",
    "Devenir la référence de l'accompagnement digital pour les démarches de permis de conduire, en alliant la rapidité du temps réel (écrit, audio, photo) à la fiabilité d'un suivi de dossier rigoureux.":
      "Wir möchten die erste Adresse für digitale Unterstützung bei Führerscheinverfahren werden: mit schneller Kommunikation per Text, Audio und Foto sowie zuverlässiger Antragsverfolgung.",
    "Transparence totale sur l'avancement de chaque dossier": "Volle Transparenz über den Stand jedes Antrags",
    "Réactivité grâce à la messagerie instantanée multiformat": "Schnelle Antworten über verschiedene Nachrichtenformate",
    "Confidentialité et protection stricte des documents personnels": "Vertraulichkeit und strenger Schutz persönlicher Dokumente",
    "Accompagnement humain adapté à chaque profil": "Persönliche Betreuung, passend zu Ihrer Situation",
    "Chaque dossier est vérifié avec soin afin d'éviter les rejets pour pièce manquante. Nos conseillers vous répondent directement depuis votre espace personnel et vous informent à chaque changement de statut.":
      "Wir prüfen jeden Antrag sorgfältig, damit er nicht wegen fehlender Unterlagen abgelehnt wird. Unsere Berater antworten direkt in Ihrem persönlichen Bereich und informieren Sie über jede Statusänderung.",
    "Directrice des Opérations": "Leiterin Betrieb",
    "Responsable Accompagnement Candidats": "Leitung Bewerberbetreuung",
    "Experte Conformité & Dossiers Internationaux": "Expertin für internationale Anträge und Dokumentenprüfung",
    "12 ans d'expérience dans la gestion administrative des titres de conduite et le suivi réglementaire.":
      "12 Jahre Erfahrung mit der Verwaltung von Führerscheinen und regulatorischen Anforderungen.",
    "Supervise les conseillers et veille à la fluidité des échanges multiformats avec chaque utilisateur.":
      "Leitet die Berater und sorgt für einen reibungslosen Austausch mit allen Nutzern.",
    "Spécialisée dans l'échange de permis étrangers, les duplicatas et la conformité documentaire.":
      "Spezialisiert auf den Umtausch ausländischer Führerscheine, Ersatzdokumente und Dokumentenkonformität.",
    "Vérification initiale": "Erste Prüfung",
    "Écrit, vocal & photo": "Text, Sprache und Fotos",
    "Suivi en ligne": "Online-Status",
    "Nos prestations": "Unsere Leistungen",
    "Un accompagnement adapté à chaque catégorie de permis":
      "Individuelle Unterstützung für jede Führerscheinklasse",
    "Voir tous les services": "Alle Leistungen ansehen",
    "Démarrer cette démarche": "Antrag starten",
    "Pourquoi choisir": "Warum",
    "Une plateforme pensée pour la rapidité et la sérénité":
      "Eine Plattform für schnelle und unkomplizierte Abläufe",
    "Fini les démarches confuses : centralisez vos documents, échanges et alertes au même endroit.":
      "Keine unübersichtlichen Abläufe mehr: Verwalten Sie Dokumente, Nachrichten und Hinweise zentral an einem Ort.",
    "Suivi de dossier structuré en 5 étapes claires":
      "Ihr Antrag in 5 übersichtlichen Schritten",
    "Vous recevez une notification à chaque évolution de votre demande.":
      "Bei jeder Änderung Ihres Antrags erhalten Sie eine Benachrichtigung.",
    "Ouvrir mon dossier": "Meinen Antrag öffnen",
    "Témoignages clients": "Kundenstimmen",
    "Ils ont obtenu leur dossier en toute confiance":
      "Diese Kunden haben ihren Antrag erfolgreich abgeschlossen",
    "Prêt à lancer votre démarche de permis ?":
      "Möchten Sie Ihren Führerscheinantrag starten?",
    "Créez votre compte en moins d'une minute et échangez immédiatement avec notre administration.":
      "Erstellen Sie in weniger als einer Minute ein Konto und kontaktieren Sie direkt unser Team.",
    "Créer mon compte": "Konto erstellen",
    "Créer mon espace": "Mein Konto erstellen",
    "Découvrir nos services": "Unsere Leistungen entdecken",
    "Des solutions complètes pour chaque démarche de permis de conduire":
      "Komplettlösungen für alle Führerscheinangelegenheiten",
    "Chaque service inclut un dossier personnel dédié, le contrôle de vos pièces justificatives et une ligne directe avec l'administration.":
      "Jede Leistung umfasst einen persönlichen Antrag, die Prüfung Ihrer Unterlagen und direkten Kontakt zu unserem Team.",
    "Messagerie texte, vocale & photo incluse":
      "Nachrichten per Text, Sprache und Foto inklusive",
    Commencer: "Jetzt starten",
    "Besoin d'un avis avant de déposer votre dossier ?":
      "Möchten Sie sich vor der Antragstellung beraten lassen?",
    "Ouvrez votre compte pour suivre votre dossier et échanger directement avec notre équipe.":
      "Erstellen Sie ein Konto, um Ihren Antrag zu verfolgen und direkt mit unserem Team zu kommunizieren.",
    "À propos de": "Über",
    "Une équipe engagée pour simplifier l'accès au permis de conduire":
      "Ein engagiertes Team, das den Weg zum Führerschein erleichtert",
    "Notre mission": "Unsere Mission",
    "Notre vision": "Unsere Vision",
    "Nos objectifs & valeurs": "Unsere Ziele und Werte",
    "Notre engagement envers nos clients": "Unser Versprechen an unsere Kunden",
    "L'équipe d'accompagnement": "Unser Beratungsteam",
    "Cadre légal & confidentialité": "Rechtliches und Datenschutz",
    "Conditions d'utilisation & Politique de confidentialité":
      "Nutzungsbedingungen und Datenschutzerklärung",
    "Dernière mise à jour :": "Zuletzt aktualisiert:",
    "1. Conditions générales d'utilisation (CGU)":
      "1. Allgemeine Nutzungsbedingungen",
    "2. Responsabilités des utilisateurs": "2. Pflichten der Nutzer",
    "3. Règles d'utilisation de la messagerie (écrit, audio, photo)":
      "3. Regeln für Nachrichten (Text, Audio und Fotos)",
    "4. Politique de confidentialité & Données personnelles":
      "4. Datenschutz und personenbezogene Daten",
    "5. Mentions légales": "5. Impressum",
    "L'accès à la plateforme {companyName} et la création d'un espace personnel impliquent l'acceptation pleine et entière des présentes conditions générales. La plateforme a pour objet l'accompagnement administratif des candidats dans la constitution, le suivi et la gestion de leurs demandes de permis de conduire.":
      "Mit dem Zugriff auf die Plattform {companyName} und der Erstellung eines persönlichen Kontos akzeptieren Sie diese Nutzungsbedingungen vollständig. Die Plattform unterstützt Bewerber bei der Erstellung, Nachverfolgung und Verwaltung ihrer Führerscheinanträge.",
    "Fournir des informations exactes, à jour et véridiques lors de l'inscription et du dépôt de dossier.":
      "Machen Sie bei der Registrierung und Antragstellung richtige, aktuelle und wahrheitsgemäße Angaben.",
    "Conserver la confidentialité de ses identifiants de connexion et signaler immédiatement toute utilisation non autorisée.":
      "Halten Sie Ihre Zugangsdaten geheim und melden Sie jede unbefugte Nutzung unverzüglich.",
    "Transmettre uniquement des documents officiels, lisibles et authentiques. Tout document falsifié entraîne la suspension immédiate du compte.":
      "Reichen Sie nur offizielle, lesbare und unverfälschte Dokumente ein. Gefälschte Unterlagen führen zur sofortigen Sperrung des Kontos.",
    "La messagerie intégrée est strictement dédiée aux échanges professionnels entre le titulaire du compte et l'administration.":
      "Die Nachrichtenfunktion ist ausschließlich für die professionelle Kommunikation zwischen Kontoinhaber und Verwaltung vorgesehen.",
    "Les photos envoyées (maximum 5 Mo, formats JPG/PNG/WebP/GIF) et les messages vocaux (maximum 10 Mo) doivent rester pertinents vis-à-vis de la démarche de permis.":
      "Gesendete Fotos (maximal 5 MB, JPG/PNG/WebP/GIF) und Sprachnachrichten (maximal 10 MB) müssen für den Führerscheinantrag relevant sein.",
    "Tout propos injurieux, contenu illicite ou fichier malveillant est interdit et expose l'utilisateur à la suspension ou suppression de son compte.":
      "Beleidigende Äußerungen, rechtswidrige Inhalte und schädliche Dateien sind untersagt und können zur Sperrung oder Löschung des Kontos führen.",
    "Les données collectées (nom, prénom, e-mail, téléphone, messages, fichiers audio, photos de pièces justificatives et dossiers de permis) sont traitées exclusivement pour le suivi administratif de votre demande et la communication avec nos conseillers.":
      "Erhobene Daten (Name, E-Mail-Adresse, Telefonnummer, Nachrichten, Audiodateien, Fotos von Nachweisen und Führerscheinanträge) werden ausschließlich zur Verwaltung Ihres Antrags und zur Kommunikation mit unseren Beratern verarbeitet.",
    "Les mots de passe sont protégés par hachage cryptographique sécurisé (scrypt) et les fichiers déposés dans la messagerie sont stockés dans un espace privé accessible uniquement au titulaire de la conversation et aux administrateurs habilités. Conformément à la réglementation en vigueur, vous disposez d'un droit d'accès, de rectification et de suppression en contactant":
      "Passwörter werden durch sicheres kryptografisches Hashing (scrypt) geschützt. Dateien in der Nachrichtenfunktion werden privat gespeichert und sind nur für Gesprächsteilnehmer und befugte Administratoren zugänglich. Nach geltendem Recht können Sie Auskunft, Berichtigung oder Löschung verlangen, indem Sie sich an",
    Contact: "Kontakt",
    "Adresse e-mail": "E-Mail-Adresse",
    "Mot de passe": "Passwort",
    "Mot de passe oublié ?": "Passwort vergessen?",
    "Connexion...": "Anmeldung läuft...",
    "Se connecter": "Anmelden",
    "Pas encore de compte ?": "Noch kein Konto?",
    "Connexion à votre espace": "Bei Ihrem Konto anmelden",
    "Accédez à vos dossiers de permis et à votre messagerie sécurisée.":
      "Greifen Sie auf Ihre Führerscheinanträge und sicheren Nachrichten zu.",
    "Créer votre espace personnel": "Persönliches Konto erstellen",
    "Déposez votre dossier de permis et échangez en direct avec nos conseillers.":
      "Reichen Sie Ihren Führerscheinantrag ein und sprechen Sie direkt mit unseren Beratern.",
    "Nom et prénom": "Vor- und Nachname",
    "Numéro de téléphone": "Telefonnummer",
    "Mot de passe (8 caractères min.)": "Passwort (mindestens 8 Zeichen)",
    "Confirmer le mot de passe": "Passwort bestätigen",
    "J'accepte les": "Ich akzeptiere die",
    "conditions d'utilisation": "Nutzungsbedingungen",
    "et la": "und die",
    "politique de confidentialité": "Datenschutzerklärung",
    "Création du compte...": "Konto wird erstellt...",
    "Déjà inscrit ?": "Sie haben bereits ein Konto?",
    "Votre compte est créé. Consultez votre boîte e-mail et confirmez votre adresse avant de vous connecter.":
      "Ihr Konto wurde erstellt. Prüfen Sie Ihre E-Mails und bestätigen Sie Ihre Adresse, bevor Sie sich anmelden.",
    "Mot de passe oublié": "Passwort vergessen",
    "Saisissez votre adresse e-mail pour recevoir un lien de réinitialisation.":
      "Geben Sie Ihre E-Mail-Adresse ein, um einen Link zum Zurücksetzen zu erhalten.",
    "Envoyer le lien de réinitialisation": "Link zum Zurücksetzen senden",
    "Envoi...": "Wird gesendet...",
    "Retour à la connexion": "Zurück zur Anmeldung",
    "Nouveau mot de passe": "Neues Passwort",
    "Mot de passe modifié": "Passwort geändert",
    "Vous pouvez maintenant vous connecter avec votre nouveau mot de passe.":
      "Sie können sich jetzt mit Ihrem neuen Passwort anmelden.",
    "Aller à la connexion": "Zur Anmeldung",
    "Nouveau mot de passe (8 caractères min.)":
      "Neues Passwort (mindestens 8 Zeichen)",
    "Confirmer le nouveau mot de passe": "Neues Passwort bestätigen",
    "Enregistrement...": "Wird gespeichert...",
    "Réinitialiser le mot de passe": "Passwort zurücksetzen",
    "Automatique (navigateur)": "Automatisch (Browser)",
    Français: "Französisch",
    Néerlandais: "Niederländisch",
    Danois: "Dänisch",
    Allemand: "Deutsch",
    Langue: "Sprache",
    "Espace Candidat": "Kandidatenbereich",
    "Tableau de bord Administrateur": "Administrations-Dashboard",
    "Mon Espace Personnel": "Mein persönlicher Bereich",
    "Connecté en tant que": "Angemeldet als",
    Messagerie: "Nachrichten",
    "Voir le site": "Website ansehen",
    "Vue générale": "Übersicht",
    Utilisateurs: "Nutzer",
    "Demandes de permis": "Führerscheinanträge",
    "Gestion du site": "Website verwalten",
    "Mon profil": "Mein Profil",
    "Ma messagerie": "Meine Nachrichten",
    Notifications: "Benachrichtigungen",
    "Mes demandes": "Meine Anträge",
    Paramètres: "Einstellungen",
    "Mes demandes de permis": "Meine Führerscheinanträge",
    "Suivez l'évolution détaillée de vos dossiers et consultez les retours de l'administration.":
      "Verfolgen Sie den Bearbeitungsstand Ihrer Anträge und lesen Sie Rückmeldungen der Verwaltung.",
    "Nouvelle demande": "Neuer Antrag",
    "Aucune demande de permis enregistrée.": "Keine Führerscheinanträge vorhanden.",
    "Déposer un dossier": "Antrag einreichen",
    "Créé le": "Erstellt am",
    "Votre précision initiale": "Ihre erste Anmerkung",
    "Observations de l'administration": "Hinweise der Verwaltung",
    "Aucune observation complémentaire pour le moment.":
      "Derzeit gibt es keine weiteren Hinweise.",
    "Des pièces complémentaires sont attendues. Envoyez-les directement en photo via la messagerie.":
      "Wir benötigen weitere Unterlagen. Senden Sie diese als Foto über die Nachrichtenfunktion.",
    "Envoyer mes documents": "Meine Unterlagen senden",
    "Nouvelle demande de permis": "Neuer Führerscheinantrag",
    "Catégorie / Démarche souhaitée": "Gewünschte Klasse / Anliegen",
    "Précisions sur votre dossier": "Ergänzende Angaben zu Ihrem Antrag",
    "Ex : Première demande, code de la route obtenu, pièces prêtes à envoyer...":
      "Z. B.: Erstantrag, Theorieprüfung bestanden, Unterlagen versandbereit...",
    Annuler: "Abbrechen",
    "Déposer ma demande": "Antrag einreichen",
    "Mes notifications": "Meine Benachrichtigungen",
    "Restez informé en temps réel de chaque message et changement de statut de dossier.":
      "Erhalten Sie aktuelle Informationen zu Nachrichten und Statusänderungen Ihres Antrags.",
    "Tout marquer comme lu": "Alle als gelesen markieren",
    "Vous n'avez aucune notification pour le moment.":
      "Sie haben derzeit keine Benachrichtigungen.",
    Nouveau: "Neu",
    Ouvrir: "Öffnen",
    "Consultez et mettez à jour votre photo de profil et vos coordonnées personnelles.":
      "Sehen und ändern Sie Ihr Profilbild und Ihre persönlichen Kontaktdaten.",
    "Photo de profil": "Profilbild",
    "Visible par l'administration pour vous identifier dans la messagerie et vos dossiers.":
      "Für die Verwaltung sichtbar, damit Sie in Nachrichten und Anträgen erkannt werden.",
    "Envoi en cours...": "Wird gesendet...",
    "Modifier ma photo": "Profilbild ändern",
    "L'adresse e-mail identifie votre compte. Contactez l'administration pour la modifier.":
      "Ihre E-Mail-Adresse ist Ihr Kontokennzeichen. Wenden Sie sich zum Ändern an die Verwaltung.",
    "Enregistrer les modifications": "Änderungen speichern",
    "Gérez vos préférences de notification et la sécurité de votre compte.":
      "Verwalten Sie Ihre Benachrichtigungseinstellungen und die Sicherheit Ihres Kontos.",
    "Alertes & Notifications": "Hinweise und Benachrichtigungen",
    "Préférences enregistrées.": "Einstellungen gespeichert.",
    "Alertes par e-mail": "E-Mail-Benachrichtigungen",
    "Recevoir un récapitulatif lors des mises à jour importantes de dossier.":
      "Erhalten Sie bei wichtigen Änderungen an Ihrem Antrag eine Zusammenfassung.",
    "Alertes visuelles temps réel": "Sofortige Benachrichtigungen",
    "Notification instantanée à l'arrivée d'un message de l'administration.":
      "Sie werden sofort benachrichtigt, wenn die Verwaltung Ihnen schreibt.",
    Sauvegarder: "Speichern",
    "Modifier mon mot de passe": "Passwort ändern",
    "Mot de passe actuel": "Aktuelles Passwort",
    Confirmer: "Bestätigen",
    "Mise à jour...": "Wird aktualisiert...",
    "Changer le mot de passe": "Passwort ändern",
    "Impossible de déposer la demande.": "Der Antrag konnte nicht eingereicht werden.",
    "La photo ne doit pas dépasser 5 Mo.": "Das Foto darf höchstens 5 MB groß sein.",
    "Impossible de mettre à jour la photo.": "Das Profilbild konnte nicht aktualisiert werden.",
    "Photo de profil mise à jour avec succès.": "Profilbild erfolgreich aktualisiert.",
    "Erreur réseau lors de l'envoi de la photo.": "Netzwerkfehler beim Senden des Fotos.",
    "Impossible de mettre à jour le profil.": "Das Profil konnte nicht aktualisiert werden.",
    "Vos informations ont été mises à jour avec succès.":
      "Ihre Angaben wurden erfolgreich aktualisiert.",
    "Erreur réseau lors de l'envoi.": "Netzwerkfehler beim Senden.",
    "Ajoutez votre photo de profil": "Fügen Sie Ihr Profilbild hinzu",
    "Cette étape obligatoire permet à l'administration de vous reconnaître facilement dans la messagerie et vos dossiers.":
      "Dieser erforderliche Schritt hilft der Verwaltung, Sie in Nachrichten und Anträgen zu erkennen.",
    "Aperçu photo de profil": "Vorschau des Profilbilds",
    "Choisir une photo": "Foto auswählen",
    "Changer de photo": "Foto ändern",
    "Importer depuis l'appareil": "Vom Gerät importieren",
    "Formats acceptés : JPG, PNG, WebP (5 Mo maximum)":
      "Zulässige Formate: JPG, PNG, WebP (maximal 5 MB)",
    "Valider et accéder à mon espace": "Bestätigen und zum Konto",
    "Se déconnecter": "Abmelden",
    "Veuillez choisir une photo de profil pour continuer.":
      "Bitte wählen Sie ein Profilbild aus, um fortzufahren.",
    "Échec de l'envoi de la photo.": "Das Foto konnte nicht gesendet werden.",
    "Vérification de votre compte...": "Ihr Konto wird überprüft...",
    "L'enregistrement micro direct n'est pas disponible sur ce navigateur. Vous pouvez importer un fichier audio à la place.":
      "Direkte Mikrofonaufnahmen werden von diesem Browser nicht unterstützt. Sie können stattdessen eine Audiodatei importieren.",
    "Accès au microphone refusé ou indisponible. Vous pouvez importer un fichier audio.":
      "Der Mikrofonzugriff wurde verweigert oder ist nicht verfügbar. Sie können eine Audiodatei importieren.",
    "Échec de l'envoi du message vocal.": "Die Sprachnachricht konnte nicht gesendet werden.",
    "Échec de l'envoi du message.": "Die Nachricht konnte nicht gesendet werden.",
    "Joindre une photo (5 Mo max)": "Foto anhängen (max. 5 MB)",
    "Importer un fichier audio": "Audiodatei importieren",
    "Réponses de l'administration": "Antworten der Verwaltung",
    "Actif & Vérifié": "Aktiv und bestätigt",
    "Suivi de votre dernier dossier": "Status Ihres letzten Antrags",
    "Tous mes dossiers": "Alle meine Anträge",
    Étape: "Schritt",
    "Observation de l'administration :": "Hinweis der Verwaltung:",
    "Vous n'avez pas encore déposé de demande de permis.":
      "Sie haben noch keinen Führerscheinantrag eingereicht.",
    "Créer ma première demande": "Meinen ersten Antrag erstellen",
    "Dernières notifications": "Neueste Benachrichtigungen",
    "Tout voir": "Alle ansehen",
    "Aucune notification récente.": "Keine neuen Benachrichtigungen.",
    Bonjour: "Guten Tag",
    "Suivez l'avancement de vos dossiers de permis et échangez directement avec votre conseiller.":
      "Verfolgen Sie Ihre Führerscheinanträge und schreiben Sie direkt mit Ihrem Berater.",
    "Ouvrir ma messagerie": "Meine Nachrichten öffnen",
    "Demandes enregistrées": "Eingereichte Anträge",
    "Alertes en attente": "Ausstehende Hinweise",
    "Statut du compte": "Kontostatus",
    "Conversations clients": "Kundengespräche",
    "Rechercher un utilisateur...": "Nutzer suchen...",
    "Chargement des discussions...": "Gespräche werden geladen...",
    "Aucune conversation trouvée.": "Keine Gespräche gefunden.",
    "Démarrer la conversation": "Gespräch beginnen",
    "Chargement de votre conversation...": "Ihr Gespräch wird geladen...",
    "Retour à la liste des utilisateurs": "Zurück zur Nutzerliste",
    Retour: "Zurück",
    "Administration PermisPro": "PermisPro-Verwaltung",
    "Votre conversation directe et sécurisée avec nos conseillers":
      "Ihr direkter und sicherer Austausch mit unseren Beratern",
    "Temps réel": "Echtzeit",
    "Chargement des messages...": "Nachrichten werden geladen...",
    "Aucun message pour le moment. Envoyez un texte, un vocal ou une photo ci-dessous.":
      "Noch keine Nachrichten. Senden Sie unten einen Text, eine Sprachnachricht oder ein Foto.",
    Candidat: "Bewerber",
    "Image partagée": "Geteiltes Bild",
    "Message vocal": "Sprachnachricht",
    Lu: "Gelesen",
    Envoyé: "Gesendet",
    Aperçu: "Vorschau",
    "Photo prête à être envoyée": "Foto kann gesendet werden",
    "Enregistrement vocal en cours": "Sprachnachricht wird aufgenommen",
    Arrêter: "Stoppen",
    "Arrêter l'enregistrement": "Aufnahme stoppen",
    "Enregistrer un message vocal": "Sprachnachricht aufnehmen",
    "Ajouter une légende à la photo (optionnel)...":
      "Bildunterschrift hinzufügen (optional)...",
    "Ajouter une note au message vocal (optionnel)...":
      "Notiz zur Sprachnachricht hinzufügen (optional)...",
    "Écrivez votre message à l'administration...":
      "Schreiben Sie Ihre Nachricht an die Verwaltung...",
    Envoyer: "Senden",
    "Sélectionnez une conversation pour consulter les échanges.":
      "Wählen Sie ein Gespräch aus, um den Nachrichtenverlauf zu sehen.",
    "Identifiants incorrects.": "Falsche Anmeldedaten.",
    "Identifiants invalides.": "Ungültige Anmeldedaten.",
    "E-mail ou mot de passe incorrect.": "E-Mail-Adresse oder Passwort ist falsch.",
    "Erreur réseau. Veuillez réessayer.": "Netzwerkfehler. Bitte versuchen Sie es erneut.",
    "Erreur lors de l'inscription.": "Bei der Registrierung ist ein Fehler aufgetreten.",
    "Une erreur est survenue.": "Ein Fehler ist aufgetreten.",
    "Erreur réseau.": "Netzwerkfehler.",
    "Impossible de réinitialiser le mot de passe.": "Das Passwort konnte nicht zurückgesetzt werden.",
    "Si un compte correspond à cette adresse e-mail, un lien de réinitialisation va être envoyé.":
      "Wenn ein Konto zu dieser E-Mail-Adresse existiert, wird ein Link zum Zurücksetzen des Passworts gesendet.",
  },
};

const LANGUAGE_BY_REGION: Record<string, Locale> = {
  AT: "de",
  DE: "de",
  DK: "da",
  NL: "nl",
};

export function localeFromLanguageTag(languageTag: string): Locale | null {
  try {
    const locale = new Intl.Locale(languageTag);
    const language = supportedLanguage(locale.language);
    if (language) return language;
    return locale.region ? LANGUAGE_BY_REGION[locale.region.toUpperCase()] ?? null : null;
  } catch {
    return null;
  }
}

function supportedLanguage(language: string): Locale | null {
  const normalized = language.toLowerCase();
  return normalized === "fr" ||
    normalized === "nl" ||
    normalized === "da" ||
    normalized === "de"
    ? normalized
    : null;
}

export function detectLocale(acceptLanguage: string | null): Locale {
  const preferences = (acceptLanguage ?? "")
    .split(",")
    .map((item) => {
      const [tag, quality] = item.trim().split(";q=");
      return { tag, quality: Number(quality ?? 1) };
    })
    .filter(({ tag, quality }) => tag.length > 0 && quality > 0)
    .sort((a, b) => b.quality - a.quality);

  for (const { tag } of preferences) {
    let locale: Locale | null = null;
    try {
      locale = supportedLanguage(new Intl.Locale(tag).language);
    } catch {
      continue;
    }
    if (locale) return locale;
  }

  for (const { tag } of preferences) {
    const locale = localeFromLanguageTag(tag);
    if (locale) return locale;
  }

  return "fr";
}

export function translate(locale: Locale, text: string): string {
  return translations[locale][text] ?? text;
}
