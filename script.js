// Dictionnaire bilingue
const translations = {
    fr: {
        'nav-about': 'À Propos',
        'nav-services': 'Services & Qualité',
        'nav-products': 'Le Coffret Éclat',
        'nav-collections': 'Collections',
        'nav-contact': 'Contact',
        'hero-title': 'L\'Élégance Jusqu\'au Bout des Ongles',
        'hero-subtitle': 'Découvrez l\'excellence et le savoir-faire de L\'Onglerie Paris Montparnasse.',
        'hero-cta': 'Prendre Rendez-vous',
        'hero-cta-treatwell': 'Réserver sur Treatwell',
        'modal-booking-title': 'Choisissez votre plateforme',
        'modal-booking-subtitle': 'Réservez votre rendez-vous en ligne selon votre préférence :',
        'modal-planity': 'Réserver sur Planity',
        'modal-treatwell': 'Réserver sur Treatwell',
        'about-title': 'Isabelle Gitton',
        'about-subtitle': 'Gérante & Styliste/Prothésiste Ongulaire',
        'about-text1': 'Passionnée par la beauté des mains et des pieds, Isabelle vous accueille dans un cadre chaleureux et professionnel. Avec une expertise pointue et une attention au moindre détail, chaque prestation est une expérience unique.',
        'about-text2': 'Le professionnalisme et la qualité du service sont les piliers de notre salon, pour vous garantir un résultat impeccable et durable.',
        'about-cta': 'Découvrir l\'équipe',
        'about-home-title': 'Notre Équipe',
        'about-page-title': 'À Propos',
        'about-page-subtitle': 'Découvrez l\'équipe de L\'Onglerie Paris Montparnasse.',
        'team-section-title': 'L\'Équipe du Salon',
        'team-role-manager': 'Gérante et Styliste',
        'team-role-stylist': 'Styliste / Prothésiste Ongulaire',
        'services-title': 'Services & Charte Qualité',
        'services-subtitle': 'Des produits de haute qualité, fabriqués en France, dans le plus grand respect de notre charte d\'excellence.',
        'diploma-text': 'Notre gage d\'expertise :',
        'feature-1-title': 'Fabriqué en France',
        'feature-1-text': 'Nous privilégions les circuits courts et la qualité française pour tous nos produits de soin.',
        'feature-2-title': 'Service Premium',
        'feature-2-text': 'Un accueil sur-mesure et une expertise inégalée pour sublimer vos mains et vos pieds.',
        'feature-3-title': 'Charte d\'Excellence',
        'feature-3-text': 'Des protocoles stricts d\'hygiène et l\'utilisation de produits respectueux de vos ongles.',
        'products-title': 'Lancement Produit',
        'products-subtitle': 'Le Coffret Éclat',
        'products-text': 'Découvrez notre nouvelle collection exclusive. Un assortiment parfait pour des ongles éclatants au quotidien.',
        'products-summer-glow': 'Soleil, Beauté et Touche Pailletée',
        'prod-coffret': 'Coffret Eclat 32 €',
        'prod-eau': 'Eau Pailletée',
        'prod-eau-price': 'L\'Eau Pailletée 20 €',
        'prod-baume-pieds': 'Le Baume des pieds 14 €',
        'prod-baume-mains': 'Le baume des mains 14 €',
        'prod-applicator': 'Pinceau Applicateur',
        'prod-lime': 'Lime Léopard',
        'prod-situation1': 'Le Geste Parfait',
        'prod-hands': 'Beauté à Portée de Main',
        'prod-nail-art': 'Nail Art Léopard',
        'pricing-title': 'Prestations & Tarifs',
        'pricing-subtitle': 'Retrouvez nos différentes prestations et leurs tarifs.',
        'pricing-gel-vernis': 'Gel, Acrygel & Vernis',
        'price-pose-complete-vernis': 'Pose Complète + Vernis Classique',
        'price-pose-complete-couleur': 'Pose complète et Couleur permanente',
        'price-remplissage-couleur-3sem': 'Remplissage et couleur permanente (ttes les 3 sem)',
        'price-remplissage-vernis-3sem': 'Remplissage et vernis classique (ttes les 3 sem)',
        'price-vernis-semi-permanent': 'Vernis Semi Permanent',
        'price-pose-vernis-sp-gainant': 'Pose vernis semi permanent gainant',
        'price-vsp-pose-depose': 'Vernis semi-permanent : Pose et dépose',
        'price-depose-pose-sp-mains-pieds': 'Dépose et pose semi-permanent mains et pieds',
        'price-depose-pose-vsp-gainant': 'Dépose et Pose Vernis Semi Permanent Gainant',
        'pricing-mains': 'Beauté des Mains & Ongles',
        'price-soin-main-sig': 'Soin des mains signature',
        'price-soin-ongles-forme-contour': 'Soin des ongles (forme contour et surface)',
        'price-mise-beaute-mains': 'Mise en beauté des ongles vernis compris',
        'price-contours-pro': 'Contours pros (cuticules nettes)',
        'price-soin-legende-men': 'Soin legende for men',
        'price-vernis-classique-sans-limage': 'Vernis Classique sans limage',
        'price-pose-vernis-classique': 'Pose de Vernis Classique',
        'price-vernis-classique-french': 'Vernis classique french',
        'price-ongle-casse-musicien': 'Ongle cassé du musicien',
        'price-ongle-casse-repare-presta': 'Ongle cassé réparé au cours d\'une prestation',
        'pricing-pieds': 'Beauté des Pieds',
        'price-soin-ongles-forme-contour-pieds': 'Soin des ongles (forme contours et surface)',
        'price-mise-beaute-pieds': 'Mise en beauté des ongles vernis compris',
        'price-soin-pieds-sig-balneo': 'Soin des pieds signatures balnéo',
        'price-soin-paraffine': 'Soin Paraffine',
        'price-callosites-elimination': 'Callosités <de si jolis pieds>',
        'price-callosites-express': 'Callosités express',
        'price-duo-anti-callosites-vsp': 'Duo anti-callosités et vernis semi-permanent',
        'price-duo-soin-balneo-vsp': 'Duo soin balnéo et vernis semi-permanent',
        'price-modelage-pieds': 'Modelage pieds (Balneo puis massage huiles)',
        'price-soin-sig-vsp-pieds': 'Soin signature et vernis semi-permanent pieds',
        'price-ongle-unite-pieds': 'Ongle à l\'unité pieds',
        'pricing-finitions-art': 'Finitions, Déposes & Nail Art',
        'price-finition-babyboomer': 'Finition Babyboomer',
        'price-finition-french': 'Finition French',
        'price-deco-simple': 'Déco Simple (strass / paillettes / stamping)',
        'price-deco-artistique': 'Déco artistique',
        'price-devis': 'Sur devis',
        'price-depose-signature': 'Dépose signature (limage et soin)',
        'price-depose-vsp-limage-soin': 'Dépose vernis semi-permanent limage et soin',
        'price-depose-express-sans-limage': 'Dépose express sans limage',
        'price-depose-pose-piercing': 'Dépose et pose piercing',
        
        // Tooltip Descriptions
        'desc-pose-complete-vernis': 'Rallongement de l\'ongle avec pose d\'un vernis classique au choix.',
        'desc-pose-complete-couleur': 'Rallongement de l\'ongle suivi d\'une pose de couleur permanente longue tenue.',
        'desc-remplissage-couleur-3sem': 'Entretien de la repousse avec nouvelle pose de couleur permanente.',
        'desc-remplissage-vernis-3sem': 'Entretien de la repousse avec nouvelle pose de vernis classique.',
        'desc-vernis-semi-permanent': 'Pose d\'un vernis longue durée avec séchage sous lampe UV/LED.',
        'desc-pose-vernis-sp-gainant': 'Pose de vernis semi-permanent renforcé pour protéger les ongles fragiles.',
        'desc-vsp-pose-depose': 'Retrait de l\'ancien vernis semi-permanent et pose du nouveau en une seule séance.',
        'desc-depose-pose-sp-mains-pieds': 'Prestation complète de dépose et nouvelle pose pour mains et pieds.',
        'desc-depose-pose-vsp-gainant': 'Dépose de l\'ancienne pose et nouvelle application d\'un semi-permanent renforcé.',
        'desc-soin-main-sig': 'Soin complet incluant limage, gommage, cuticules, masque, modelage et base protectrice.',
        'desc-soin-ongles-forme-contour': 'Entretien basique : mise en forme de l\'ongle, travail des cuticules et lissage.',
        'desc-mise-beaute-mains': 'Soin rapide des mains complété par la pose d\'un vernis de votre choix.',
        'desc-contours-pro': 'Travail minutieux des cuticules pour un contour net avant une pose de vernis.',
        'desc-soin-legende-men': 'Soin spécialement conçu pour l\'hydratation et la netteté des mains masculines.',
        'desc-vernis-classique-sans-limage': 'Application rapide d\'un vernis classique sur ongles déjà préparés.',
        'desc-pose-vernis-classique': 'Préparation légère et application minutieuse d\'un vernis classique.',
        'desc-vernis-classique-french': 'Application d\'un vernis classique avec la célèbre finition French manucure.',
        'desc-ongle-casse-musicien': 'Réparation ciblée et ultra-résistante, idéale pour les instrumentistes.',
        'desc-ongle-casse-repare-presta': 'Réparation rapide d\'un ongle abîmé pendant votre rendez-vous.',
        'desc-soin-ongles-forme-contour-pieds': 'Entretien des ongles des pieds : limage, cuticules et lissage.',
        'desc-mise-beaute-pieds': 'Soin de base des pieds suivi d\'une pose de vernis classique.',
        'desc-soin-pieds-sig-balneo': 'Soin profond avec bain relaxant, gommage, traitement des cuticules, modelage et vernis.',
        'desc-soin-paraffine': 'Bain de paraffine chaude pour une hydratation intense des pieds très secs.',
        'desc-callosites-elimination': 'Traitement ciblé pour éliminer les callosités et retrouver des pieds doux.',
        'desc-callosites-express': 'Traitement rapide des zones rugueuses pour un entretien régulier.',
        'desc-duo-anti-callosites-vsp': 'Soin anti-callosités complet combiné à la pose d\'un vernis semi-permanent.',
        'desc-duo-soin-balneo-vsp': 'Soin relaxant balnéo combiné à la tenue parfaite d\'un vernis semi-permanent.',
        'desc-modelage-pieds': 'Bain balnéo suivi d\'un massage délassant aux huiles essentielles.',
        'desc-soin-sig-vsp-pieds': 'L\'alliance du soin signature pieds avec la pose d\'un semi-permanent.',
        'desc-ongle-unite-pieds': 'Reconstruction ou soin spécifique sur un seul ongle d\'orteil.',
        'desc-finition-babyboomer': 'Dégradé subtil et naturel entre le rose et le blanc sur le bout de l\'ongle.',
        'desc-finition-french': 'Le grand classique intemporel avec le bout de l\'ongle souligné de blanc.',
        'desc-deco-simple': 'Ajout de strass, de paillettes ou de motifs au tampon (stamping).',
        'desc-deco-artistique': 'Créations uniques et dessins réalisés à la main (Nail Art personnalisé).',
        'desc-depose-signature': 'Retrait du gel ou acrygel en douceur, suivi d\'un soin réparateur complet.',
        'desc-depose-vsp-limage-soin': 'Retrait du vernis semi-permanent, limage de l\'ongle et soin hydratant.',
        'desc-depose-express-sans-limage': 'Retrait rapide du produit sans préparation de l\'ongle naturel.',
        'desc-depose-pose-piercing': 'Retrait et/ou pose d\'un bijou d\'ongle (piercing) en toute sécurité.',

        'footer-contact': 'Contactez-nous',
        'footer-address': '27 rue de l\'Ouest, 75014 Paris',
        'footer-phone': 'Téléphone : 01 56 24 07 07',
        'footer-planity': 'Prendre Rendez-vous (Planity)',
        'footer-treatwell': 'Prendre Rendez-vous (Treatwell)',
        'footer-scan': 'Ou scannez notre code pour réserver :',
        'footer-hours-title': 'Horaires d\'ouverture',
        'footer-hours-mon': 'Lundi :',
        'footer-hours-tue-fri': 'Mardi au Vendredi :',
        'footer-hours-sat': 'Samedi :',
        'footer-hours-sun': 'Dimanche :',
        'footer-hours-closed': 'Fermé',
        'footer-follow': 'Suivez-nous',
        'footer-rights': 'Tous droits réservés.',
        'collections-page-title': 'Nos Collections',
        'coll-spring': 'Printemps',
        'coll-summer': 'Été (Croisière)',
        'coll-autumn': 'Automne',
        'coll-winter': 'Hiver',
        'coll-intro': 'Découvrez la Collection Croisière Été. Laissez-vous séduire par des teintes chaudes, vibrantes et lumineuses, parfaites pour sublimer vos mains sous le soleil estival.',
        'nav-creations': 'Créations',
        'creations-page-title': 'Nos Créations',
        'creations-intro': 'Découvrez le savoir-faire de nos stylistes à travers ces réalisations uniques. Un travail de précision pour sublimer vos mains au quotidien.',
        'creations-videos-title': 'Nos Vidéos',
        'video-1': 'Collection Septembre',
        'video-2': 'Création Zoé',
        'video-3': 'Savoir-Faire',
        'video-4': 'Édition Halloween',
        'video-5': 'Fête des Mères',
        'video-6': 'Eau Pailletée',
        'video-7': 'Effet Cat Eye',
        'video-8': 'Pose Capsules',
        'video-9': 'Inspiration Art Déco',
        'creation-1': 'Élégance Naturelle',
        'creation-2': 'Douceur Poudrée',
        'creation-3': 'Ligne Épurée',
        'creation-4': 'Pause Bleutée',
        'creation-5': 'Océan Profond',
        'creation-6': 'Style Audacieux',
        'creation-7': 'Art Abstrait',
        'creation-8': 'Harmonie Pastel',
        'creation-9': 'Éclat Subtil',
        'creation-10': 'Précision',
        'creation-11': 'Art Deco',
        'creation-12': 'Éclat Satiné',
        'creation-13': 'Touche Parisienne',
        'creation-14': 'Reflet Doré',
        'creation-15': 'Finesse & Éclat',
        'creation-16': 'Nuance Nacrée',
        'creation-17': 'Beauté Graphique',
        'creation-18': 'Chic Intemporel',
        'creation-19': 'Velours Rose',
        'creation-20': 'Pureté Lumineuse',
        'creation-21': 'Détail Couture',
        'creation-22': 'Douceur d\'Automne',
        'creation-23': 'Équilibre Parfait',
        'creation-24': 'Signature Montparnasse'
    },
    en: {
        'nav-about': 'About Us',
        'nav-services': 'Services & Quality',
        'nav-products': 'The Glow Set',
        'nav-collections': 'Collections',
        'nav-contact': 'Contact',
        'hero-title': 'Elegance at Your Fingertips',
        'hero-subtitle': 'Discover the excellence and expertise of L\'Onglerie Paris Montparnasse.',
        'hero-cta': 'Book an Appointment',
        'hero-cta-treatwell': 'Book on Treatwell',
        'modal-booking-title': 'Choose Your Platform',
        'modal-booking-subtitle': 'Book your appointment online using your preferred platform:',
        'modal-planity': 'Book on Planity',
        'modal-treatwell': 'Book on Treatwell',
        'about-title': 'Isabelle Gitton',
        'about-subtitle': 'Manager & Nail Stylist/Technician',
        'about-text1': 'Passionate about the beauty of hands and feet, Isabelle welcomes you in a warm and professional setting. With cutting-edge expertise and attention to the smallest detail, every service is a unique experience.',
        'about-text2': 'Professionalism and service quality are the pillars of our salon, ensuring a flawless and lasting result.',
        'about-cta': 'Meet the Team',
        'about-home-title': 'Our Team',
        'about-page-title': 'About Us',
        'about-page-subtitle': 'Meet the L\'Onglerie Paris Montparnasse team.',
        'team-section-title': 'Our Salon Team',
        'team-role-manager': 'Manager & Nail Stylist',
        'team-role-stylist': 'Nail Stylist / Technician',
        'services-title': 'Services & Quality Charter',
        'services-subtitle': 'High-quality products, made in France, in strict compliance with our charter of excellence.',
        'diploma-text': 'Our guarantee of expertise:',
        'feature-1-title': 'Made in France',
        'feature-1-text': 'We prioritize short supply chains and French quality for all our care products.',
        'feature-2-title': 'Premium Service',
        'feature-2-text': 'Tailor-made reception and unparalleled expertise to enhance your hands and feet.',
        'feature-3-title': 'Charter of Excellence',
        'feature-3-text': 'Strict hygiene protocols and the use of products that respect your nails.',
        'products-title': 'Product Launch',
        'products-subtitle': 'The Glow Set',
        'products-text': 'Discover our exclusive new collection. A perfect assortment for glowing nails every day.',
        'products-summer-glow': 'Sun, Beauty and Glittery Touch',
        'prod-coffret': 'The Glow Set 32 €',
        'prod-eau': 'Glitter Water',
        'prod-eau-price': 'Glitter Water 20 €',
        'prod-baume-pieds': 'Foot Balm 14 €',
        'prod-baume-mains': 'Hand Balm 14 €',
        'prod-applicator': 'Applicator Brush',
        'prod-lime': 'Leopard File',
        'prod-situation1': 'The Perfect Stroke',
        'prod-hands': 'Beauty at your Fingertips',
        'prod-nail-art': 'Leopard Nail Art',
        'pricing-title': 'Services & Pricing',
        'pricing-subtitle': 'Discover our various services and prices.',
        'pricing-gel-vernis': 'Gel, Acrygel & Polish',
        'price-pose-complete-vernis': 'Full Set + Classic Polish',
        'price-pose-complete-couleur': 'Full Set + Permanent Color',
        'price-remplissage-couleur-3sem': 'Infill + Permanent Color (every 3 wks)',
        'price-remplissage-vernis-3sem': 'Infill + Classic Polish (every 3 wks)',
        'price-vernis-semi-permanent': 'Semi-Permanent Polish',
        'price-pose-vernis-sp-gainant': 'Semi-permanent polish strengthening',
        'price-vsp-pose-depose': 'Semi-permanent polish: Application & Removal',
        'price-depose-pose-sp-mains-pieds': 'Semi-permanent hands & feet Application/Removal',
        'price-depose-pose-vsp-gainant': 'Strengthening semi-permanent Application/Removal',
        'pricing-mains': 'Hand & Nail Beauty',
        'price-soin-main-sig': 'Signature Hand Care',
        'price-soin-ongles-forme-contour': 'Nail Care (shape, contour & surface)',
        'price-mise-beaute-mains': 'Nail Beauty (polish included)',
        'price-contours-pro': 'Pro Contours (clean cuticles)',
        'price-soin-legende-men': 'Legend Care for Men',
        'price-vernis-classique-sans-limage': 'Classic Polish without filing',
        'price-pose-vernis-classique': 'Classic Polish Application',
        'price-vernis-classique-french': 'Classic French Polish',
        'price-ongle-casse-musicien': 'Musician\'s Broken Nail',
        'price-ongle-casse-repare-presta': 'Broken Nail Repair during service',
        'pricing-pieds': 'Foot Beauty',
        'price-soin-ongles-forme-contour-pieds': 'Nail Care (shape, contour & surface)',
        'price-mise-beaute-pieds': 'Nail Beauty (polish included)',
        'price-soin-pieds-sig-balneo': 'Signature Foot Care Balneo',
        'price-soin-paraffine': 'Paraffin Care',
        'price-callosites-elimination': 'Callus Treatment <such pretty feet>',
        'price-callosites-express': 'Express Callus Care',
        'price-duo-anti-callosites-vsp': 'Duo Anti-callus & Semi-permanent',
        'price-duo-soin-balneo-vsp': 'Duo Balneo Care & Semi-permanent',
        'price-modelage-pieds': 'Foot Modeling (Balneo & oil massage)',
        'price-soin-sig-vsp-pieds': 'Signature Care & Semi-permanent feet',
        'price-ongle-unite-pieds': 'Single Nail (feet)',
        'pricing-finitions-art': 'Finishes, Removals & Nail Art',
        'price-finition-babyboomer': 'Babyboomer Finish',
        'price-finition-french': 'French Finish',
        'price-deco-simple': 'Simple Deco (rhinestones/stamping)',
        'price-deco-artistique': 'Artistic Deco',
        'price-devis': 'Upon request',
        'price-depose-signature': 'Signature Removal (filing & care)',
        'price-depose-vsp-limage-soin': 'Semi-permanent Removal (filing & care)',
        'price-depose-express-sans-limage': 'Express Removal without filing',
        'price-depose-pose-piercing': 'Piercing Removal & Application',
        
        // Tooltip Descriptions EN
        'desc-pose-complete-vernis': 'Nail extension followed by the application of a classic polish.',
        'desc-pose-complete-couleur': 'Nail extension followed by a long-lasting permanent color application.',
        'desc-remplissage-couleur-3sem': 'Regrowth maintenance with a new permanent color application.',
        'desc-remplissage-vernis-3sem': 'Regrowth maintenance with a new classic polish application.',
        'desc-vernis-semi-permanent': 'Long-lasting polish application cured under a UV/LED lamp.',
        'desc-pose-vernis-sp-gainant': 'Strengthening semi-permanent polish applied to protect fragile nails.',
        'desc-vsp-pose-depose': 'Removal of the old semi-permanent polish and application of a new one in one sitting.',
        'desc-depose-pose-sp-mains-pieds': 'Complete removal and new application service for both hands and feet.',
        'desc-depose-pose-vsp-gainant': 'Removal of old polish and new application of a strengthening semi-permanent.',
        'desc-soin-main-sig': 'Complete care including filing, scrub, cuticles, mask, massage, and protective base.',
        'desc-soin-ongles-forme-contour': 'Basic maintenance: nail shaping, cuticle care, and surface smoothing.',
        'desc-mise-beaute-mains': 'Quick hand care completed with the polish of your choice.',
        'desc-contours-pro': 'Meticulous cuticle work for a clean contour before polish application.',
        'desc-soin-legende-men': 'Care specifically designed for the hydration and neatness of men\'s hands.',
        'desc-vernis-classique-sans-limage': 'Quick application of classic polish on already prepared nails.',
        'desc-pose-vernis-classique': 'Light preparation and meticulous application of a classic polish.',
        'desc-vernis-classique-french': 'Application of a classic polish with the famous French manicure finish.',
        'desc-ongle-casse-musicien': 'Targeted and ultra-resistant repair, ideal for instrumentalists.',
        'desc-ongle-casse-repare-presta': 'Quick repair of a damaged nail during your appointment.',
        'desc-soin-ongles-forme-contour-pieds': 'Toenail maintenance: filing, cuticles, and surface smoothing.',
        'desc-mise-beaute-pieds': 'Basic foot care followed by a classic polish application.',
        'desc-soin-pieds-sig-balneo': 'Deep care with relaxing bath, scrub, cuticle treatment, massage, and polish.',
        'desc-soin-paraffine': 'Warm paraffin bath for intense hydration of very dry feet.',
        'desc-callosites-elimination': 'Targeted treatment to remove calluses and restore soft feet.',
        'desc-callosites-express': 'Quick treatment of rough areas for regular maintenance.',
        'desc-duo-anti-callosites-vsp': 'Complete anti-callus care combined with a semi-permanent polish application.',
        'desc-duo-soin-balneo-vsp': 'Relaxing balneo care combined with the perfect hold of a semi-permanent polish.',
        'desc-modelage-pieds': 'Balneo bath followed by a relaxing massage with essential oils.',
        'desc-soin-sig-vsp-pieds': 'The combination of signature foot care with a semi-permanent application.',
        'desc-ongle-unite-pieds': 'Reconstruction or specific care on a single toenail.',
        'desc-finition-babyboomer': 'Subtle and natural pink-to-white gradient on the tip of the nail.',
        'desc-finition-french': 'The timeless classic with a white-lined nail tip.',
        'desc-deco-simple': 'Addition of rhinestones, glitter, or stamped motifs to your nails.',
        'desc-deco-artistique': 'Unique creations and hand-drawn designs (custom Nail Art).',
        'desc-depose-signature': 'Gentle removal of gel or acrygel, followed by a complete repairing care.',
        'desc-depose-vsp-limage-soin': 'Removal of semi-permanent polish, nail filing, and hydrating care.',
        'desc-depose-express-sans-limage': 'Quick product removal without natural nail preparation.',
        'desc-depose-pose-piercing': 'Safe removal and/or application of a nail jewel (piercing).',

        'footer-contact': 'Contact Us',
        'footer-address': '27 rue de l\'Ouest, 75014 Paris',
        'footer-phone': 'Phone: 01 56 24 07 07',
        'footer-planity': 'Book an Appointment (Planity)',
        'footer-treatwell': 'Book an Appointment (Treatwell)',
        'footer-scan': 'Or scan our code to book:',
        'footer-hours-title': 'Opening Hours',
        'footer-hours-mon': 'Monday:',
        'footer-hours-tue-fri': 'Tuesday to Friday:',
        'footer-hours-sat': 'Saturday:',
        'footer-hours-sun': 'Sunday:',
        'footer-hours-closed': 'Closed',
        'footer-follow': 'Follow Us',
        'footer-rights': 'All rights reserved.',
        'collections-page-title': 'Our Collections',
        'coll-spring': 'Spring',
        'coll-summer': 'Summer (Cruise)',
        'coll-autumn': 'Autumn',
        'coll-winter': 'Winter',
        'coll-intro': 'Discover the Summer Cruise Collection. Let yourself be seduced by warm, vibrant, and luminous shades, perfect to enhance your hands under the summer sun.',
        'nav-creations': 'Creations',
        'creations-page-title': 'Our Creations',
        'creations-intro': 'Discover the expertise of our stylists through these unique creations. Precision work to enhance your hands every day.',
        'creations-videos-title': 'Our Videos',
        'video-1': 'September Collection',
        'video-2': 'Zoé Creation',
        'video-3': 'Craftsmanship',
        'video-4': 'Halloween Edition',
        'video-5': 'Mother\'s Day',
        'video-6': 'Glitter Water',
        'video-7': 'Cat Eye Effect',
        'video-8': 'Nail Tips',
        'video-9': 'Art Deco Inspiration',
        'creation-1': 'Natural Elegance',
        'creation-2': 'Powdery Softness',
        'creation-3': 'Clean Lines',
        'creation-4': 'Blue Break',
        'creation-5': 'Deep Ocean',
        'creation-6': 'Bold Style',
        'creation-7': 'Abstract Art',
        'creation-8': 'Pastel Harmony',
        'creation-9': 'Subtle Glow',
        'creation-10': 'Precision',
        'creation-11': 'Art Deco',
        'creation-12': 'Satin Glow',
        'creation-13': 'Parisian Touch',
        'creation-14': 'Golden Reflection',
        'creation-15': 'Finesse & Shine',
        'creation-16': 'Pearlescent Shade',
        'creation-17': 'Graphic Beauty',
        'creation-18': 'Timeless Chic',
        'creation-19': 'Rose Velvet',
        'creation-20': 'Luminous Purity',
        'creation-21': 'Couture Detail',
        'creation-22': 'Autumn Softness',
        'creation-23': 'Perfect Balance',
        'creation-24': 'Montparnasse Signature'
    },
    ru: {
        'nav-about': 'О нас',
        'nav-services': 'Услуги и качество',
        'nav-products': 'Набор Сияние',
        'nav-collections': 'Коллекции',
        'nav-contact': 'Контакты',
        'hero-title': 'Элегантность до кончиков ногтей',
        'hero-subtitle': 'Откройте для себя совершенство и мастерство L\'Onglerie Paris Montparnasse.',
        'hero-cta': 'Записаться',
        'hero-cta-treatwell': 'Записаться на Treatwell',
        'modal-booking-title': 'Выберите платформу',
        'modal-booking-subtitle': 'Запишитесь онлайн удобным для вас способом:',
        'modal-planity': 'Записаться на Planity',
        'modal-treatwell': 'Записаться на Treatwell',
        'about-title': 'Isabelle Gitton',
        'about-subtitle': 'Руководитель и мастер ногтевого сервиса',
        'about-text1': 'Увлечённая красотой рук и ног, Изабель приглашает вас в уютную и профессиональную атмосферу. Благодаря высокому мастерству и вниманию к каждой детали каждая процедура становится особенным опытом.',
        'about-text2': 'Профессионализм и качество сервиса — основа нашего салона, гарантирующая безупречный и стойкий результат.',
        'about-cta': 'Познакомиться с командой',
        'about-home-title': 'Наша команда',
        'about-page-title': 'О нас',
        'about-page-subtitle': 'Познакомьтесь с командой L\'Onglerie Paris Montparnasse.',
        'team-section-title': 'Команда салона',
        'team-role-manager': 'Руководитель и мастер',
        'team-role-stylist': 'Мастер ногтевого сервиса',
        'services-title': 'Услуги и хартия качества',
        'services-subtitle': 'Высококачественная продукция, произведённая во Франции, в строгом соответствии с нашей хартией совершенства.',
        'diploma-text': 'Наша гарантия профессионализма:',
        'feature-1-title': 'Сделано во Франции',
        'feature-1-text': 'Мы отдаём предпочтение локальному производству и французскому качеству для всех средств ухода.',
        'feature-2-title': 'Премиальный сервис',
        'feature-2-text': 'Индивидуальный приём и непревзойдённое мастерство для красоты ваших рук и ног.',
        'feature-3-title': 'Хартия совершенства',
        'feature-3-text': 'Строгие протоколы гигиены и использование средств, бережно ухаживающих за вашими ногтями.',
        'products-title': 'Новинка',
        'products-subtitle': 'Набор Сияние (Le Coffret Éclat)',
        'products-text': 'Откройте для себя нашу новую эксклюзивную коллекцию. Идеальный набор для сияющих ногтей каждый день.',
        'products-summer-glow': 'Солнце, красота и сияющий штрих',
        'prod-coffret': 'Набор Сияние 32 €',
        'prod-eau': 'Сияющая вода (Eau Pailletée)',
        'prod-eau-price': 'Сияющая вода 20 €',
        'prod-baume-pieds': 'Бальзам для ног 14 €',
        'prod-baume-mains': 'Бальзам для рук 14 €',
        'prod-applicator': 'Кисть-аппликатор',
        'prod-lime': 'Пилка Леопард',
        'prod-situation1': 'Идеальный жест',
        'prod-hands': 'Красота на кончиках пальцев',
        'prod-nail-art': 'Нейл-арт Леопард',
        'pricing-title': 'Услуги и цены',
        'pricing-subtitle': 'Ознакомьтесь с нашими услугами и прайс-листом.',
        'pricing-gel-vernis': 'Гель, акригель и покрытие',
        'price-pose-complete-vernis': 'Полное наращивание + классический лак',
        'price-pose-complete-couleur': 'Полное наращивание и стойкое цветное покрытие',
        'price-remplissage-couleur-3sem': 'Коррекция и стойкий цвет (каждые 3 недели)',
        'price-remplissage-vernis-3sem': 'Коррекция и классический лак (каждые 3 недели)',
        'price-vernis-semi-permanent': 'Гель-лак (Semi-permanent)',
        'price-pose-vernis-sp-gainant': 'Укрепляющее покрытие гель-лаком',
        'price-vsp-pose-depose': 'Гель-лак: снятие и новое покрытие',
        'price-depose-pose-sp-mains-pieds': 'Снятие и покрытие гель-лаком (руки и ноги)',
        'price-depose-pose-vsp-gainant': 'Снятие и укрепляющее покрытие гель-лаком',
        'pricing-mains': 'Красота рук и ногтей',
        'price-soin-main-sig': 'Фирменный уход за руками',
        'price-soin-ongles-forme-contour': 'Уход за ногтями (форма, кутикула и полировка)',
        'price-mise-beaute-mains': 'Экспресс-уход за ногтями с покрытием лаком',
        'price-contours-pro': 'Профессиональная обработка кутикулы',
        'price-soin-legende-men': 'Мужской уход за руками',
        'price-vernis-classique-sans-limage': 'Классический лак без опила',
        'price-pose-vernis-classique': 'Покрытие классическим лаком',
        'price-vernis-classique-french': 'Классический френч',
        'price-ongle-casse-musicien': 'Ремонт сломанного ногтя для музыкантов',
        'price-ongle-casse-repare-presta': 'Ремонт сломанного ногтя во время процедуры',
        'pricing-pieds': 'Уход за ногами (Педикюр)',
        'price-soin-ongles-forme-contour-pieds': 'Уход за ногтями ног (форма, кутикула, полировка)',
        'price-mise-beaute-pieds': 'Базовый педикюр с покрытием лаком',
        'price-soin-pieds-sig-balneo': 'Фирменный спа-педикюр (Balnéo)',
        'price-soin-paraffine': 'Парафинотерапия',
        'price-callosites-elimination': 'Удаление огрубевшей кожи',
        'price-callosites-express': 'Экспресс-обработка стоп',
        'price-duo-anti-callosites-vsp': 'Дуэт: обработка стоп + гель-лак',
        'price-duo-soin-balneo-vsp': 'Дуэт: спа-уход Balnéo + гель-лак',
        'price-modelage-pieds': 'Массаж стоп (ванночка Balnéo и масла)',
        'price-soin-sig-vsp-pieds': 'Фирменный уход и гель-лак для ног',
        'price-ongle-unite-pieds': 'Восстановление одного ногтя на ноге',
        'pricing-finitions-art': 'Дизайн, снятие и Nail Art',
        'price-finition-babyboomer': 'Покрытие Babyboomer',
        'price-finition-french': 'Покрытие Френч',
        'price-deco-simple': 'Простой декор (стразы / блёстки / стемпинг)',
        'price-deco-artistique': 'Художественная роспись (Nail Art)',
        'price-devis': 'По расчёту',
        'price-depose-signature': 'Фирменное снятие геля (опил и уход)',
        'price-depose-vsp-limage-soin': 'Снятие гель-лака, опил и увлажняющий уход',
        'price-depose-express-sans-limage': 'Экспресс-снятие без опила',
        'price-depose-pose-piercing': 'Снятие и/или установка пирсинга на ноготь',
        'desc-pose-complete-vernis': 'Удлинение ногтей и покрытие классическим лаком на ваш выбор.',
        'desc-pose-complete-couleur': 'Удлинение ногтей со стойким цветным покрытием.',
        'desc-remplissage-couleur-3sem': 'Коррекция отросших ногтей и обновление стойкого цвета.',
        'desc-remplissage-vernis-3sem': 'Коррекция отросших ногтей и обновление классического лака.',
        'desc-vernis-semi-permanent': 'Нанесение стойкого гель-лака с сушкой под UV/LED-лампой.',
        'desc-pose-vernis-sp-gainant': 'Укрепляющее покрытие гель-лаком для защиты хрупких ногтей.',
        'desc-vsp-pose-depose': 'Снятие старого гель-лака и нанесение нового за один визит.',
        'desc-depose-pose-sp-mains-pieds': 'Полный комплекс снятия и нового покрытия для рук и ног.',
        'desc-depose-pose-vsp-gainant': 'Снятие прежнего покрытия и нанесение укрепляющего гель-лака.',
        'desc-soin-main-sig': 'Полный уход: придание формы, скраб, кутикула, маска, массаж и защитная база.',
        'desc-soin-ongles-forme-contour': 'Базовый уход: придание формы, обработка кутикулы и полировка.',
        'desc-mise-beaute-mains': 'Быстрый уход за руками с нанесением выбранного лака.',
        'desc-contours-pro': 'Тщательная обработка кутикулы для идеального контура перед покрытием.',
        'desc-soin-legende-men': 'Специальный уход для увлажнения и аккуратности мужских рук.',
        'desc-vernis-classique-sans-limage': 'Быстрое нанесение классического лака на подготовленные ногти.',
        'desc-pose-vernis-classique': 'Лёгкая подготовка ногтей и аккуратное нанесение классического лака.',
        'desc-vernis-classique-french': 'Классический лак со знаменитым французским маникюром.',
        'desc-ongle-casse-musicien': 'Сверхпрочное точечное восстановление ногтя, идеально для музыкантов.',
        'desc-ongle-casse-repare-presta': 'Быстрое восстановление повреждённого ногтя во время процедуры.',
        'desc-soin-ongles-forme-contour-pieds': 'Уход за ногтями ног: опил, кутикула и полировка.',
        'desc-mise-beaute-pieds': 'Базовый уход за стопами и нанесение классического лака.',
        'desc-soin-pieds-sig-balneo': 'Глубокий спа-уход с расслабляющей ванночкой, скрабом, кутикулой, массажем и лаком.',
        'desc-soin-paraffine': 'Тёплая парафиновая ванночка для интенсивного увлажнения сухой кожи стоп.',
        'desc-callosites-elimination': 'Целенаправленный уход для удаления натоптышей и мягкости стоп.',
        'desc-callosites-express': 'Быстрая обработка огрубевших участков для регулярного ухода.',
        'desc-duo-anti-callosites-vsp': 'Полная обработка стоп в сочетании с покрытием гель-лаком.',
        'desc-duo-soin-balneo-vsp': 'Расслабляющий спа-уход Balnéo в сочетании со стойким гель-лаком.',
        'desc-modelage-pieds': 'Ванночка Balnéo и расслабляющий массаж стоп с эфирными маслами.',
        'desc-soin-sig-vsp-pieds': 'Фирменный уход за ногами в сочетании с покрытием гель-лаком.',
        'desc-ongle-unite-pieds': 'Восстановление или специальный уход за одним ногтем на ноге.',
        'desc-finition-babyboomer': 'Нежный естественный градиент от розового к белому на кончике ногтя.',
        'desc-finition-french': 'Вечная классика с аккуратно выделенным белым кончиком ногтя.',
        'desc-deco-simple': 'Декор стразами, блёстками или стемпингом.',
        'desc-deco-artistique': 'Уникальный дизайн и ручная роспись ногтей (индивидуальный Nail Art).',
        'desc-depose-signature': 'Бережное снятие геля или акригеля с полным восстанавливающим уходом.',
        'desc-depose-vsp-limage-soin': 'Снятие гель-лака, придание формы и увлажняющий уход.',
        'desc-depose-express-sans-limage': 'Быстрое снятие покрытия без обработки натурального ногтя.',
        'desc-depose-pose-piercing': 'Безопасное снятие и/или установка украшения (пирсинга) на ноготь.',
        'footer-contact': 'Свяжитесь с нами',
        'footer-address': '27 rue de l\'Ouest, 75014 Paris',
        'footer-phone': 'Телефон: 01 56 24 07 07',
        'footer-planity': 'Записаться (Planity)',
        'footer-treatwell': 'Записаться (Treatwell)',
        'footer-scan': 'Или отсканируйте код для записи:',
        'footer-hours-title': 'Часы работы',
        'footer-hours-mon': 'Понедельник:',
        'footer-hours-tue-fri': 'Вторник – Пятница:',
        'footer-hours-sat': 'Суббота:',
        'footer-hours-sun': 'Воскресенье:',
        'footer-hours-closed': 'Закрыто',
        'footer-follow': 'Подписывайтесь',
        'footer-rights': 'Все права защищены.',
        'collections-page-title': 'Наши коллекции',
        'coll-spring': 'Весна',
        'coll-summer': 'Лето (Круиз)',
        'coll-autumn': 'Осень',
        'coll-winter': 'Зима',
        'coll-intro': 'Откройте для себя летнюю круизную коллекцию. Позвольте себе влюбиться в тёплые, яркие и сияющие оттенки для ваших рук под летним солнцем.',
        'nav-creations': 'Работы',
        'creations-page-title': 'Наши работы',
        'creations-intro': 'Откройте для себя мастерство наших стилистов через эти уникальные работы. Точность в каждой детали для красоты ваших рук каждый день.',
        'creations-videos-title': 'Наши видео',
        'video-1': 'Сентябрьская коллекция',
        'video-2': 'Образ Зои',
        'video-3': 'Мастерство',
        'video-4': 'Хэллоуин',
        'video-5': 'День матери',
        'video-6': 'Сияющая вода',
        'video-7': 'Эффект «кошачий глаз»',
        'video-8': 'Наращивание типсами',
        'video-9': 'Вдохновение Ар-деко',
        'creation-1': 'Естественная элегантность',
        'creation-2': 'Пудровая нежность',
        'creation-3': 'Чистые линии',
        'creation-4': 'Голубая пауза',
        'creation-5': 'Глубокий океан',
        'creation-6': 'Смелый стиль',
        'creation-7': 'Абстрактное искусство',
        'creation-8': 'Пастельная гармония',
        'creation-9': 'Тонкое сияние',
        'creation-10': 'Точность',
        'creation-11': 'Ар-деко',
        'creation-12': 'Атласное сияние',
        'creation-13': 'Парижский штрих',
        'creation-14': 'Золотое отражение',
        'creation-15': 'Изящество и блеск',
        'creation-16': 'Жемчужный оттенок',
        'creation-17': 'Графичная красота',
        'creation-18': 'Вечный шик',
        'creation-19': 'Розовый бархат',
        'creation-20': 'Сияющая чистота',
        'creation-21': 'Деталь от кутюр',
        'creation-22': 'Осенняя нежность',
        'creation-23': 'Идеальный баланс',
        'creation-24': 'Почерк Монпарнаса'
    }
};

let currentLang = 'fr';

// Check local storage or browser language
const savedLang = localStorage.getItem('lang');
if (savedLang) {
    currentLang = savedLang;
} else {
    // Detect browser language (Russian -> ru, French -> fr, others -> en)
    const browserLang = (navigator.language || navigator.userLanguage || '').toLowerCase();
    if (browserLang.startsWith('ru')) {
        currentLang = 'ru';
    } else if (browserLang && !browserLang.startsWith('fr')) {
        currentLang = 'en';
    }
}

function setLanguage(lang) {
    currentLang = lang;
    document.documentElement.lang = lang;
    
    // Update text content
    const elements = document.querySelectorAll('[data-i18n]');
    elements.forEach(el => {
        const key = el.getAttribute('data-i18n');
        if(translations[lang] && translations[lang][key]) {
            el.textContent = translations[lang][key];
        }
    });

    // Update diploma image according to language
    const diplomaImg = document.getElementById('diploma-img');
    const diplomaLightboxImg = document.getElementById('diploma-lightbox-img');
    const diplomaSrc = lang === 'en' ? 'diploma-en.jpg' : (lang === 'ru' ? 'diploma-ru.jpg' : 'diploma-fr.jpg');
    if (diplomaImg) {
        diplomaImg.src = diplomaSrc;
    }
    if (diplomaLightboxImg) {
        diplomaLightboxImg.src = diplomaSrc;
    }

    // Update logo image and subtitle according to language
    const logoSrc = lang === 'ru' ? 'logoOnglerie-ru.png' : 'logoOnglerie.png';
    document.querySelectorAll('img.logo-img, img.grid-logo').forEach(img => {
        img.src = logoSrc;
    });
    document.querySelectorAll('.logo-sub').forEach(sub => {
        sub.textContent = lang === 'ru' ? 'Париж Монпарнас' : 'Paris Montparnasse';
    });

    // Sync language selector dropdown
    const langSelect = document.getElementById('lang-select');
    if (langSelect) {
        langSelect.value = lang;
    }
}

document.addEventListener('DOMContentLoaded', () => {
    // Mobile Menu Toggle
    const menuToggle = document.querySelector('.menu-toggle');
    const mainNav = document.getElementById('main-nav');
    if (menuToggle && mainNav) {
        menuToggle.addEventListener('click', () => {
            mainNav.classList.toggle('active');
        });
        
        // Close menu when clicking a link
        mainNav.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                mainNav.classList.remove('active');
            });
        });
    }

    // Inject Tooltips dynamically for pricing
    document.querySelectorAll('.pricing-card li').forEach(li => {
        const span = li.querySelector('span[data-i18n]');
        if (span) {
            const key = span.getAttribute('data-i18n');
            if (key && key.startsWith('price-')) {
                const descKey = key.replace('price-', 'desc-');
                const tooltip = document.createElement('div');
                tooltip.className = 'pricing-tooltip';
                tooltip.setAttribute('data-i18n', descKey);
                li.appendChild(tooltip);
            }
        }
    });

    // Language Dropdown Listener
    const langSelect = document.getElementById('lang-select');
    if (langSelect) {
        langSelect.addEventListener('change', (e) => {
            const newLang = e.target.value;
            localStorage.setItem('lang', newLang);
            if (document.startViewTransition) {
                document.startViewTransition(() => setLanguage(newLang));
            } else {
                setLanguage(newLang);
            }
        });
    }

    // Fallback for scroll animations if CSS animation-timeline is not supported
    if (!CSS.supports('animation-timeline: view()')) {
        const reveals = document.querySelectorAll('.reveal');
        
        const revealOptions = {
            threshold: 0.1,
            rootMargin: "0px 0px -50px 0px"
        };

        const revealOnScroll = new IntersectionObserver(function(entries, observer) {
            entries.forEach(entry => {
                if (!entry.isIntersecting) {
                    return;
                } else {
                    entry.target.classList.add('active');
                    observer.unobserve(entry.target);
                }
            });
        }, revealOptions);

        reveals.forEach(reveal => {
            revealOnScroll.observe(reveal);
        });
    }

    // Hero Crossfade Slideshow
    const heroImages = document.querySelectorAll('#hero-slideshow .hero-image');
    if (heroImages.length > 1) {
        let currentImageIndex = 0;
        setInterval(() => {
            heroImages[currentImageIndex].classList.remove('active');
            currentImageIndex = (currentImageIndex + 1) % heroImages.length;
            heroImages[currentImageIndex].classList.add('active');
        }, 4000); // Change every 4 seconds
    }

    // Center Star Slideshow
    const centerSlides = document.querySelectorAll('.center-slideshow .slide');
    if (centerSlides.length > 1) {
        let currentCenterIndex = 0;
        setInterval(() => {
            centerSlides[currentCenterIndex].classList.remove('active');
            currentCenterIndex = (currentCenterIndex + 1) % centerSlides.length;
            centerSlides[currentCenterIndex].classList.add('active');
        }, 4000); // Crossfade every 4 seconds
    }

    // Swatch Hover Tint Effect
    const swatches = document.querySelectorAll('.swatch');
    const collectionGrid = document.querySelector('.collection-grid');
    if (swatches.length > 0 && collectionGrid) {
        swatches.forEach(swatch => {
            swatch.addEventListener('mouseenter', () => {
                // Reset all swatches and highlighted images
                swatches.forEach(s => s.classList.remove('active-swatch'));
                document.querySelectorAll('.grid-item.masked-item').forEach(item => item.classList.remove('is-highlighted'));
                
                // Turn on
                swatch.classList.add('active-swatch');
                const tintColor = swatch.getAttribute('data-tint');
                const imageId = swatch.getAttribute('data-image-id');
                
                if (tintColor) {
                    collectionGrid.style.setProperty('--hover-tint', tintColor);
                    collectionGrid.classList.add('is-tinted');
                }
                if (imageId) {
                    const targetImg = document.getElementById(imageId);
                    const centerStar = document.querySelector('.center-star');
                    if (targetImg && centerStar) {
                        // Temporarily disable transform to get true native position
                        const prevTransition = targetImg.style.transition;
                        targetImg.style.transition = 'none';
                        targetImg.style.transform = 'none';
                        
                        const targetRect = targetImg.getBoundingClientRect();
                        const centerRect = centerStar.getBoundingClientRect();
                        
                        // Restore transition
                        targetImg.style.transition = prevTransition;
                        // Remove inline transform so CSS class can take over
                        targetImg.style.transform = '';
                        
                        const deltaX = (centerRect.left + centerRect.width / 2) - (targetRect.left + targetRect.width / 2);
                        const deltaY = (centerRect.top + centerRect.height / 2) - (targetRect.top + targetRect.height / 2);
                        
                        targetImg.style.setProperty('--tx', `${deltaX}px`);
                        targetImg.style.setProperty('--ty', `${deltaY}px`);
                        
                        // Force reflow so the transition animation plays
                        void targetImg.offsetWidth;
                        
                        targetImg.classList.add('is-highlighted');
                    }
                }
            });

            swatch.addEventListener('mouseleave', () => {
                // Reset all swatches and highlighted images
                swatch.classList.remove('active-swatch');
                document.querySelectorAll('.grid-item.masked-item').forEach(item => item.classList.remove('is-highlighted'));
                collectionGrid.classList.remove('is-tinted');
            });
        });
    }

    // Creations Page Hover Logic
    const creationsGrid = document.querySelector('.creations-grid');
    const creationItems = document.querySelectorAll('.creation-item');
    
    if (creationsGrid && creationItems.length > 0) {
        creationItems.forEach(item => {
            const img = item.querySelector('img');
            const setRatio = () => {
                if (img.naturalWidth && img.naturalHeight) {
                    const ratio = img.naturalWidth / img.naturalHeight;
                    item.style.setProperty('--img-ratio', ratio);
                }
            };
            if (img.complete) {
                setRatio();
            } else {
                img.addEventListener('load', setRatio);
            }

            item.addEventListener('mouseenter', () => {
                const rect = item.getBoundingClientRect();
                const viewportWidth = window.innerWidth;
                const viewportHeight = window.innerHeight;
                
                // Calculate distance from center of item to center of viewport
                const itemCenterX = rect.left + (rect.width / 2);
                const itemCenterY = rect.top + (rect.height / 2);
                
                const viewportCenterX = viewportWidth / 2;
                const viewportCenterY = viewportHeight / 2;
                
                const deltaX = viewportCenterX - itemCenterX;
                const deltaY = viewportCenterY - itemCenterY;
                
                // Set CSS variables for the transform
                item.style.setProperty('--tx', `${deltaX}px`);
                item.style.setProperty('--ty', `${deltaY}px`);
                
                // Force reflow
                void item.offsetWidth;
                
                // Add highlight class and tint grid
                item.classList.add('is-highlighted');
                creationsGrid.classList.add('is-tinted');
            });
            
            item.addEventListener('mouseleave', () => {
                item.classList.remove('is-highlighted');
                creationsGrid.classList.remove('is-tinted');
            });
        });
    }

    // Booking Platform Choice Modal
    const bookingModal = document.getElementById('booking-modal');
    const openBookingModalBtn = document.getElementById('open-booking-modal');
    const closeBookingModalBtn = bookingModal ? bookingModal.querySelector('.booking-modal-close') : null;
    const modalTreatwellBtn = document.getElementById('modal-treatwell-btn');

    if (bookingModal && openBookingModalBtn) {
        const closeBookingModal = () => {
            bookingModal.classList.remove('is-open');
            bookingModal.setAttribute('aria-hidden', 'true');
        };

        openBookingModalBtn.addEventListener('click', () => {
            bookingModal.classList.add('is-open');
            bookingModal.setAttribute('aria-hidden', 'false');
        });

        if (closeBookingModalBtn) {
            closeBookingModalBtn.addEventListener('click', closeBookingModal);
        }

        bookingModal.addEventListener('click', (e) => {
            if (e.target === bookingModal) {
                closeBookingModal();
            }
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && bookingModal.classList.contains('is-open')) {
                closeBookingModal();
            }
        });

        bookingModal.querySelectorAll('a').forEach((link) => {
            link.addEventListener('click', (e) => {
                if (link === modalTreatwellBtn && window.wahanda && wahanda.openOnlineBookingWidget) {
                    e.preventDefault();
                    closeBookingModal();
                    wahanda.openOnlineBookingWidget('https://widget.treatwell.fr/salon/554989/menu/');
                    return;
                }
                closeBookingModal();
            });
        });
    }

    // Creations Video Cards & Lightbox
    const videoCards = document.querySelectorAll('.video-card');
    const videoLightbox = document.getElementById('video-lightbox');
    const videoPlayer = document.getElementById('video-lightbox-player');
    const videoCloseBtn = videoLightbox ? videoLightbox.querySelector('.video-lightbox-close') : null;

    if (videoCards.length > 0) {
        videoCards.forEach((card) => {
            const preview = card.querySelector('video');
            if (preview) {
                card.addEventListener('mouseenter', () => {
                    preview.play().catch(() => {});
                });
                card.addEventListener('mouseleave', () => {
                    preview.pause();
                    preview.currentTime = 0;
                });
            }
            card.addEventListener('click', () => {
                if (!videoLightbox || !videoPlayer) return;
                const src = card.getAttribute('data-video-src');
                if (!src) return;
                if (preview) preview.pause();
                videoPlayer.src = src;
                videoLightbox.classList.add('is-open');
                videoLightbox.setAttribute('aria-hidden', 'false');
                videoPlayer.play().catch(() => {});
            });
        });
    }

    if (videoLightbox && videoPlayer) {
        const closeVideoLightbox = () => {
            videoPlayer.pause();
            videoPlayer.removeAttribute('src');
            videoPlayer.load();
            videoLightbox.classList.remove('is-open');
            videoLightbox.setAttribute('aria-hidden', 'true');
        };
        if (videoCloseBtn) {
            videoCloseBtn.addEventListener('click', closeVideoLightbox);
        }
        videoLightbox.addEventListener('click', (e) => {
            if (e.target === videoLightbox) {
                closeVideoLightbox();
            }
        });
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && videoLightbox.classList.contains('is-open')) {
                closeVideoLightbox();
            }
        });
    }

    // Diploma Lightbox
    const diplomaThumb = document.getElementById('diploma-img');
    const diplomaLightbox = document.getElementById('diploma-lightbox');
    const diplomaCloseBtn = diplomaLightbox ? diplomaLightbox.querySelector('.video-lightbox-close') : null;

    if (diplomaThumb && diplomaLightbox) {
        const closeDiplomaLightbox = () => {
            diplomaLightbox.classList.remove('is-open');
            diplomaLightbox.setAttribute('aria-hidden', 'true');
        };
        diplomaThumb.addEventListener('click', () => {
            diplomaLightbox.classList.add('is-open');
            diplomaLightbox.setAttribute('aria-hidden', 'false');
        });
        if (diplomaCloseBtn) {
            diplomaCloseBtn.addEventListener('click', closeDiplomaLightbox);
        }
        diplomaLightbox.addEventListener('click', (e) => {
            if (e.target === diplomaLightbox) {
                closeDiplomaLightbox();
            }
        });
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && diplomaLightbox.classList.contains('is-open')) {
                closeDiplomaLightbox();
            }
        });
    }

    // Set initial language to ensure tooltips are populated
    setLanguage(currentLang);
});
