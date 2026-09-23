import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { WESTERN_TRANSLATIONS } from './locales-arena-trap/group-western.js';
import { NORDIC_SLAVIC_TRANSLATIONS } from './locales-arena-trap/group-nordic-slavic.js';
import { ASIAN_TRANSLATIONS } from './locales-arena-trap/group-asian.js';
import { MIDEAST_TRANSLATIONS } from './locales-arena-trap/group-mideast.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const LOCALES_DIR = path.resolve(__dirname, '../public/locales');

export const BASE_TRANSLATIONS = {
  en: {
    "arena_trap_title": "The Mathematical Trap: How Foundation Galactic Frontier Weaponizes Guild Pressure and Broken Arena Math",
    "arena_trap_desc": "A mathematical breakdown of Valor Arena scoring, asymmetric defensive penalties, artificial daily point deficits, and a proposal for a sustainable competitive model.",
    "arena_trap_intro": "If you are grinding the Valor Arena in Foundation: Galactic Frontier, you already know the sinking feeling of logging in to find hours of disciplined play completely erased overnight.\n\nWhat many players write off as bad luck or poor defensive RNG is, in reality, a meticulously tuned economic extraction machine. By stacking predatory scoring formulas on top of rigid ticket limits and peer-enforced guild leaderboards, the developers have crafted one of the most aggressive dark patterns in modern mobile 4X gaming.\n\nHere is the exact mathematical breakdown of how this trap works, and how the studio could replace it with a sustainable model where free players, spenders, whales, and developers all win.",
    "arena_trap_asym_hdr": "The Anatomy of the Asymmetry: +9 vs. -50",
    "arena_trap_asym_txt1": "The core deception begins with individual match scoring. An audit of standard battle logs reveals a baseline reward of just +9 points for beating viable, peer-level fleets sitting between 3.8M and 4.5M power.\n\nNow look at the defensive logs. When an identical rival fleet at 4.36M power attacks and beats your fleet, the penalty is not scaled to a mirror match. You take the maximum hit: -50 points.",
    "arena_trap_asym_formula": "1 Mirror Defense Loss (-50 pts) = 6 Flawless Offense Wins (+9 × 6 = +54 pts)",
    "arena_trap_asym_txt2": "To break even from a single loss against an opponent at your exact level, you need six consecutive victories without a single tactical blunder.\n\nWorse, the penalty scaling is completely inverted:\n• When a leviathan fleet at 6.86M power attacks you, you lose 42 points.\n• Against a 5.90M fleet, you lose 32 points.\n• Against a peer-level fleet at 4.36M, you absorb the maximum loss of 50 points.\n\nThe system punishes players the hardest in the exact bracket where competitive balance should be tightest, while softening the blow against spenders who outscale you by millions.",
    "arena_trap_deficit_hdr": "The Engineered Daily Deficit",
    "arena_trap_deficit_txt": "This scoring curve becomes toxic when paired with daily ticket caps:\n• Free daily attacks: 3\n• Free daily rematch: 1\n\nIf a dedicated free-to-play or light-spending commander logs in, selects viable targets, and executes three flawless attacks at +9 points each, their gross return is +27 points.\n\nThen they log off. During the night, a single defensive loss hits for -50 points. The player wakes up at a net loss of -23 points for the day, despite having maintained a 100% win rate on offense.\n\nEven the Rematch mechanic is an illusion. Beating that rival in a revenge duel awards a measly +11 points. They took 50; you claw back 11. You remain at a net -39 point deficit against an opponent you proved you could beat.",
    "arena_trap_paywall_hdr": "The Paywall Funnel: 100 to 1,600 Credits",
    "arena_trap_paywall_txt": "Because the game enforces negative point drift on free entries, players who want to maintain their rank are forced into the shop.\n\nThe first purchased entries cost 100 credits, but each subsequent refresh rapidly escalates: 200, 400, 800, all the way up to 1,600 credits per attempt across 14 purchasable battles. Players are not paying for luxury upgrades or faster cosmetic unlocks; they are paying a recurring daily ransom simply to prevent their baseline Elo from bleeding out.",
    "arena_trap_guild_hdr": "The Social Trap: Weaponizing Guild Pride",
    "arena_trap_guild_txt": "The dark pattern culminates in the Commerce Guild Glory Leaderboard.\n\nThe game does not calculate a guild's total collective points. Instead, it sorts alliances by a strict tier cutoff: number of players in the Top 1-10, then Top 11-30, then Top 31-100.\n\nThe result is blatantly anti-community:\n• A coordinated alliance fields 29 active commanders inside the Top 100 (1 in Top 10, 7 in Top 11-30, 21 in Top 31-100).\n• A rival alliance fields only 17 commanders.\n• Yet, because the rival alliance has 2 players in the Top 10 versus the first alliance's 1, the rival takes 3rd place while the broader alliance is pushed down to 4th.\n\nThe rewards tied to this arbitrary threshold amplify the damage:\n• Top 1: 1,000 Computational Components, 800 Valor Coins, 400,000 Guild Vouchers.\n• Top 4: 400 Computational Components, 300 Valor Coins, 100,000 Guild Vouchers.\n\nComputational Components gate cutting-edge research trees. By starving the 4th-place guild of 60% of these critical items, the game ensures that only top-tier alliances can keep upgrading fleet stats, locking in a permanent technological snowball.\n\nWhen a single defensive loss (-50 points) can knock a member from 10th to 11th place, that single drop instantly demotes their entire guild off the podium. The psychological weight transforms from personal frustration into guild-wide shame, compelling commanders to burn 1,600 credits on emergency refills to avoid letting down their teammates.",
    "arena_trap_fix_hdr": "The Fix: A Balanced 4-Way Win Model",
    "arena_trap_fix_txt": "Game economies do not need predatory coercion to generate revenue. Sustainable retention comes from fair rules and meaningful progression. Here is how Foundation: Galactic Frontier can realign its arena so that free players, spenders, whales, and the studio all profit:\n\n1. Restore Elo Symmetry & Reversible Revenge\n• True Parity: Equal-power fights (±5% fleet strength) must use symmetric payouts: +18 / -18 points.\n• Legitimate Revenge: Beating an opponent through the daily rematch must restore 100% of the lost points from that encounter, neutralizing the defensive hit.\n• Loss Ceiling: Cap unprompted offline defensive losses at a maximum of two scored defeats per 24-hour cycle. Additional attacks yield arena badges for the defender without tanking their ladder rank.\n\n2. Replace Tiered Brackets with Cumulative Guild Glory\nAbolish the flawed lexicographical sorting. Guilds should earn glory points based on every member inside the Top 100:\n• Ranks 1-10: 100 down to 55 points each.\n• Ranks 11-30: 50 down to 31 points each.\n• Ranks 31-100: 30 down to 1 point each.\n\nUnder this system, a coordinated alliance with 29 active, high-performing members can legitimately outscore a smaller alliance leaning on two isolated spenders. Collective coordination finally matters.",
    "arena_trap_tbl_hdr_segment": "Player Segment",
    "arena_trap_tbl_hdr_changes": "System Changes",
    "arena_trap_tbl_hdr_value": "Monetization / Value Delivered",
    "arena_trap_tbl_r1_c1": "Free-to-Play",
    "arena_trap_tbl_r1_c2": "5 free daily tickets (up from 3); baseline gains allow steady progress with a 60%+ win rate.",
    "arena_trap_tbl_r1_c3": "High server activity, rapid matchmaking, optional rewarded ads for extra rerolls.",
    "arena_trap_tbl_r2_c1": "Low / Mid Spenders",
    "arena_trap_tbl_r2_c2": "Elimination of 1,600-credit ransom tickets. Introduction of a monthly Valor Pass ($9.99/mo) granting a 30% defensive point shield and 2 extra rematch tokens.",
    "arena_trap_tbl_r2_c3": "Steady, recurring subscription revenue built on comfort and peace of mind rather than panic.",
    "arena_trap_tbl_r3_c1": "Whales",
    "arena_trap_tbl_r3_c2": "Cross-server Apex League unlocked above 6.0M fleet power, featuring dedicated seasonal leaderboards, exclusive animated fleet skins, and broadcasted replays.",
    "arena_trap_tbl_r3_c3": "Elite status and peer recognition against other heavy spenders without needing to farm lower-tier players.",
    "arena_trap_tbl_r4_c1": "Development Studio",
    "arena_trap_tbl_r4_c2": "Removal of dark patterns, reduction of player churn, and predictable Monthly Recurring Revenue (MRR).",
    "arena_trap_tbl_r4_c3": "Higher long-term Customer Lifetime Value (LTV) and an active, vocal community that recommends the game.",
    "arena_trap_conclusion_hdr": "Conclusion",
    "arena_trap_conclusion_txt": "Pitting guildmates against each other through artificial deficits and punishing -50 point penalties is an outdated monetization trap. Foundation: Galactic Frontier has deep tactical systems and strong community appeal.\n\nBy ditching zero-sum punishment in favor of transparent Elo, collective guild scoring, and value-driven battle passes, the game can protect its competitive integrity while securing a far more lucrative, loyal player base."
  },
  fr: {
    "arena_trap_title": "Le piège mathématique : comment Foundation Galactic Frontier instrumentalise la pression de guilde et une arène déséquilibrée",
    "arena_trap_desc": "Analyse mathématique complète du barème de l'Arène de la Bravoure, des pénalités défensives asymétriques, du déficit quotidien artificiel et proposition d'un modèle vertueux à 4 gagnants.",
    "arena_trap_intro": "Si vous gravissez l'Arène de la Bravoure dans Foundation: Galactic Frontier, vous connaissez déjà ce sentiment de dépit en vous connectant le matin pour découvrir que des heures de jeu rigoureux ont été effacées pendant la nuit.\n\nCe que beaucoup de commandants prennent pour de la malchance ou de la mauvaise RNG défensive constitue en réalité une machine d'extraction économique méticuleusement calibrée. En superposant des formules de score prédatrices, des limites strictes de tickets quotidiens et des classements de guilde fondés sur la pression sociale, les développeurs ont créé l'un des dark patterns les plus agressifs du 4X mobile moderne.\n\nVoici la décomposition mathématique exacte de ce piège, et comment le studio pourrait le remplacer par un modèle durable et équilibré où joueurs gratuits, investisseurs raisonnables, baleines et développeurs sont tous gagnants.",
    "arena_trap_asym_hdr": "L'anatomie de l'asymétrie : +9 vs. -50",
    "arena_trap_asym_txt1": "L'illusion commence dès le score individuel des combats. L'audit des journaux de bataille révèle un gain standard d'à peine +9 points lors d'une victoire contre une flotte équivalente située entre 3,8M et 4,5M de puissance.\n\nRegardez maintenant vos rapports défensifs. Lorsqu'une flotte rivale équivalente à 4,36M de puissance attaque et bat votre flotte en défense, la pénalité n'est nullement équilibrée pour un match miroir : vous subissez la perte maximale de -50 points.",
    "arena_trap_asym_formula": "1 Défaite défensive miroir (-50 pts) = 6 Victoires parfaites en attaque (+9 × 6 = +54 pts)",
    "arena_trap_asym_txt2": "Pour simplement compenser une seule défaite contre un joueur de votre niveau exact, vous devez enchaîner six victoires parfaites sans la moindre erreur tactique.\n\nPire encore, l'échelle des pénalités est complètement inversée :\n• Lorsqu'une flotte écrasante à 6,86M de puissance vous attaque, vous perdez 42 points.\n• Contre une flotte à 5,90M, vous perdez 32 points.\n• Contre une flotte équivalente à 4,36M, vous absorbez la perte maximale de 50 points.\n\nLe système sanctionne le plus durement les joueurs précisément dans la tranche où l'équilibre compétitif devrait être le plus équitable, tout en atténuant l'impact des attaques subies par des investisseurs qui vous surpassent de plusieurs millions.",
    "arena_trap_deficit_hdr": "Le déficit quotidien programmé",
    "arena_trap_deficit_txt": "Cette courbe de score devient toxique lorsqu'elle est combinée aux plafonds quotidiens d'entrées :\n• Attaques quotidiennes gratuites : 3\n• Revanche quotidienne gratuite : 1\n\nSi un commandant free-to-play ou modéré se connecte, sélectionne des cibles viables et réussit trois attaques parfaites à +9 points chacune, son gain brut s'élève à +27 points.\n\nPuis il se déconnecte. Pendant la nuit, une seule défaite défensive lui coûte -50 points. Le joueur se réveille avec une perte nette de -23 points sur la journée, malgré un taux de victoire parfait de 100% en attaque.\n\nMême la mécanique de Revanche est un leurre. Vaincre cette flotte rivale lors d'un duel de revanche ne rapporte que +11 points. L'adversaire vous en a pris 50 ; vous n'en récupérez que 11. Vous restez avec un déficit net de -39 points contre un joueur que vous venez pourtant de battre.",
    "arena_trap_paywall_hdr": "L'entonnoir du paywall : de 100 à 1 600 crédits",
    "arena_trap_paywall_txt": "Parce que le jeu impose une dérive négative des points sur les entrées gratuites, les commandants souhaitant maintenir leur rang sont poussés vers la boutique.\n\nLes premiers tickets supplémentaires coûtent 100 crédits, mais chaque rafraîchissement augmente rapidement : 200, 400, 800, jusqu'à 1 600 crédits par tentative sur un total de 14 combats achetables. Les joueurs ne paient pas pour des options cosmétiques ou des gains de confort, ils paient une rançon quotidienne récurrente simplement pour éviter que leur classement Elo ne s'effondre.",
    "arena_trap_guild_hdr": "Le piège social : instrumentaliser la fierté de guilde",
    "arena_trap_guild_txt": "Le dark pattern atteint son paroxysme avec le classement de Gloire de la Guilde Commerciale.\n\nLe jeu ne calcule pas le total cumulé des points d'une alliance. Il classe les alliances selon un découpage strict par paliers : nombre de membres dans le Top 1-10, puis dans le Top 11-30, puis dans le Top 31-100.\n\nLe résultat est profondément néfaste pour la communauté :\n• Une alliance très coordonnée place 29 commandants actifs dans le Top 100 (1 dans le Top 10, 7 dans le Top 11-30, 21 dans le Top 31-100).\n• Une alliance rivale n'en compte que 17 au total.\n• Pourtant, parce que l'alliance rivale compte 2 joueurs dans le Top 10 contre 1 seul pour la première, cette rivale décroche la 3e place tandis que l'alliance collectivement plus performante est reléguée à la 4e place.\n\nLes récompenses associées à ce seuil arbitraire aggravent la fracture :\n• Top 1 : 1 000 composants informatiques, 800 pièces de bravoure, 400 000 bons de guilde.\n• Top 4 : 400 composants informatiques, 300 pièces de bravoure, 100 000 bons de guilde.\n\nLes composants informatiques verrouillent l'accès aux arbres technologiques de pointe. En privant la 4e guilde de 60% de ces ressources critiques, le jeu garantit que seules les alliances de tête continuent d'améliorer leurs statistiques de flotte, verrouillant ainsi un effet boule de neige technologique permanent.\n\nLorsqu'une seule défaite défensive (-50 points) peut rétrograder un membre de la 10e à la 11e place, cette baisse prive instantanément toute sa guilde du podium. La frustration individuelle se transforme en sentiment de culpabilité collective, poussant les commandants à dépenser 1 600 crédits en recharges d'urgence pour ne pas pénaliser leurs coéquipiers.",
    "arena_trap_fix_hdr": "La solution : un modèle équilibré à 4 gagnants",
    "arena_trap_fix_txt": "Une économie de jeu vidéo n'a pas besoin de coercition prédatrice pour générer des revenus. Une rétention durable découle de règles équitables et d'une progression gratifiante. Voici comment Foundation: Galactic Frontier peut rééquilibrer son arène pour que joueurs gratuits, investisseurs, baleines et développeurs y trouvent tous leur compte :\n\n1. Rétablir la symétrie Elo et une revanche réversible\n• Parité authentique : les combats à puissance égale (±5% d'écart) doivent appliquer des gains et pertes symétriques : +18 / -18 points.\n• Revanche légitime : vaincre un adversaire lors de la revanche quotidienne doit restituer 100% des points perdus lors de cette attaque, neutralisant le coup défensif.\n• Plafond de pertes : limiter les pertes défensives passives à un maximum de deux défaites comptabilisées par cycle de 24 heures. Les attaques supplémentaires accordent des insignes au défenseur sans détruire son classement.\n\n2. Remplacer les paliers arbitraires par une gloire de guilde cumulative\nSupprimer le tri lexicographique biaisé. Les guildes devraient accumuler des points de gloire pour chaque membre présent dans le Top 100 :\n• Rangs 1-10 : de 100 à 55 points chacun.\n• Rangs 11-30 : de 50 à 31 points chacun.\n• Rangs 31-100 : de 30 à 1 point chacun.\n\nAvec ce barème, une alliance soudée de 29 membres actifs et engagés surpasse légitimement une alliance plus réduite reposant sur deux très gros investisseurs isolés. La coordination collective retrouve toute sa valeur.",
    "arena_trap_tbl_hdr_segment": "Profil de joueur",
    "arena_trap_tbl_hdr_changes": "Ajustements du système",
    "arena_trap_tbl_hdr_value": "Monétisation / Valeur créée",
    "arena_trap_tbl_r1_c1": "Free-to-Play",
    "arena_trap_tbl_r1_c2": "5 tickets quotidiens gratuits (au lieu de 3) ; gains de base permettant une progression régulière avec un taux de victoire supérieur à 60%.",
    "arena_trap_tbl_r1_c3": "Forte activité des serveurs, matchmaking rapide, publicités récompensées optionnelles pour des relances de cibles.",
    "arena_trap_tbl_r2_c1": "Investisseurs modérés",
    "arena_trap_tbl_r2_c2": "Suppression des tickets excessifs à 1 600 crédits. Mise en place d'un Pass Bravoure mensuel (9,99 $/mois) accordant un bouclier défensif de 30% sur les points et 2 jetons de revanche supplémentaires.",
    "arena_trap_tbl_r2_c3": "Revenus d'abonnement réguliers et prévisibles, fondés sur la sérénité et le confort de jeu plutôt que sur l'angoisse de perdre son rang.",
    "arena_trap_tbl_r3_c1": "Baleines (Whales)",
    "arena_trap_tbl_r3_c2": "Ligue Apex interserveurs débloquée au-delà de 6,0M de puissance, avec classements saisonniers dédiés, skins de flotte animés exclusifs et rediffusions de combats.",
    "arena_trap_tbl_r3_c3": "Statut d'élite et reconnaissance face à d'autres investisseurs de premier plan, sans avoir besoin de farmer les joueurs de rangs inférieurs.",
    "arena_trap_tbl_r4_c1": "Studio de développement",
    "arena_trap_tbl_r4_c2": "Élimination des dark patterns, réduction drastique de l'attrition des joueurs (churn) et revenus récurrents mensuels (MRR) stables.",
    "arena_trap_tbl_r4_c3": "Valeur vie client (LTV) accrue sur le long terme et communauté enthousiaste qui recommande activement le jeu.",
    "arena_trap_conclusion_hdr": "Conclusion",
    "arena_trap_conclusion_txt": "Mettre les membres d'une guilde sous pression par des déficits artificiels et des pénalités punitives de -50 points est un modèle de monétisation dépassé. Foundation: Galactic Frontier dispose d'une réelle profondeur tactique et d'un potentiel communautaire remarquable.\n\nEn abandonnant ce système punitif au profit d'un classement Elo transparent, d'un score de guilde collectif et de passes de combat valorisants, le jeu peut préserver son intégrité compétitive tout en fidélisant une base de joueurs bien plus engagée et pérenne."
  }
};

export const ALL_TRANSLATIONS = {
  ...BASE_TRANSLATIONS,
  ...WESTERN_TRANSLATIONS,
  ...NORDIC_SLAVIC_TRANSLATIONS,
  ...ASIAN_TRANSLATIONS,
  ...MIDEAST_TRANSLATIONS
};

const REQUIRED_LANGS = [
  'en', 'fr', 'ko', 'de', 'ja', 'zh', 'pl', 'it', 'uk', 'es', 'pt', 'fi', 'sv', 'nb',
  'zh-tw', 'nl', 'id', 'tr', 'vi', 'ru', 'th', 'ms', 'ar'
];

const REQUIRED_KEYS = Object.keys(BASE_TRANSLATIONS.en);

console.log(`Starting sync for ${REQUIRED_LANGS.length} languages and ${REQUIRED_KEYS.length} keys...`);

// 1. Validate complete coverage and content rules
for (const lang of REQUIRED_LANGS) {
  if (!ALL_TRANSLATIONS[lang]) {
    throw new Error(`Missing translations for required language: ${lang}`);
  }
  const dict = ALL_TRANSLATIONS[lang];
  for (const key of REQUIRED_KEYS) {
    if (!dict[key] || typeof dict[key] !== 'string') {
      throw new Error(`Language '${lang}' missing key '${key}'!`);
    }
    const val = dict[key];
    if (val.includes('—')) {
      throw new Error(`Language '${lang}' key '${key}' contains em-dash (—)!`);
    }
    if (val.includes('–')) {
      throw new Error(`Language '${lang}' key '${key}' contains en-dash (–)!`);
    }
    if (val.includes('[cite:')) {
      throw new Error(`Language '${lang}' key '${key}' contains citation marker!`);
    }
    if (val.toLowerCase().includes('blackfish') || val.includes('[RISE]')) {
      throw new Error(`Language '${lang}' key '${key}' contains player name!`);
    }
  }
}

console.log('✓ Validation passed: 23 languages, 0 em/en dashes, 0 citations, 0 player names.');

// 2. Inject into public/locales/<lang>/translation.json
for (const lang of REQUIRED_LANGS) {
  const filePath = path.join(LOCALES_DIR, lang, 'translation.json');
  if (!fs.existsSync(filePath)) {
    throw new Error(`File does not exist: ${filePath}`);
  }
  const raw = fs.readFileSync(filePath, 'utf8');
  const data = JSON.parse(raw);
  if (!data.tips) {
    data.tips = {};
  }
  const dict = ALL_TRANSLATIONS[lang];
  for (const [k, v] of Object.entries(dict)) {
    data.tips[k] = v;
  }
  fs.writeFileSync(filePath, JSON.stringify(data, null, 4) + '\n', 'utf8');
  console.log(`✓ Updated ${lang}/translation.json`);
}

console.log('All 23 translation files updated successfully!');
