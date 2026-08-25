# 6. Armes, Champions, Combat, Ville, Alliance, Commerce

> Ce fichier détaille les grands systèmes du jeu au-delà des salles, de la recherche et de
> l'équipage : les **armes**, les **champions** (héros), les **systèmes de combat**, la
> **ville**, l'**alliance** (guilde du commerce) et le **commerce**.

---

## PARTIE A — LES ARMES

### Vue d'ensemble
Les **armes** sont l'équipement offensif des **champions**. Chaque champion peut être équipé
d'une arme qu'il faut obtenir, améliorer et optimiser.

### Les 16 armes (identifiants)
Les armes sont identifiées par des codes `vx_recruit_weapon_XXXXX` regroupés en 3 séries :

| Série | Codes | Note |
|-------|-------|------|
| **1xx** | 10101, 10201, 10301, 11101, 11201 | Armes de base |
| **2xx** | 20101, 20201, 20301, 21201 | Armes intermédiaires |
| **3xx** | 30101, 30201, 30301, 31201 | Armes avancées |

### Système d'amélioration des armes
- On obtient une arme (ex. « Obtenir une arme »).
- On **optimise** l'arme avec des **matériaux** (EXP d'arme).
- Les matériaux d'EXP :
  - **Module d'arme à feu I** (petit) : petite quantité d'EXP.
  - **Module d'arme à feu II** (moyen) : stocke de l'EXP.
  - **Module d'arme à feu III** (grand) : incarnation technologique de nombreuses années.
- On monte le **niveau** de l'arme et on améliore ses **compétences**.
- Panels : `panel_hero_weapon_details`, `panel_hero_weapon_skill_info`,
  `panel_hero_weapon_upgrade_preview`.

> **Note** : les noms individuels des 16 armes ne sont pas exposés dans la localisation
> (ils sont dans les configs chiffrées), mais leurs identifiants et le système complet le sont.

---

## PARTIE B — LES CHAMPIONS (héros)

### Vue d'ensemble
Les **champions** sont des héros jouables. Ils ont chacun **un mode TPS** (combat à la
troisième personne, avec compétences actives) et des **compétences SLG** (stratégie en
grille/carte). Ils sont recrutés et montés en niveau.

### Les 18 champions (noms + compétences)

#### Lani Verita (10001)
- **TPS** — Compétence : Explosion mortelle · Ultime : Coup de grâce · Passive : Marque de mort · Dash : Démarche furtive
- **SLG** : Course-poursuite, Surveillance des comportements, Édit impérial, Autorité approuvée

#### Steward Aimes (10002)
- Champion présent dans les données (compétences détaillées non exposées).

#### Kama Moaï (10003)
- **TPS** — Compétence : Triple rafale · Ultime : Rugissement du tonnerre · Passive : Concentration du chasseur · Dash : Intégration sol/air
- **SLG** : Frappes précises, Sagesse spatiale, Intuition de la bête, Instincts de survie

#### Riian Dessos (10004)
- **TPS** — Compétence : Tir rapide · Ultime : Pluie de destruction · Passive : Allure rapide · Dash : Glissade sprintée
- **SLG** : Munitions explosives, Village galactique, Munitions fétiches, Bénédiction du sanctuaire

#### Lucius Pullo (10005)
- **TPS** — Compétence : Protection loyale · Ultime : Domaine de guerre · Passive : Alerte maximale · Dash : Résistance au sprint
- **SLG** : Puissance de feu concentrée, Maître des armes, Pouvoir écrasant, Synchronisation tactique

#### Klara (10006)
- **TPS** — Compétence : Approvisionnement coordonné · Ultime : Matrice de faisceau · Passive : Soin d'urgence · Dash : Saut énergique
- **SLG** : Nano-réparation, Synchronisation quantique, Surcharge de puissance, Analyse des faiblesses

#### Jodie Béart (10007)
- **TPS** — Compétence : Boule foudroyante · Ultime : Tempête holographique · Passive : Analyse de déconstruction · Dash : Sprint holographique
- **SLG** : Poursuite à la trace, Balise du champ de bataille, Perspicacité perçante, Au-dessus de tout soupçon, Rapidité

#### Zora Domini (10008)
- **TPS** — Compétence : Vortex d'ordre · Ultime : Bombardement · Passive : Puissance++ · Dash : Saut-éclair
- **SLG** : Décret inflexible, Poignée puissante, Regard vengeur, Vengeance amère, Médiateur d'Helicon

#### Phade (10009)
- **TPS** — Compétence : Blocage de pulsations · Ultime : Esprit combatif · Passive : Appel du devoir · Dash : Évasion rapide
- **SLG** : Commandement de l'arrière-ligne, « Protège-moi ! », Posture agressive, Bravade

#### Aliya (10010)
- **TPS** — Ultime : Infusion de conviction · Passive : Renforcement intense
- **SLG** : Principes directeurs, Effusion de sagesse, Soins du Luminisme, Épiphanie du champ de bataille, Haine enragée

#### Eva von Trier (10011)
- **TPS** — Compétence : Manipulation · Ultime : Flagellation · Passive : Douleur nutritive
- **SLG** : Amour vache, « Concentration ! », Imprégné de l'instant présent, Caisse de ravitaillement, Murmures du dominateur

#### Cocoon (10012)
- **TPS** — Ultime : Garde impérial · Passive : Ne jamais se replier
- **SLG** : Conscience du danger, Résultat de formation, Sincérité, Bouclier gardien, Main charitable

#### (10013)
- **SLG** : Malédiction stellaire, Enchevêtrement gravitationnel, Liaison de matière noire, Emprisonnement éthéré, Corruption astrale
- (champion dont le nom n'est pas exposé dans cette extraction)

#### Ajita (10016)
- **TPS** — Compétence : Plus rapide, plus haut, plus fort ! · Ultime : Survoltage ! · Passive : Frappe mortelle !
- **SLG** : « Échauffement ! », L'un après l'autre, « Que la fête commence ! », État de flux

#### Remy Leander (10017)
- Champion présent dans les données (compétences détaillées non exposées).

#### Evan Rogers (10019)
- **TPS** — Compétence : Besoin de tuer · Ultime : Machine à tuer · Passive : Chasse glaciale
- **SLG** : Place à la chasse, Compétence d'expert, Attaque stratégique, Désir de tuer, Sans pitié

#### Lily (10022)
- **TPS** — Compétence : Frappe ! · Ultime : Supernova ! · Passive : Folie de la création
- **SLG** : Effet de rupture, Maître de l'explosion, Réaction en chaîne, Tir à effet surprise

#### Doug Rockwell (10023)
- **TPS** — Compétence : Bombe convergente · Ultime : Dur à cuire · Passive : Expérimenté
- **SLG** : Réponse à la crise, Raid du vétéran, Défense de maître, Maître de la survie

#### Ramos Moaï (10025)
- Champion présent dans les données (compétences détaillées non exposées).

> **À noter** : certaines entrées (10013, et les codes 10007102/10010102/...) correspondent à
> des champions ou des variantes d'éveil dont les noms ne sont pas tous exposés.

### Progression des champions
- **Promotion** (étoiles) : `Hero_ui_name_hero_star`
- **Compétences** : montées en niveau et **éveillées** (compétences « : éveillé »)
- **Armes** : améliorées avec l'EXP d'arme
- **Recrutement** : `panel_crew_recruit`, `panel_hero_glory_upgrade`

---

## PARTIE C — LES SYSTÈMES DE COMBAT

### Le vaisseau amiral au combat
- Le vaisseau amiral est **l'unité de combat principale** : construisez votre flotte selon
  son **style** (le style du flagship détermine le style de la flotte).
- Les **3 styles** ont des **contres** : utiliser un style qui contre l'ennemi inflige plus
  de dégâts.

### Les vaisseaux de combat
- Produits dans les chantiers navals, classés par **type** (cinétique/faisceau/ionique)
  et **tier** (T1-T3). Voir fichier 3.

### Buffs de combat (améliorations)
| Buff | Effet |
|------|-------|
| Collecte rapide | Augmente le rendement des lasers extracteurs |
| Boost de ressources (vivres/métal/eau) | Augmente la vitesse de production des salles |
| Boost de Rayonnant primaire | Augmente l'ATQ de champion en bataille Rayonnant |
| Inquisiteur de l'église | Augmente les dégâts infligés aux sbires de l'Ascendance |
| Renforcement de récompense | Coupons de la guilde provenant des dons |
| Renforcement d'assistance | Effet du renforcement d'assistance de la guilde |
| Protection novice / Bouclier planétaire / Refuge interstellaire / Retour inéluctable | Protections diverses |

### Modes de combat
- **TPS** : combat de champion à la troisième personne (dash, compétences, ultime, passive).
- **SLG** : combat de flotte stratégique en carte (formations, projectiles).
- **Galaxy (combat spatial)** : formations d'avions/vaisseaux, projectiles, drones
  (système `Foundation.GalaxyPlay`).
- **Raids** : attaque en équipes de raid (voir recherches d'alliance).
- **Ports stellaires / forteresses** : siège et défense de ports (PvP d'alliance).
- **Défense de route commerciale** : événement d'alliance (AllianceBoss).
- **Donjon (Dungeon)** : contenu PvE narratif (journaux de Gray, le Rayonnement primaire).

---

## PARTIE D — LA VILLE

### Vue d'ensemble
Le vaisseau amiral fait office de **ville/base**. On y construit et améliore des **salles**
(voir fichier sur les salles). Le système de « ville » gère l'upgrade de ces installations.

### Éléments de la ville
- **Upgrade de salle** : `panel_city_room_upgrade_result`, `panel_city_upgrade_stage`,
  `panel_city_upgrade_successful`.
- **Cœur énergétique** : détermine le niveau max des constructions.
- **Salles économiques** : production de ressources (vivres, métal, eau, énergie).
- Les **buffs de ressources** augmentent la production des salles de traitement alimentaire,
  de fusion et de circulation de l'eau.

---

## PARTIE E — L'ALLIANCE (guilde du commerce)

### Vue d'ensemble
Les joueurs se regroupent en **guilde du commerce**. L'alliance apporte des bonus partagés
et permet le **PvP d'alliance**.

### Les fonctions d'alliance
- **Recrutement** : publier/membre/recruteur (panels de recrutement de guilde).
- **Technologie d'alliance** : recherches partagées (voir fichier 2).
- **Bureau de liaison des guildes** (salle 25) : assistances de guilde, ATQ/DÉF des raids.
- **Déclaration de guerre** : la guilde peut déclarer la guerre (recherches 20-21).
- **Ralliements** : la guilde lance des ralliements contre les ports ennemis (recherche 22).
- **Défense de route commerciale** : événement de guilde (AllianceBoss) où l'on défend
  une route commerciale ; la configuration de la flotte y est figée.
- **Coupons de guilde** : obtenus via les dons (renforcement de récompense).

### Bonus d'alliance
- Renforcement d'assistance, coupons de dons.
- Recherches de raid (attaque/défense/INT d'équipe de raid).

---

## PARTIE F — LE COMMERCE

### Vue d'ensemble
Le commerce (expédition commerciale) est un pilier économique du jeu : on envoie des
cargaisons, on réalise des commissions et on récupère des ressources.

### Le système d'expédition
- **Expédition commerciale** : envoyez un **navire de cargaison** vers des systèmes stellaires.
- **Commandes standard** et **commandes urgentes** (actualisables avec des « ensembles de
  commandes urgentes »).
- **Distance** : plus le système est lointain, plus l'expédition est longue.
- **Charge utile** : détermine la quantité transportable (vaisseaux amiraux et de combat).

### Les commissions (Event Trader)
Ce sont des tâches variées à accomplir :
- Détruire un **sanctuaire de l'Ascendance**.
- Détruire un **vaisseau de tributs**.
- Éliminer un **sbire de l'Ascendance** (avec une prime).
- Aider des alliés (et recevoir des cadeaux).
- Piller une **épave** avec ses alliés.
- Commissions personnelles confiées par les champions.
- Batailles décisives contre des ennemis.

### Le piratage et l'investissement
- **Pirater** : volez un objet aléatoire dans les récompenses de la commande d'une cible.
- **Investir** : récupérez aléatoirement un objet des récompenses de commande d'un allié
  (et recevez des dividendes).
- **Récupération en groupe** : événement où plusieurs commerçants récupèrent un vaisseau
  cassé ; au-delà de 5 participants, l'un d'eux reçoit une récompense surprise.

### Ressources commerciales
- **Pièces galactiques** (amélioration du flagship).
- **Coupons de la guilde du commerce** (dons, récompenses).
- **Dividendes de salaire** : terminer des commissions quotidiennes pour gagner des dividendes.
- Coffres de récompenses pour les meilleurs commerçants.

---

## RÉCAPITULATIF GÉNÉRAL DES 6 SYSTÈMES

| Système | Point clé |
|---------|-----------|
| **Armes** | 16 armes (3 séries), améliorées avec l'EXP d'arme |
| **Champions** | 18 héros, compétences TPS + SLG, promotion et éveil |
| **Combat** | Vaisseau amiral + vaisseaux + modes TPS/SLG/Galaxy + raids/ports |
| **Ville** | Salles du vaisseau à construire et améliorer |
| **Alliance** | Guilde du commerce, technologies partagées, guerres et ralliements |
| **Commerce** | Expéditions, commissions, piratage, investissement, récupération |

> **Note** : les valeurs numériques exactes (dégâts, bonus, coûts, temps) ne sont pas
> accessibles (configs chiffrées du jeu). Informations issues de la localisation officielle
> et du code du jeu.
