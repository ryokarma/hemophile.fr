export default defineEventHandler(() => {
    return [
        {
            id: 1,
            name: 'Natation',
            category: 'Aquatique',
            recommendation: 'Vert',
            description: 'Excellent sport, renforce les articulations en apesanteur.'
        },
        {
            id: 2,
            name: 'Vélo',
            category: 'Plein air',
            recommendation: 'Orange',
            description: 'Bon pour le cardio, mais attention aux chutes. Port du casque et des protections requis.'
        },
        {
            id: 3,
            name: 'Rugby',
            category: 'Contact',
            recommendation: 'Rouge',
            description: 'Sport de contact violent, fortement déconseillé en raison des risques très élevés de saignements.'
        },
        {
            id: 4,
            name: 'Tai Chi & Yoga',
            category: 'Bien-être',
            recommendation: 'Vert',
            description: 'Idéal pour maintenir la souplesse et améliorer la proprioception dans le respect des articulations.'
        },
        {
            id: 5,
            name: 'Arts martiaux (Katas)',
            category: 'Combat',
            recommendation: 'Orange',
            description: 'La pratique des katas est possible, mais le combat sans protections appropriées est à éviter.'
        },
        {
            id: 6,
            name: 'Marche et Randonnée',
            category: 'Plein air',
            recommendation: 'Vert',
            description: 'Excellente activité pour renforcer la musculature des membres inférieurs et protéger les genoux et chevilles, sans choc.'
        },
        {
            id: 7,
            name: 'Tennis de table',
            category: 'Raquette',
            recommendation: 'Vert',
            description: 'Développe les réflexes et la coordination avec un risque de traumatisme ou de tension articulaire quasiment nul.'
        },
        {
            id: 8,
            name: 'Football',
            category: 'Sport collectif',
            recommendation: 'Orange',
            description: 'Risques modérés à élevés de chocs, de tacles et de torsions (chevilles/genoux). Pratique envisageable uniquement sous traitement prophylactique bien géré.'
        },
        {
            id: 9,
            name: 'Boxe et MMA',
            category: 'Combat',
            recommendation: 'Rouge',
            description: 'Risque majeur de traumatismes crâniens et de saignements internes graves dus aux coups directs. À proscrire.'
        },
        {
            id: 10,
            name: 'Golf',
            category: 'Plein air',
            recommendation: 'Vert',
            description: 'Activité très douce favorisant la marche régulière et la coordination, avec un très faible risque de blessure.'
        },
        {
            id: 11,
            name: 'Pilates',
            category: 'Bien-être',
            recommendation: 'Vert',
            description: 'Excellent pour le renforcement musculaire profond et la protection articulaire globale sans aucun impact.'
        },
        {
            id: 12,
            name: 'Tir à l\'arc',
            category: 'Précision',
            recommendation: 'Vert',
            description: 'Améliore la concentration et le gainage du haut du corps avec un risque de blessure quasiment nul.'
        },
        {
            id: 13,
            name: 'Aquagym',
            category: 'Aquatique',
            recommendation: 'Vert',
            description: 'Combine les bienfaits de l\'eau et de la résistance douce, parfait pour la rééducation ou les articulations fragiles.'
        },
        {
            id: 14,
            name: 'Aviron / Canoë',
            category: 'Nautique',
            recommendation: 'Vert',
            description: 'Renforce le dos et les épaules sans chocs. Attention cependant en cas d\'antécédents de saignements aux épaules ou aux coudes.'
        },
        {
            id: 15,
            name: 'Danse',
            category: 'Artistique',
            recommendation: 'Vert',
            description: 'Favorise la souplesse. Il est préférable de privilégier les styles sans sauts excessifs ni portés acrobatiques.'
        },
        {
            id: 16,
            name: 'Course à pied / Jogging',
            category: 'Athlétisme',
            recommendation: 'Orange',
            description: 'Les micro-chocs répétés peuvent fragiliser genoux et chevilles. À pratiquer sur sol souple avec de très bonnes chaussures.'
        },
        {
            id: 17,
            name: 'Tennis',
            category: 'Raquette',
            recommendation: 'Orange',
            description: 'Les changements de direction brusques peuvent peser sur les articulations. Sollicite également fortement le coude et l\'épaule.'
        },
        {
            id: 18,
            name: 'Basketball',
            category: 'Sport collectif',
            recommendation: 'Orange',
            description: 'Risque de torsions lors des sauts et de contacts avec les autres joueurs. Nécessite des chevillières et souvent une prophylaxie.'
        },
        {
            id: 19,
            name: 'Volley-ball',
            category: 'Sport collectif',
            recommendation: 'Orange',
            description: 'Nombreux sauts sollicitant les genoux et chevilles à la réception. Risque d\'entorses des doigts (chocs avec la balle).'
        },
        {
            id: 20,
            name: 'Équitation',
            category: 'Plein air',
            recommendation: 'Orange',
            description: 'Risque de chute pouvant entraîner des traumatismes. Le port de la bombe et d\'un gilet de protection dorsal est indispensable.'
        },
        {
            id: 21,
            name: 'Ski alpin',
            category: 'Hiver',
            recommendation: 'Orange',
            description: 'Vitesse et risque de chutes ou de torsions graves (notamment les genoux). Pratique conseillée uniquement avec une bonne préparation musculaire.'
        },
        {
            id: 22,
            name: 'Roller / Patinage',
            category: 'Glisse',
            recommendation: 'Orange',
            description: 'Risque important de chutes sur des surfaces dures. Port de protections complètes (casque, genouillères, protège-poignets) obligatoire.'
        },
        {
            id: 23,
            name: 'Escalade',
            category: 'Plein air',
            recommendation: 'Orange',
            description: 'Excellent gainage, mais le risque de choc contre la paroi ou de tension extrême sur les doigts/épaules nécessite d\'être vigilant.'
        },
        {
            id: 24,
            name: 'Escrime',
            category: 'Combat',
            recommendation: 'Orange',
            description: 'Pratique encadrée avec protections, mais les fentes répétées et asymétriques sollicitent fortement les genoux et les hanches.'
        },
        {
            id: 25,
            name: 'Hockey sur glace',
            category: 'Sport collectif',
            recommendation: 'Rouge',
            description: 'Sport très rapide avec contacts violents fréquents (charges contre la balustrade, palet, crosse). Fortement déconseillé.'
        },
        {
            id: 26,
            name: 'Handball',
            category: 'Sport collectif',
            recommendation: 'Rouge',
            description: 'Contacts rugueux très fréquents, fautes en plein saut et chutes lourdes. Risque de saignements articulaires trop important.'
        },
        {
            id: 27,
            name: 'Judo / Lutte',
            category: 'Combat',
            recommendation: 'Rouge',
            description: 'Les prises, projections au sol et clés articulaires présentent un danger direct de traumatismes graves et d\'hémarthroses.'
        },
        {
            id: 28,
            name: 'Haltérophilie (charges lourdes)',
            category: 'Force',
            recommendation: 'Rouge',
            description: 'Le soulèvement de charges maximales exerce une pression extrême et brutale sur les articulations (genoux, dos). À éviter.'
        },
        {
            id: 29,
            name: 'Motocross / VTT de descente',
            category: 'Mécanique',
            recommendation: 'Rouge',
            description: 'Chocs constants, vibrations intenses et risque majeur de chutes à haute vélocité avec de graves lésions.'
        },
        {
            id: 30,
            name: 'Plongeon',
            category: 'Aquatique',
            recommendation: 'Rouge',
            description: 'L\'impact à grande vitesse à la surface de l\'eau peut causer des traumatismes importants (chocs, tensions musculaires).'
        },
        {
            id: 31,
            name: 'Gymnastique artistique',
            category: 'Acrobatique',
            recommendation: 'Rouge',
            description: 'Impacts lourds à la réception des sauts et tensions extrêmes sur les poignets, coudes et chevilles. À éviter.'
        },
        {
            id: 32,
            name: 'Badminton',
            category: 'Raquette',
            recommendation: 'Orange',
            description: 'Sollicite fortement les chevilles et les genoux (fentes, sauts, changements d\'appuis rapides). Bon échauffement indispensable.'
        },
        {
            id: 33,
            name: 'Stand Up Paddle (SUP)',
            category: 'Nautique',
            recommendation: 'Vert',
            description: 'Excellente activité pour le gainage et l\'équilibre (proprioception) sans aucun impact sur les articulations.'
        },
        {
            id: 34,
            name: 'Surf',
            category: 'Nautique',
            recommendation: 'Orange',
            description: 'Risque de chocs avec la planche ou le fond marin. Demande une bonne condition physique. Pratique sur petites vagues conseillée.'
        },
        {
            id: 35,
            name: 'Voile',
            category: 'Nautique',
            recommendation: 'Vert',
            description: 'Sport doux dans l\'ensemble. Il faut cependant rester vigilant lors des manœuvres pour éviter les chocs (bôme, winch).'
        },
        {
            id: 36,
            name: 'Pétanque / Boules',
            category: 'Précision',
            recommendation: 'Vert',
            description: 'Activité douce, conviviale et sans danger, idéale pour maintenir une mobilité légère.'
        },
        {
            id: 37,
            name: 'Bowling',
            category: 'Précision',
            recommendation: 'Vert',
            description: 'Très peu de risques, mais attention au choix d\'une boule adaptée à sa force pour ne pas surmener le poignet et le coude.'
        },
        {
            id: 38,
            name: 'Karaté / Taekwondo (Combat libre)',
            category: 'Combat',
            recommendation: 'Rouge',
            description: 'Les coups directs (coups de pied, poings) entraînent un risque majeur de saignements musculaires et articulaires.'
        },
        {
            id: 39,
            name: 'Billard',
            category: 'Précision',
            recommendation: 'Vert',
            description: 'Aucune contrainte physique majeure, permet de travailler la concentration en toute sécurité.'
        },
        {
            id: 40,
            name: 'Ski de fond',
            category: 'Hiver',
            recommendation: 'Vert',
            description: 'Mouvement glissé sans chocs. Excellent pour le système cardiovasculaire et le renforcement global en douceur.'
        },
        {
            id: 41,
            name: 'Raquettes à neige',
            category: 'Hiver',
            recommendation: 'Vert',
            description: 'Alternative douce au ski, permettant de faire travailler le cœur et les jambes sans traumatismes articulaires.'
        },
        {
            id: 42,
            name: 'Alpinisme',
            category: 'Plein air',
            recommendation: 'Rouge',
            description: 'Risque de chutes graves, froid extrême (mauvais pour la coagulation) et éloignement des centres de soins en cas d\'urgence.'
        },
        {
            id: 43,
            name: 'Parachutisme',
            category: 'Aérien',
            recommendation: 'Rouge',
            description: 'L\'impact à l\'atterrissage, même bien maîtrisé, est un choc trop violent pour les chevilles, genoux et la colonne vertébrale.'
        },
        {
            id: 44,
            name: 'Water-polo',
            category: 'Sport collectif',
            recommendation: 'Rouge',
            description: 'Malgré l\'environnement aquatique, les contacts sont rudes (coups de pied sous l\'eau, accrochages). Trop risqué.'
        },
        {
            id: 45,
            name: 'Squash',
            category: 'Raquette',
            recommendation: 'Rouge',
            description: 'Démarrages explosifs, arrêts brusques et changements de direction constants. Très traumatisant pour les membres inférieurs.'
        },
        {
            id: 46,
            name: 'Gymnastique douce / Stretching',
            category: 'Bien-être',
            recommendation: 'Vert',
            description: 'Parfait pour entretenir l\'élasticité des muscles et l\'amplitude articulaire, prévenant ainsi les blessures au quotidien.'
        },
        {
            id: 47,
            name: 'Athlétisme (Lancers)',
            category: 'Athlétisme',
            recommendation: 'Orange',
            description: 'Les lancers (poids, javelot) exercent une force asymétrique et brutale sur l\'épaule et le coude. Prudence requise.'
        },
        {
            id: 48,
            name: 'BMX',
            category: 'Mécanique',
            recommendation: 'Rouge',
            description: 'Chutes très fréquentes sur surface dure, sauts et impacts importants à la réception. Les risques de saignements sont trop élevés.'
        },
        {
            id: 49,
            name: 'Kitesurf',
            category: 'Nautique',
            recommendation: 'Rouge',
            description: 'Traction très forte sur le dos/épaules et réceptions de sauts parfois violentes sur l\'eau. Trop contraignant.'
        },
        {
            id: 50,
            name: 'Plongée sous-marine',
            category: 'Aquatique',
            recommendation: 'Orange',
            description: 'Pas de chocs, mais le port du matériel lourd hors de l\'eau nécessite de faire attention. Nécessite un avis médical préalable.'
        },
        {
            id: 51,
            name: 'Natation synchronisée',
            category: 'Aquatique',
            recommendation: 'Vert',
            description: 'Combine l\'apesanteur de l\'eau avec un excellent travail de souplesse et de cardio, sans impacts néfastes.'
        },
        {
            id: 52,
            name: 'Zumba / Fitness dansé',
            category: 'Bien-être',
            recommendation: 'Orange',
            description: 'Excellent pour le cardio, mais attention aux petits sauts répétés et aux torsions des genoux/chevilles. Choisir de bonnes chaussures.'
        },
        {
            id: 53,
            name: 'Capoeira',
            category: 'Combat / Artistique',
            recommendation: 'Orange',
            description: 'Mouvements fluides sans contact direct en théorie, mais les acrobaties sollicitent beaucoup les articulations. À pratiquer avec modération.'
        },
        {
            id: 54,
            name: 'Ultimate Frisbee',
            category: 'Sport collectif',
            recommendation: 'Orange',
            description: 'Jeu sans contact volontaire, mais les sprints, sauts et réceptions brutales requièrent des chevilles solides et parfois une prophylaxie.'
        },
        {
            id: 55,
            name: 'Baseball / Softball',
            category: 'Sport collectif',
            recommendation: 'Orange',
            description: 'Frappe violente (sollicite les coudes/épaules) et sprints courts. Risque de chocs avec la balle. Équipement de protection nécessaire.'
        },
        {
            id: 56,
            name: 'Cheerleading',
            category: 'Acrobatique',
            recommendation: 'Rouge',
            description: 'Les portés, sauts et pyramides exposent à un risque élevé de chutes lourdes et de traumatismes articulaires.'
        },
        {
            id: 57,
            name: 'Trampoline',
            category: 'Acrobatique',
            recommendation: 'Rouge',
            description: 'Les forces exercées lors des rebonds et des réceptions déséquilibrées sont extrêmement dangereuses pour les genoux, chevilles et le dos.'
        },
        {
            id: 58,
            name: 'Marche nordique',
            category: 'Plein air',
            recommendation: 'Vert',
            description: 'L\'utilisation des bâtons propulse le corps et décharge de 30% le poids sur les membres inférieurs. Fortement recommandée.'
        },
        {
            id: 59,
            name: 'E-sport (Jeux vidéo)',
            category: 'Sédentaire',
            recommendation: 'Vert',
            description: 'Aucun risque de choc. Attention toutefois à la sédentarité : il faut l\'associer à une activité physique réelle pour protéger les articulations.'
        },
        {
            id: 60,
            name: 'Athlétisme (Sauts en longueur/hauteur)',
            category: 'Athlétisme',
            recommendation: 'Rouge',
            description: 'L\'impact asymétrique extrêmement violent sur la jambe d\'appel crée un risque massif d\'hémarthrose (saignement dans l\'articulation).'
        },
        {
            id: 61,
            name: 'Boccia',
            category: 'Précision',
            recommendation: 'Vert',
            description: 'Sport paralympingue d\'une grande douceur. Totalement sûr, idéal pour les patients ayant des séquelles articulaires importantes.'
        },
        {
            id: 62,
            name: 'Polo',
            category: 'Équestre',
            recommendation: 'Rouge',
            description: 'Combine les risques de l\'équitation avec des chocs violents possibles (maillets, chevaux). Risque traumatique beaucoup trop élevé.'
        },
        {
            id: 63,
            name: 'Ski nautique / Wakeboard',
            category: 'Nautique',
            recommendation: 'Rouge',
            description: 'Traction extrême sur les épaules et les coudes, et les chutes à haute vitesse sur l\'eau agissent comme des chocs sur du béton.'
        },
        {
            id: 64,
            name: 'Spéléologie',
            category: 'Plein air',
            recommendation: 'Rouge',
            description: 'Risque élevé de chocs contre la roche. Surtout, l\'évacuation médicale d\'urgence en cas de saignement interne y est très complexe.'
        },
        {
            id: 65,
            name: 'Padel',
            category: 'Raquette',
            recommendation: 'Orange',
            description: 'Moins puissant que le tennis, mais les changements de direction incessants et les blocages sollicitent rudement les genoux et chevilles.'
        },
        {
            id: 66,
            name: 'Fléchettes',
            category: 'Précision',
            recommendation: 'Vert',
            description: 'Aucun impact, aucune tension articulaire majeure. Activité de loisir parfaitement sûre.'
        },
        {
            id: 67,
            name: 'Curling',
            category: 'Hiver',
            recommendation: 'Vert',
            description: 'Mouvements de glisse contrôlés et balayage dynamique mais sans choc. Très bonne alternative aux sports d\'hiver risqués.'
        },
        {
            id: 68,
            name: 'Patinage artistique',
            category: 'Glisse',
            recommendation: 'Orange',
            description: 'Les sauts génèrent des impacts lourds à la réception. Réservé aux patients avec d\'excellentes chevilles et sous prophylaxie stricte.'
        },
        {
            id: 69,
            name: 'Luge / Bobsleigh',
            category: 'Hiver',
            recommendation: 'Rouge',
            description: 'Vibrations extrêmes, force centrifuge et risque de retournement ou de collision grave. Fortement déconseillé.'
        },
        {
            id: 70,
            name: 'VTT (Randonnée sur chemin)',
            category: 'Plein air',
            recommendation: 'Orange',
            description: 'Plus risqué que le vélo sur route à cause des irrégularités du terrain (chutes, secousses). Casque et gants renforcés obligatoires.'
        },
        {
            id: 71,
            name: 'Canyoning',
            category: 'Plein air',
            recommendation: 'Rouge',
            description: 'Sauts de plusieurs mètres, glissades sur la roche et chocs thermiques. Les risques de traumatismes sont trop nombreux.'
        },
        {
            id: 72,
            name: 'Pickleball',
            category: 'Raquette',
            recommendation: 'Vert',
            description: 'Excellente alternative au tennis : terrain plus petit, raquette légère, mouvements moins brusques. Parfait pour le cardio en douceur.'
        },
        {
            id: 73,
            name: 'Gymnastique rythmique (GRS)',
            category: 'Artistique',
            recommendation: 'Orange',
            description: 'Moins d\'impacts que la gym artistique, mais les étirements extrêmes peuvent causer des micro-saignements musculaires.'
        },
        {
            id: 74,
            name: 'Triathlon',
            category: 'Multisport',
            recommendation: 'Orange',
            description: 'La natation et le vélo sont excellents, mais la partie course à pied exige des articulations saines. Demande un suivi hématologique de près.'
        },
        {
            id: 75,
            name: 'Biathlon',
            category: 'Hiver',
            recommendation: 'Vert',
            description: 'Associe le ski de fond (excellent pour les articulations) au tir. Sport complet et très sûr pour l\'appareil locomoteur.'
        },
        {
            id: 76,
            name: 'Course d\'orientation',
            category: 'Plein air',
            recommendation: 'Orange',
            description: 'La course en forêt sur terrain accidenté (racines, trous) expose particulièrement au risque d\'entorses et d\'hémarthroses de la cheville.'
        },
        {
            id: 77,
            name: 'Tir à la corde',
            category: 'Force',
            recommendation: 'Rouge',
            description: 'Tensions isométriques brutales et imprévisibles, extrêmement dangereuses pour les coudes, les épaules et le dos.'
        },
        {
            id: 78,
            name: 'Krav Maga / Self-défense',
            category: 'Combat',
            recommendation: 'Rouge',
            description: 'Frappes directes, clés de bras et torsions articulaires font partie intégrante de la discipline. Danger immédiat de saignement.'
        },
        {
            id: 79,
            name: 'Aïkido',
            category: 'Combat',
            recommendation: 'Rouge',
            description: 'Malgré sa philosophie défensive, les clés articulaires répétées (poignets, coudes) et les chutes posent un risque trop élevé d\'hémarthrose.'
        },
        {
            id: 80,
            name: 'Aquabike',
            category: 'Aquatique',
            recommendation: 'Vert',
            description: 'L\'un des meilleurs sports possibles : cardio intense, renforcement musculaire puissant, mais avec zéro impact grâce à l\'eau.'
        },
        {
            id: 81,
            name: 'Marche athlétique',
            category: 'Athlétisme',
            recommendation: 'Vert',
            description: 'Garde toujours un pied au sol, supprimant ainsi la phase de vol et l\'impact de la course à pied. Excellent pour le cœur et les jambes.'
        },
        {
            id: 82,
            name: 'Saut à l\'élastique',
            category: 'Extrême',
            recommendation: 'Rouge',
            description: 'Le rebond crée une traction d\'une violence extrême sur la colonne vertébrale, les genoux et les chevilles. À proscrire.'
        },
        {
            id: 83,
            name: 'Parapente',
            category: 'Aérien',
            recommendation: 'Orange',
            description: 'Le vol est doux, mais les phases de décollage et surtout d\'atterrissage peuvent causer des torsions graves si elles sont mal maîtrisées.'
        },
        {
            id: 84,
            name: 'Roller derby',
            category: 'Contact',
            recommendation: 'Rouge',
            description: 'Chutes sur parquet, blocages corporels volontaires à grande vitesse. Les hématomes et saignements internes y sont inévitables.'
        },
        {
            id: 85,
            name: 'Snorkeling (Palmes-Masque-Tuba)',
            category: 'Aquatique',
            recommendation: 'Vert',
            description: 'Flottaison apaisante, effort modéré et régulier. Aucune contrainte articulaire, idéal en vacances.'
        },
        {
            id: 86,
            name: 'Pole dance / Cerceau aérien',
            category: 'Artistique',
            recommendation: 'Orange',
            description: 'Nécessite une grande force. Les frictions provoquent souvent des hématomes de surface. À pratiquer de façon très mesurée.'
        },
        {
            id: 87,
            name: 'CrossFit',
            category: 'Force / Cardio',
            recommendation: 'Rouge',
            description: 'Soulèvements de charges lourdes combinés à une très haute intensité d\'exécution. Pire scénario pour déclencher des hémarthroses.'
        },
        {
            id: 88,
            name: 'Slackline',
            category: 'Équilibre',
            recommendation: 'Orange',
            description: 'Remarquable pour la proprioception (renforce les chevilles), mais le risque de chute déséquilibrée requiert de tendre la sangle très bas.'
        },
        {
            id: 89,
            name: 'Gymnastique sur chaise',
            category: 'Bien-être',
            recommendation: 'Vert',
            description: 'Parfaitement adaptée pour les patients vieillissants ou souffrant d\'arthropathie hémophilique sévère, pour maintenir la mobilité.'
        },
        {
            id: 90,
            name: 'Karting',
            category: 'Mécanique',
            recommendation: 'Orange',
            description: 'Pas d\'efforts articulaires intenses, mais les fortes vibrations et le risque de "coup du lapin" lors des accrochages invitent à la prudence.'
        },
        {
            id: 91,
            name: 'Lancer de frisbee (loisir)',
            category: 'Plein air',
            recommendation: 'Vert',
            description: 'Jeu modéré, sans contact. Aide à maintenir la mobilité des bras et des épaules en douceur.'
        },
        {
            id: 92,
            name: 'Tchoukball',
            category: 'Sport collectif',
            recommendation: 'Orange',
            description: 'Conçu spécifiquement sans contact ni interception, ce qui le rend plus sûr que le hand, mais les sauts pour tirer restent traumatisants.'
        },
        {
            id: 93,
            name: 'Kin-ball',
            category: 'Sport collectif',
            recommendation: 'Orange',
            description: 'Esprit coopératif avec un ballon géant léger. Les glissades au sol pour rattraper la balle peuvent causer de petits hématomes (genouillères utiles).'
        },
        {
            id: 94,
            name: 'Sauvetage sportif',
            category: 'Aquatique',
            recommendation: 'Orange',
            description: 'La partie nage est excellente, mais le remorquage de mannequins lourds peut créer de fortes tensions dans les épaules et le dos.'
        },
        {
            id: 95,
            name: 'Rafting',
            category: 'Nautique',
            recommendation: 'Orange',
            description: 'Secousses intenses et risque de percuter les rochers ou les autres passagers avec sa pagaie. Gilets et casques de rigueur.'
        },
        {
            id: 96,
            name: 'Skate-board',
            category: 'Glisse',
            recommendation: 'Rouge',
            description: 'Les chutes répétées sur le béton et l\'impact constant des sauts (tricks) sur la planche détruisent à petit feu les chevilles et les genoux.'
        },
        {
            id: 97,
            name: 'Trottinette (loisir)',
            category: 'Glisse',
            recommendation: 'Orange',
            description: 'Déplacement urbain pratique mais exposant aux chutes sur le bitume. Casque et vigilance aux irrégularités du sol indispensables.'
        },
        {
            id: 98,
            name: 'Via Ferrata',
            category: 'Plein air',
            recommendation: 'Orange',
            description: 'Moins exigeante que l\'escalade pure, mais les risques de chutes (même amorties par la longe) et de chocs contre le rocher restent présents.'
        },
        {
            id: 99,
            name: 'Yoga prénatal / adapté',
            category: 'Bien-être',
            recommendation: 'Vert',
            description: 'Méthodes de yoga extrêmement douces, sans postures en force ni inversions, idéales pour se détendre sans le moindre danger.'
        },
        {
            id: 100,
            name: 'Tai Chi Chuan (Armes)',
            category: 'Bien-être',
            recommendation: 'Vert',
            description: 'L\'utilisation d\'épées ou d\'éventails dans cette pratique lente renforce les muscles profonds de manière très sûre et poétique.'
        },
        {
            id: 101,
            name: 'Marche aquatique (Longe-côte)',
            category: 'Aquatique',
            recommendation: 'Vert',
            description: 'La résistance de l\'eau permet un excellent renforcement musculaire sans aucun choc pour les articulations. Fortement recommandé.'
        },
        {
            id: 102,
            name: 'Qigong (Chi Kung)',
            category: 'Bien-être',
            recommendation: 'Vert',
            description: 'Gymnastique traditionnelle chinoise basée sur la lenteur et la respiration. Zéro impact, parfait pour la souplesse et l\'équilibre.'
        },
        {
            id: 103,
            name: 'Tir sportif (Pistolet / Carabine)',
            category: 'Précision',
            recommendation: 'Vert',
            description: 'Aucune contrainte physique ou articulaire majeure, si ce n\'est le maintien de la posture. Totalement sûr.'
        },
        {
            id: 104,
            name: 'Jujitsu brésilien (BJJ) / Grappling',
            category: 'Combat',
            recommendation: 'Rouge',
            description: 'Combat au sol basé sur des clés articulaires (bras, genoux, chevilles) et des étranglements. Risque d\'hémarthrose quasi certain.'
        },
        {
            id: 105,
            name: 'Parkour / Freerun',
            category: 'Acrobatique',
            recommendation: 'Rouge',
            description: 'Sauts dans le vide et réceptions violentes sur des surfaces dures (béton). Impact destructeur pour le cartilage et les os. À proscrire.'
        },
        {
            id: 106,
            name: 'Escalade de bloc (Bouldering)',
            category: 'Plein air / Indoor',
            recommendation: 'Rouge',
            description: 'Contrairement à l\'escalade encordée, le bloc implique des chutes fréquentes sur les tapis, créant une forte compression des genoux et chevilles.'
        },
        {
            id: 107,
            name: 'Football américain / Rugby à XIII',
            category: 'Sport collectif',
            recommendation: 'Rouge',
            description: 'Impacts de très haute intensité, plaquages violents et écrasements. Les risques de traumatismes internes sont extrêmes.'
        },
        {
            id: 108,
            name: 'Danses de salon / Tango',
            category: 'Artistique',
            recommendation: 'Vert',
            description: 'Mouvements fluides, glissés et contrôlés. Améliore la proprioception et la posture sans chocs articulaires.'
        },
        {
            id: 109,
            name: 'Breakdance / Hip-hop',
            category: 'Artistique',
            recommendation: 'Rouge',
            description: 'Rotations sur la tête, chutes volontaires (drops) et hyper-sollicitation des poignets et des épaules. Risque d\'hématomes très élevé.'
        },
        {
            id: 110,
            name: 'Danse classique',
            category: 'Artistique',
            recommendation: 'Orange',
            description: 'Micro-traumatismes fréquents aux pieds/chevilles et tensions extrêmes sur les tendons. Nécessite une excellente prophylaxie.'
        },
        {
            id: 111,
            name: 'Step / Aérobic',
            category: 'Cardio',
            recommendation: 'Orange',
            description: 'Excellente dépense énergétique, mais les montées/descentes et sauts répétés sur le step peuvent fragiliser les genoux à la longue.'
        },
        {
            id: 112,
            name: 'Fitball (Gym avec gros ballon)',
            category: 'Bien-être',
            recommendation: 'Vert',
            description: 'Travail de gainage profond en instabilité mais sur une surface très molle. Sécuritaire et excellent pour le dos.'
        },
        {
            id: 113,
            name: 'Street workout (Calisthenics)',
            category: 'Force',
            recommendation: 'Orange',
            description: 'Utilisation du poids de corps (tractions, dips). Pas d\'impacts, mais des tensions colossales sur les tendons et les coudes/épaules.'
        },
        {
            id: 114,
            name: 'Nage avec palmes',
            category: 'Aquatique',
            recommendation: 'Vert',
            description: 'Mouvement fluide et continu qui renforce puissamment les jambes tout en préservant entièrement les articulations.'
        },
        {
            id: 115,
            name: 'Apnée (Freediving)',
            category: 'Aquatique',
            recommendation: 'Orange',
            description: 'Pas de chocs, mais les variations de pression nécessitent un avis hématologique et ORL préalable strict.'
        },
        {
            id: 116,
            name: 'Motomarine (Jet-ski)',
            category: 'Nautique',
            recommendation: 'Orange',
            description: 'Les rebonds violents sur les vagues transmettent des chocs directement dans la colonne vertébrale et les genoux.'
        },
        {
            id: 117,
            name: 'Char à voile',
            category: 'Plein air',
            recommendation: 'Orange',
            description: 'Sensation de vitesse agréable, mais les vibrations sur le sable dur et le risque de basculement imposent de porter un casque.'
        },
        {
            id: 118,
            name: 'ULM / Planeur (Vol à voile)',
            category: 'Aérien',
            recommendation: 'Vert',
            description: 'Activité de pilotage assise, sans aucun impact physique. Parfaitement compatible avec l\'hémophilie.'
        },
        {
            id: 119,
            name: 'Deltaplane',
            category: 'Aérien',
            recommendation: 'Orange',
            description: 'Le vol est calme, mais la phase d\'atterrissage nécessite d\'absorber l\'impact avec les jambes, ce qui sollicite les genoux.'
        },
        {
            id: 120,
            name: 'Bodyboard',
            category: 'Nautique',
            recommendation: 'Orange',
            description: 'Moins risqué que le surf car pratiqué allongé, mais l\'impact des vagues (surtout dans les rouleaux près du bord) peut être rude.'
        },
        {
            id: 121,
            name: 'Skimboard',
            category: 'Glisse',
            recommendation: 'Rouge',
            description: 'Lancer sa planche sur une fine pellicule d\'eau et sauter dessus : le risque de glissade incontrôlée et de grand écart brutal est trop fort.'
        },
        {
            id: 122,
            name: 'Cricket',
            category: 'Sport collectif',
            recommendation: 'Orange',
            description: 'Sprints soudains et risque d\'impact avec une balle très dure. Port de protections rigides indispensable (jambières, casque).'
        },
        {
            id: 123,
            name: 'Croquet',
            category: 'Précision',
            recommendation: 'Vert',
            description: 'Jeu de plein air très tranquille favorisant une marche lente. Aucun risque identifié.'
        },
        {
            id: 124,
            name: 'Crosse (Lacrosse)',
            category: 'Sport collectif',
            recommendation: 'Rouge',
            description: 'Sport de contact très rapide. Les coups de crosse sur les bras et les mises en échec sont fréquents et dangereux.'
        },
        {
            id: 125,
            name: 'Balle au prisonnier (Dodgeball)',
            category: 'Sport collectif',
            recommendation: 'Orange',
            description: 'Changements de direction fulgurants pour esquiver (risque d\'entorse) et impacts des balles pouvant causer des ecchymoses.'
        },
        {
            id: 126,
            name: 'Pêche sportive',
            category: 'Plein air',
            recommendation: 'Vert',
            description: 'Activité relaxante. Seule précaution : attention aux glissades sur les rochers humides en bord de rivière.'
        },
        {
            id: 127,
            name: 'Polo à vélo',
            category: 'Équipe / Mécanique',
            recommendation: 'Rouge',
            description: 'Risque de chutes à vélo combiné aux coups de maillet et aux collisions entre joueurs. Fort risque traumatique.'
        },
        {
            id: 128,
            name: 'Kendo',
            category: 'Combat',
            recommendation: 'Rouge',
            description: 'Même avec une armure, la violence des frappes répétées avec le sabre en bambou (shinai) peut causer des hématomes profonds.'
        },
        {
            id: 129,
            name: 'Floorball',
            category: 'Sport collectif',
            recommendation: 'Orange',
            description: 'Alternative en salle au hockey sur glace (sans patins). Moins de contacts, mais les arrêts brusques pèsent sur les chevilles.'
        },
        {
            id: 130,
            name: 'Rink hockey (Hockey en patins à roulettes)',
            category: 'Sport collectif',
            recommendation: 'Rouge',
            description: 'Vitesse élevée, chutes fréquentes sur un sol dur (parquet/béton) et tirs puissants. Trop traumatisant pour les articulations.'
        },
        {
            id: 131,
            name: 'Kayak-polo',
            category: 'Nautique',
            recommendation: 'Orange',
            description: 'Sollicite fortement le tronc et les épaules. Risque de collisions entre les embarcations et de coups de pagaie accidentels.'
        },
        {
            id: 132,
            name: 'Plongeon de haut vol (Cliff diving)',
            category: 'Extrême',
            recommendation: 'Rouge',
            description: 'L\'impact à la surface de l\'eau depuis une grande hauteur équivaut à percuter un mur. Décélération mortelle pour les articulations.'
        },
        {
            id: 133,
            name: 'Alpinisme sur glace (Cascade de glace)',
            category: 'Plein air',
            recommendation: 'Rouge',
            description: 'Chutes de blocs de glace, froid extrême (ralentit la coagulation) et frappes violentes des piolets générant des vibrations intenses.'
        },
        {
            id: 134,
            name: 'Lancer de hache (Loisir)',
            category: 'Précision',
            recommendation: 'Orange',
            description: 'Pas d\'impact, mais le mouvement explosif et répété peut déclencher des saignements musculaires ou articulaires à l\'épaule/coude.'
        },
        {
            id: 135,
            name: 'Sepak Takraw',
            category: 'Acrobatique / Équipe',
            recommendation: 'Rouge',
            description: 'Volleyball au pied requérant des acrobaties extrêmes (retournés, grands écarts en l\'air). Impact désastreux à la réception.'
        },
        {
            id: 136,
            name: 'Pelote basque',
            category: 'Raquette / Main nue',
            recommendation: 'Orange',
            description: 'Changements d\'appuis très violents. À main nue, les frappes répétés peuvent créer des hématomes sévères aux paumes.'
        },
        {
            id: 137,
            name: 'Balle au tambourin',
            category: 'Sport collectif',
            recommendation: 'Orange',
            description: 'Sprints secs et frappes puissantes. Risque de lésions tendineuses ou musculaires à l\'avant-bras en cas de mauvaise technique.'
        },
        {
            id: 138,
            name: 'Twirling bâton',
            category: 'Artistique',
            recommendation: 'Vert',
            description: 'Activité combinant danse, gymnastique douce et maniement de bâton. Faible risque (attention aux doigts lors des lancers ratés).'
        },
        {
            id: 139,
            name: 'Claquettes (Tap dance)',
            category: 'Artistique',
            recommendation: 'Orange',
            description: 'Les frappes répétées des pieds au sol créent des ondes de choc (micro-traumatismes) qui remontent dans les chevilles et les genoux.'
        },
        {
            id: 140,
            name: 'Gymnastique sur trampoline (Mini-tramp)',
            category: 'Acrobatique',
            recommendation: 'Rouge',
            description: 'Les compressions articulaires au moment de la phase de rebond sont trop fortes, tout comme le risque de mauvaise réception.'
        },
        {
            id: 141,
            name: 'Danse contemporaine / Modern Jazz',
            category: 'Artistique',
            recommendation: 'Orange',
            description: 'Beaucoup de passages au sol (floorwork) qui peuvent causer des hématomes aux genoux. Le port de genouillères souples est recommandé.'
        },
        {
            id: 142,
            name: 'Paddle tennis',
            category: 'Raquette',
            recommendation: 'Orange',
            description: 'Plus petit que le tennis mais avec des arrêts/reprises très explosifs. Les articulations des membres inférieurs sont très sollicitées.'
        },
        {
            id: 143,
            name: 'Bungee fitness',
            category: 'Cardio',
            recommendation: 'Orange',
            description: 'Le harnais élastique allège le poids, mais les sauts et les réceptions asymétriques demandent une bonne proprioception pour éviter les torsions.'
        },
        {
            id: 144,
            name: 'Snowboard',
            category: 'Hiver',
            recommendation: 'Orange',
            description: 'Nombreuses chutes sur les genoux, les poignets ou le coccyx. Port de protections (casque, protège-poignets, short rembourré) obligatoire.'
        },
        {
            id: 145,
            name: 'BMX (Course sur piste / Race)',
            category: 'Mécanique',
            recommendation: 'Rouge',
            description: 'Sprints hyper-explosifs et sauts de bosses avec un énorme risque d\'enchevêtrement entre vélos et de lourdes chutes.'
        },
        {
            id: 146,
            name: 'VTT (Cross-country)',
            category: 'Plein air',
            recommendation: 'Orange',
            description: 'Moins extrême que la descente, mais l\'effort cardio est intense et le risque de chute sur terrain irrégulier nécessite un bon équipement.'
        },
        {
            id: 147,
            name: 'Polo aquatique (Water-polo) - Version Loisir',
            category: 'Aquatique',
            recommendation: 'Orange',
            description: 'Si pratiqué strictement sans contact (entre amis), l\'eau amortit les mouvements. Mais en club, cela reste déconseillé (Rouge).'
        },
        {
            id: 148,
            name: 'Hurling',
            category: 'Sport collectif',
            recommendation: 'Rouge',
            description: 'Sport irlandais avec crosse, considéré comme le plus rapide sur gazon. Chocs extrêmement violents et blessures fréquentes.'
        },
        {
            id: 149,
            name: 'Kitebuggy (Char à cerf-volant)',
            category: 'Plein air',
            recommendation: 'Orange',
            description: 'Assis dans un chariot tracté par l\'aile. Les secousses et les éjections inattendues (rafales) peuvent provoquer des hématomes.'
        },
        {
            id: 150,
            name: 'Golf sur neige (Snow golf)',
            category: 'Hiver',
            recommendation: 'Vert',
            description: 'Activité très ludique et sûre. La neige amortit les pas, et la marche douce est excellente pour l\'oxygénation des muscles.'
        }
    ]
})