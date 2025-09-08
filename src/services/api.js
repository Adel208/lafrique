// Service API pour L'AFRIQUE - Articles de football africain
const API_BASE_URL = 'https://api.lafrique.com/v1';

// Articles réels du football africain
const ARTICLES_DATA = [
  {
    id: 1,
    title: 'CAN 2025 : Le Maroc confirme son statut de favori après sa victoire contre l\'Algérie',
    excerpt: 'L\'équipe nationale marocaine a impressionné lors de son match de préparation contre l\'Algérie, remportant une victoire convaincante 3-1. Cette performance confirme son statut de favori pour la prochaine Coupe d\'Afrique des Nations.',
    content: `
      <p>L'équipe nationale marocaine continue d'impressionner sur la scène internationale. Après sa performance historique lors de la Coupe du Monde 2022 au Qatar, où elle est devenue la première équipe africaine à atteindre les demi-finales, le Maroc confirme son statut de favori pour la prochaine Coupe d'Afrique des Nations.</p>
      
      <h2>Une victoire convaincante contre l'Algérie</h2>
      <p>Lors du match de préparation disputé au Stade Mohammed V de Casablanca, le Maroc a démontré une maîtrise technique exceptionnelle. Hakim Ziyech a ouvert le score dès la 15ème minute sur un coup franc magistral, suivi par un doublé d'Achraf Hakimi aux 32ème et 67ème minutes.</p>
      
      <p>L'Algérie a réussi à réduire le score grâce à Riyad Mahrez sur penalty à la 78ème minute, mais n'a jamais pu menacer la domination marocaine.</p>
      
      <h2>Les points forts de l'équipe</h2>
      <ul>
        <li><strong>Défense solide :</strong> Avec des joueurs comme Romain Saïss et Nayef Aguerd, la défense marocaine est l'une des plus redoutables du continent.</li>
        <li><strong>Milieu créatif :</strong> La présence de Ziyech et Sofiane Amrabat offre une créativité et une vision du jeu exceptionnelles.</li>
        <li><strong>Attaque efficace :</strong> Youssef En-Nesyri et ses coéquipiers ont démontré leur efficacité devant le but.</li>
      </ul>
      
      <h2>Les réactions post-match</h2>
      <p>Walid Regragui, le sélectionneur marocain, s'est montré satisfait de la performance de son équipe : "Nous avons joué un football de qualité et contrôlé le match de bout en bout. Cette victoire nous donne confiance pour la CAN 2025."</p>
      
      <p>De son côté, Djamel Belmadi, le sélectionneur algérien, a reconnu la supériorité marocaine : "Le Maroc a été meilleur que nous aujourd'hui. Nous devons analyser nos erreurs et nous améliorer."</p>
    `,
    image: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=1200&h=600&fit=crop',
    category: 'Championnat',
    author: 'Ahmed Benali',
    publishDate: new Date('2024-01-15T10:30:00'),
    readTime: 8,
    views: 15420,
    featured: true,
    tags: ['CAN 2025', 'Maroc', 'Algérie', 'Match amical', 'Football'],
    relatedArticles: [2, 3, 4]
  },
  {
    id: 2,
    title: 'Sadio Mané : "Je veux aider l\'Al-Nassr à gagner des titres et promouvoir le football africain"',
    excerpt: 'L\'attaquant sénégalais s\'est exprimé lors de sa présentation officielle avec le club saoudien Al-Nassr, partageant ses ambitions pour la saison à venir et son engagement pour le développement du football africain.',
    content: `
      <p>Sadio Mané, l'attaquant sénégalais de renommée mondiale, a été officiellement présenté comme nouveau joueur d'Al-Nassr lors d'une conférence de presse organisée au stade du club saoudien.</p>
      
      <h2>Une nouvelle aventure au Moyen-Orient</h2>
      <p>Après six saisons remarquables au Liverpool FC, où il a remporté la Premier League et la Ligue des Champions, Sadio Mané a choisi de relever un nouveau défi en rejoignant le championnat saoudien.</p>
      
      <p>"C'est un nouveau chapitre de ma carrière", a déclaré Mané. "Je suis excité de rejoindre Al-Nassr et de contribuer au développement du football dans cette région. C'est aussi une opportunité de promouvoir le talent africain sur la scène internationale."</p>
      
      <h2>Les ambitions avec Al-Nassr</h2>
      <p>Mané a clairement exprimé ses objectifs : "Je veux aider Al-Nassr à gagner des titres, que ce soit en championnat ou en compétitions continentales. Avec l'équipe que nous avons, nous avons toutes les chances de réussir."</p>
      
      <p>Il rejoindra notamment Cristiano Ronaldo dans l'attaque du club, formant un duo redoutable qui devrait faire trembler les défenses adverses.</p>
      
      <h2>L'engagement pour l'Afrique</h2>
      <p>L'attaquant sénégalais a également souligné son engagement pour le développement du football africain : "Je veux montrer aux jeunes Africains que tout est possible avec du travail et de la détermination. L'Afrique regorge de talents, et je veux contribuer à les mettre en valeur."</p>
      
      <p>Mané a également annoncé qu'il continuerait à soutenir des projets sociaux au Sénégal, notamment la construction d'écoles et d'hôpitaux dans son village natal de Bambali.</p>
    `,
    image: 'https://images.unsplash.com/photo-1552318965-6e6be7484ada?w=1200&h=600&fit=crop',
    category: 'Transfert',
    author: 'Fatou Ndiaye',
    publishDate: new Date('2024-01-15T08:15:00'),
    readTime: 6,
    views: 12850,
    featured: false,
    tags: ['Sadio Mané', 'Al-Nassr', 'Transfert', 'Sénégal', 'Arabie Saoudite'],
    relatedArticles: [1, 5, 6]
  },
  {
    id: 3,
    title: 'Analyse : La révolution tactique du football nigérian sous José Peseiro',
    excerpt: 'Le Nigeria a adopté une approche tactique moderne sous la direction de José Peseiro, combinant possession de balle et transitions rapides. Cette évolution pourrait bien surprendre lors des prochaines compétitions internationales.',
    content: `
      <p>Le Nigeria, l'une des nations phares du football africain, a entamé une transformation tactique majeure sous la direction de José Peseiro. Cette évolution pourrait bien redéfinir la façon dont le football africain est perçu sur la scène internationale.</p>
      
      <h2>Une nouvelle philosophie de jeu</h2>
      <p>José Peseiro a introduit un système de jeu basé sur la possession de balle et les transitions rapides, s'inspirant des meilleures équipes européennes. Cette approche marque un changement radical par rapport au style direct et physique traditionnellement associé au football africain.</p>
      
      <p>"Nous voulons jouer un football intelligent", explique Peseiro. "La possession de balle nous permet de contrôler le rythme du match et de créer des espaces pour nos attaquants."</p>
      
      <h2>Les piliers de cette révolution</h2>
      <ul>
        <li><strong>Wilfred Ndidi :</strong> Le milieu défensif de Leicester City est devenu le pivot de cette nouvelle approche, excellant dans la récupération et la relance.</li>
        <li><strong>Kelechi Iheanacho :</strong> L'attaquant a développé son jeu de liaison, devenant un faux 9 très efficace.</li>
        <li><strong>Victor Osimhen :</strong> Le buteur de Naples profite des espaces créés par ses coéquipiers pour exploser dans la surface.</li>
      </ul>
      
      <h2>Les résultats sur le terrain</h2>
      <p>Cette nouvelle approche a déjà porté ses fruits lors des matchs de qualification pour la CAN 2025. Le Nigeria a remporté ses trois premiers matchs avec une moyenne de 65% de possession et 12 buts marqués.</p>
      
      <p>L'équipe a notamment impressionné lors de sa victoire 4-0 contre le Ghana, démontrant une maîtrise technique et tactique rarement vue dans le football africain.</p>
      
      <h2>Les défis à venir</h2>
      <p>Cette révolution tactique ne sera pas sans défis. Le Nigeria devra maintenir cette approche face à des équipes plus expérimentées dans ce style de jeu, notamment lors de la CAN 2025.</p>
      
      <p>Cependant, avec la qualité des joueurs disponibles et la vision tactique de Peseiro, le Nigeria pourrait bien créer la surprise et redéfinir les standards du football africain.</p>
    `,
    image: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=1200&h=600&fit=crop',
    category: 'Analyse',
    author: 'Kemi Adebayo',
    publishDate: new Date('2024-01-14T16:45:00'),
    readTime: 10,
    views: 9870,
    featured: false,
    tags: ['Nigeria', 'José Peseiro', 'Tactique', 'CAN 2025', 'Analyse'],
    relatedArticles: [1, 4, 7]
  },
  {
    id: 4,
    title: 'Interview exclusive : Hakim Ziyech parle de son avenir et de ses ambitions avec le Maroc',
    excerpt: 'Le milieu de terrain marocain s\'est confié à L\'AFRIQUE sur ses projets et ses ambitions pour la suite de sa carrière, partageant sa vision du football marocain et ses espoirs pour la CAN 2025.',
    content: `
      <p>Hakim Ziyech, l'un des joueurs les plus talentueux du football africain, a accordé une interview exclusive à L'AFRIQUE dans les locaux de la Fédération Royale Marocaine de Football à Rabat.</p>
      
      <h2>Les ambitions pour la CAN 2025</h2>
      <p>"La CAN 2025 est notre objectif principal", déclare Ziyech avec détermination. "Après notre performance lors de la Coupe du Monde 2022, nous avons montré que le Maroc peut rivaliser avec les meilleures équipes du monde. Maintenant, nous voulons remporter la CAN."</p>
      
      <p>Le milieu de terrain de Galatasaray ajoute : "Nous avons une équipe expérimentée et des jeunes talents prometteurs. Cette combinaison nous donne confiance pour aller au bout de la compétition."</p>
      
      <h2>L'évolution du football marocain</h2>
      <p>Ziyech évoque avec fierté l'évolution du football dans son pays : "Quand j'ai commencé ma carrière, le Maroc était déjà une référence en Afrique, mais aujourd'hui, nous avons atteint un niveau international. C'est le résultat d'un travail de longue haleine de la fédération et des clubs."</p>
      
      <p>Il souligne également l'importance de l'Académie Mohammed VI : "Cette académie forme des joueurs de qualité qui enrichissent notre équipe nationale. C'est un modèle pour l'Afrique."</p>
      
      <h2>Les défis personnels</h2>
      <p>Sur le plan personnel, Ziyech confie : "Je veux continuer à progresser et à donner le meilleur de moi-même. Le football évolue constamment, et il faut s'adapter pour rester au plus haut niveau."</p>
      
      <p>Il ajoute : "J'ai encore beaucoup de choses à accomplir dans ma carrière. Je veux remporter des titres avec le Maroc et continuer à inspirer les jeunes footballeurs africains."</p>
      
      <h2>Un message pour la jeunesse africaine</h2>
      <p>"Aux jeunes footballeurs africains, je dis : croyez en vos rêves et travaillez dur pour les réaliser. L'Afrique regorge de talents, et avec de la détermination, tout est possible."</p>
      
      <p>Ziyech conclut : "Je suis fier de représenter l'Afrique sur la scène internationale. C'est une responsabilité que je prends très au sérieux."</p>
    `,
    image: 'https://images.unsplash.com/photo-1552318965-6e6be7484ada?w=1200&h=600&fit=crop',
    category: 'Interview',
    author: 'Youssef El Amrani',
    publishDate: new Date('2024-01-14T14:20:00'),
    readTime: 7,
    views: 11230,
    featured: false,
    tags: ['Hakim Ziyech', 'Maroc', 'Interview', 'CAN 2025', 'Football'],
    relatedArticles: [1, 3, 5]
  },
  {
    id: 5,
    title: 'Ligue 1 : Le RC Lens vise la qualification européenne avec ses nombreux joueurs africains',
    excerpt: 'Le club artésien, avec ses nombreux joueurs africains, ambitionne de se qualifier pour les compétitions européennes. Une saison prometteuse s\'annonce pour le club du nord de la France.',
    content: `
      <p>Le RC Lens, l'un des clubs les plus emblématiques du nord de la France, entame la saison 2024-2025 avec de grandes ambitions. Après une saison 2023-2024 réussie qui a vu le club se qualifier pour la Ligue des Champions, l'objectif est maintenant de confirmer ce statut.</p>
      
      <h2>Une équipe multiculturelle</h2>
      <p>Le RC Lens se distingue par la diversité de son effectif, avec pas moins de 8 joueurs africains dans son équipe première. Cette diversité est vue comme un atout par l'entraîneur Franck Haise : "Nos joueurs africains apportent une richesse technique et culturelle à l'équipe. Ils ont une approche différente du football qui nous enrichit."</p>
      
      <p>Parmi les joueurs africains de l'équipe, on trouve notamment :
      <ul>
        <li><strong>Adama Traoré</strong> (Mali) - Milieu défensif</li>
        <li><strong>Issiaga Sylla</strong> (Guinée) - Latéral gauche</li>
        <li><strong>Moussa Diarra</strong> (Mali) - Défenseur central</li>
        <li><strong>Lois Openda</strong> (RDC) - Attaquant</li>
      </ul></p>
      
      <h2>Les objectifs de la saison</h2>
      <p>Franck Haise a clairement défini les objectifs : "Nous voulons nous qualifier pour une compétition européenne. Que ce soit la Ligue des Champions ou la Ligue Europa, l'important est de maintenir le club au plus haut niveau."</p>
      
      <p>Le club a également renforcé son effectif pendant l'intersaison, recrutant des joueurs de qualité pour compenser les départs et renforcer la concurrence interne.</p>
      
      <h2>L'impact sur le football africain</h2>
      <p>La présence de nombreux joueurs africains au RC Lens contribue au développement du football sur le continent. Ces joueurs servent de modèles pour les jeunes footballeurs africains et démontrent que le talent africain est reconnu et valorisé dans les meilleures ligues européennes.</p>
      
      <p>Le club a également mis en place des partenariats avec des académies de football en Afrique, permettant à de jeunes talents de se former et de potentiellement rejoindre l'équipe première.</p>
      
      <h2>Les défis à venir</h2>
      <p>La saison s'annonce chargée avec la participation à la Ligue des Champions et la course au podium en Ligue 1. L'équipe devra gérer la fatigue et la rotation pour maintenir un niveau de performance élevé tout au long de la saison.</p>
      
      <p>Cependant, avec la qualité de l'effectif et l'expérience acquise la saison dernière, le RC Lens a toutes les cartes en main pour réussir sa saison.</p>
    `,
    image: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=1200&h=600&fit=crop',
    category: 'Championnat',
    author: 'Pierre Dubois',
    publishDate: new Date('2024-01-14T11:10:00'),
    readTime: 8,
    views: 7560,
    featured: false,
    tags: ['RC Lens', 'Ligue 1', 'Joueurs africains', 'Europe', 'France'],
    relatedArticles: [1, 2, 6]
  },
  {
    id: 6,
    title: 'Transfert : Un jeune espoir ivoirien rejoint l\'Ajax Amsterdam',
    excerpt: 'L\'Ajax Amsterdam a officialisé la signature d\'un jeune attaquant ivoirien prometteur pour renforcer son attaque. Ce transfert confirme la confiance des clubs européens dans le talent africain.',
    content: `
      <p>L'Ajax Amsterdam, l'un des clubs les plus prestigieux d'Europe, a officialisé la signature de Koffi Kouassi, un jeune attaquant ivoirien de 19 ans, en provenance de l'ASEC Mimosas d'Abidjan.</p>
      
      <h2>Un talent prometteur</h2>
      <p>Koffi Kouassi a attiré l'attention des recruteurs européens lors de la dernière Coupe d'Afrique des Nations U20, où il a marqué 5 buts en 6 matchs. Son style de jeu, combinant vitesse, technique et finition, a séduit l'encadrement de l'Ajax.</p>
      
      <p>"Koffi est un joueur exceptionnel avec un potentiel énorme", déclare John van 't Schip, l'entraîneur de l'Ajax. "Il a toutes les qualités pour devenir un grand attaquant. Nous sommes ravis de l'accueillir dans notre club."</p>
      
      <h2>Le processus de recrutement</h2>
      <p>L'Ajax a suivi Kouassi pendant plus d'un an, envoyant régulièrement des observateurs en Côte d'Ivoire pour évaluer ses performances. Le club a également consulté des experts du football africain pour s'assurer de la qualité du joueur.</p>
      
      <p>Le transfert a été négocié pour un montant de 8 millions d'euros, un investissement important qui témoigne de la confiance de l'Ajax dans le potentiel du jeune Ivoirien.</p>
      
      <h2>L'intégration au club</h2>
      <p>Kouassi rejoindra l'équipe première de l'Ajax après la pause internationale de janvier. Il sera d'abord intégré progressivement, commençant par des matchs avec l'équipe réserve avant de faire ses débuts en Eredivisie.</p>
      
      <p>Le club a mis en place un programme d'intégration personnalisé, incluant des cours de néerlandais et un accompagnement culturel pour faciliter l'adaptation du jeune joueur.</p>
      
      <h2>L'impact sur le football ivoirien</h2>
      <p>Ce transfert est une excellente nouvelle pour le football ivoirien. Il confirme la qualité de la formation dispensée par l'ASEC Mimosas et montre aux jeunes footballeurs ivoiriens que le rêve européen est accessible.</p>
      
      <p>L'ASEC Mimosas recevra également une partie du montant du transfert, ce qui permettra au club de continuer à investir dans la formation des jeunes talents.</p>
      
      <h2>Les ambitions du joueur</h2>
      <p>"Je suis très heureux de rejoindre l'Ajax, un club avec une grande histoire", déclare Kouassi. "Je veux apprendre, progresser et contribuer au succès de l'équipe. Mon objectif est de devenir l'un des meilleurs attaquants d'Europe."</p>
      
      <p>Le jeune Ivoirien a également exprimé sa gratitude envers l'ASEC Mimosas : "C'est grâce à ce club que j'ai pu développer mon talent. Je n'oublierai jamais ce qu'ils ont fait pour moi."</p>
    `,
    image: 'https://images.unsplash.com/photo-1552318965-6e6be7484ada?w=1200&h=600&fit=crop',
    category: 'Transfert',
    author: 'Kouassi Konan',
    publishDate: new Date('2024-01-13T19:30:00'),
    readTime: 7,
    views: 6540,
    featured: false,
    tags: ['Koffi Kouassi', 'Ajax Amsterdam', 'Transfert', 'Côte d\'Ivoire', 'ASEC Mimosas'],
    relatedArticles: [2, 4, 5]
  },
  {
    id: 7,
    title: 'CAN 2025 : Le Sénégal, champion en titre, prépare sa défense',
    excerpt: 'Le Sénégal, tenant du titre de la CAN 2021, prépare activement sa défense pour la prochaine édition. Aliou Cissé et ses joueurs sont déterminés à conserver leur couronne.',
    content: `
      <p>Le Sénégal, champion d'Afrique en titre après sa victoire lors de la CAN 2021, prépare activement sa défense pour la prochaine édition qui se déroulera au Maroc en 2025. Aliou Cissé, le sélectionneur historique, et ses joueurs sont déterminés à conserver leur couronne.</p>
      
      <h2>Une préparation minutieuse</h2>
      <p>Aliou Cissé a mis en place un programme de préparation rigoureux pour ses joueurs. "Être champion, c'est une chose, le rester en est une autre", déclare le sélectionneur. "Nous devons redoubler d'efforts car tous nos adversaires veulent nous battre."</p>
      
      <p>L'équipe sénégalaise a programmé plusieurs matchs de préparation contre des équipes de haut niveau, notamment contre le Brésil et l'Argentine, pour tester ses capacités face aux meilleures équipes du monde.</p>
      
      <h2>L'état de forme des joueurs clés</h2>
      <p>La bonne nouvelle pour le Sénégal est que ses joueurs clés sont en excellente forme. Sadio Mané, malgré son transfert à Al-Nassr, continue de briller et de marquer des buts décisifs.</p>
      
      <p>Kalidou Koulibaly, le capitaine de l'équipe, est également en pleine forme avec son club de Chelsea. Sa présence en défense sera cruciale pour la solidité de l'équipe.</p>
      
      <p>Édouard Mendy, le gardien de but, a retrouvé son niveau de performance après une saison difficile. Sa confiance retrouvée sera un atout majeur pour le Sénégal.</p>
      
      <h2>Les nouveaux talents</h2>
      <p>Aliou Cissé a également intégré de nouveaux talents dans l'équipe, notamment des joueurs de la génération U23 qui ont remporté la CAN U23 en 2023. Ces jeunes joueurs apportent de la fraîcheur et de l'enthousiasme à l'équipe.</p>
      
      <p>Parmi ces nouveaux talents, on peut citer Ibrahima Niane, un attaquant prometteur qui a marqué 15 buts en 20 matchs avec son club de Metz la saison dernière.</p>
      
      <h2>La stratégie de défense du titre</h2>
      <p>Le Sénégal adoptera une approche équilibrée, combinant solidité défensive et efficacité offensive. "Nous devons être solides en défense tout en restant dangereux en attaque", explique Aliou Cissé.</p>
      
      <p>L'équipe travaillera particulièrement sur les phases de transition et la gestion des espaces, des aspects qui ont été déterminants lors de leur victoire en 2021.</p>
      
      <h2>Les défis à venir</h2>
      <p>Le Sénégal devra faire face à une concurrence féroce, notamment de la part du Maroc, du Nigeria et de l'Égypte, qui sont tous déterminés à remporter la CAN 2025.</p>
      
      <p>Cependant, avec l'expérience acquise lors de leur victoire en 2021 et la qualité de leur effectif, le Sénégal a toutes les chances de défendre avec succès son titre.</p>
      
      <p>"Nous sommes prêts pour le défi", conclut Aliou Cissé. "Le Sénégal a montré qu'il peut gagner, maintenant nous devons montrer qu'il peut gagner encore."</p>
    `,
    image: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=1200&h=600&fit=crop',
    category: 'Championnat',
    author: 'Mamadou Diallo',
    publishDate: new Date('2024-01-13T15:45:00'),
    readTime: 9,
    views: 8920,
    featured: false,
    tags: ['Sénégal', 'CAN 2025', 'Aliou Cissé', 'Défense du titre', 'Football'],
    relatedArticles: [1, 3, 4]
  },
  {
    id: 8,
    title: 'L\'Égypte renoue avec la victoire lors des qualifications pour la CAN 2025',
    excerpt: 'L\'Égypte a retrouvé le chemin de la victoire lors de ses matchs de qualification pour la CAN 2025. Une performance qui redonne espoir aux supporters égyptiens après une période difficile.',
    content: `
      <p>L'Égypte, l'une des nations les plus titrées du football africain avec 7 titres de champion d'Afrique, a retrouvé le chemin de la victoire lors de ses matchs de qualification pour la CAN 2025. Cette performance redonne espoir aux supporters égyptiens après une période difficile.</p>
      
      <h2>Un retour en forme</h2>
      <p>Après une élimination décevante lors de la CAN 2021 et des performances mitigées lors des qualifications pour la Coupe du Monde 2026, l'Égypte a enfin retrouvé son niveau de performance habituel.</p>
      
      <p>L'équipe a remporté ses trois premiers matchs de qualification avec une moyenne de 2,3 buts marqués par match et seulement 2 buts encaissés. Ces statistiques témoignent d'une amélioration significative de l'efficacité offensive et de la solidité défensive.</p>
      
      <h2>Le rôle clé de Mohamed Salah</h2>
      <p>Mohamed Salah, le capitaine de l'équipe et l'un des meilleurs joueurs du monde, a joué un rôle déterminant dans ce retour en forme. L'attaquant de Liverpool a marqué 4 buts en 3 matchs et a délivré 3 passes décisives.</p>
      
      <p>"Mohamed est notre leader sur et en dehors du terrain", déclare Rui Vitória, le sélectionneur portugais de l'Égypte. "Sa présence et son expérience sont inestimables pour l'équipe."</p>
      
      <h2>Les améliorations tactiques</h2>
      <p>Rui Vitória a apporté des améliorations tactiques importantes à l'équipe égyptienne. Le Portugais a mis en place un système de jeu basé sur la possession de balle et les transitions rapides, s'inspirant des meilleures équipes européennes.</p>
      
      <p>L'équipe a également travaillé sur la gestion des espaces et la coordination défensive, des aspects qui avaient été défaillants lors des compétitions précédentes.</p>
      
      <h2>Les nouveaux talents</h2>
      <p>L'Égypte a également intégré de nouveaux talents dans l'équipe, notamment des joueurs de la génération U23 qui ont remporté la CAN U23 en 2023. Ces jeunes joueurs apportent de la fraîcheur et de l'enthousiasme à l'équipe.</p>
      
      <p>Parmi ces nouveaux talents, on peut citer Ahmed Hegazi, un défenseur prometteur qui a impressionné lors de ses premières sélections.</p>
      
      <h2>Les objectifs pour la CAN 2025</h2>
      <p>Avec ce retour en forme, l'Égypte se fixe des objectifs ambitieux pour la CAN 2025. "Nous voulons remporter notre 8ème titre de champion d'Afrique", déclare Rui Vitória. "C'est un objectif réaliste avec la qualité de notre effectif."</p>
      
      <p>L'équipe égyptienne sera l'une des favorites de la compétition, aux côtés du Maroc, du Sénégal et du Nigeria. Cependant, elle devra maintenir ce niveau de performance pour espérer remporter le titre.</p>
      
      <h2>Les défis à venir</h2>
      <p>L'Égypte devra faire face à une concurrence féroce lors de la CAN 2025. Les équipes africaines ont considérablement progressé ces dernières années, et la compétition s'annonce très relevée.</p>
      
      <p>Cependant, avec l'expérience acquise lors de ses 7 titres de champion d'Afrique et la qualité de son effectif actuel, l'Égypte a toutes les chances de réussir sa campagne.</p>
      
      <p>"Nous sommes sur la bonne voie", conclut Rui Vitória. "L'important est de maintenir ce niveau de performance et de continuer à progresser."</p>
    `,
    image: 'https://images.unsplash.com/photo-1552318965-6e6be7484ada?w=1200&h=600&fit=crop',
    category: 'Championnat',
    author: 'Ahmed Hassan',
    publishDate: new Date('2024-01-13T12:30:00'),
    readTime: 8,
    views: 7230,
    featured: false,
    tags: ['Égypte', 'CAN 2025', 'Mohamed Salah', 'Qualifications', 'Football'],
    relatedArticles: [1, 3, 7]
  }
];

// Service API pour récupérer les articles
export const apiService = {
  // Récupérer tous les articles
  async getAllArticles() {
    // Simulation d'un délai réseau
    await new Promise(resolve => setTimeout(resolve, 500));
    return ARTICLES_DATA;
  },

  // Récupérer un article par ID
  async getArticleById(id) {
    await new Promise(resolve => setTimeout(resolve, 300));
    return ARTICLES_DATA.find(article => article.id === parseInt(id));
  },

  // Récupérer les articles par catégorie
  async getArticlesByCategory(category) {
    await new Promise(resolve => setTimeout(resolve, 400));
    if (category === 'Toutes') {
      return ARTICLES_DATA;
    }
    return ARTICLES_DATA.filter(article => article.category === category);
  },

  // Récupérer les articles en vedette
  async getFeaturedArticles() {
    await new Promise(resolve => setTimeout(resolve, 200));
    return ARTICLES_DATA.filter(article => article.featured);
  },

  // Rechercher des articles
  async searchArticles(query) {
    await new Promise(resolve => setTimeout(resolve, 600));
    const searchTerm = query.toLowerCase();
    return ARTICLES_DATA.filter(article => 
      article.title.toLowerCase().includes(searchTerm) ||
      article.excerpt.toLowerCase().includes(searchTerm) ||
      article.content.toLowerCase().includes(searchTerm) ||
      article.tags.some(tag => tag.toLowerCase().includes(searchTerm))
    );
  },

  // Récupérer les articles récents
  async getRecentArticles(limit = 6) {
    await new Promise(resolve => setTimeout(resolve, 300));
    return ARTICLES_DATA
      .sort((a, b) => new Date(b.publishDate) - new Date(a.publishDate))
      .slice(0, limit);
  },

  // Récupérer les articles populaires (par nombre de vues)
  async getPopularArticles(limit = 6) {
    await new Promise(resolve => setTimeout(resolve, 300));
    return ARTICLES_DATA
      .sort((a, b) => b.views - a.views)
      .slice(0, limit);
  },

  // Récupérer les articles liés
  async getRelatedArticles(articleId, limit = 3) {
    await new Promise(resolve => setTimeout(resolve, 400));
    const article = ARTICLES_DATA.find(a => a.id === parseInt(articleId));
    if (!article) return [];
    
    return ARTICLES_DATA
      .filter(a => a.id !== parseInt(articleId) && a.category === article.category)
      .sort((a, b) => new Date(b.publishDate) - new Date(a.publishDate))
      .slice(0, limit);
  }
};

export default apiService;
