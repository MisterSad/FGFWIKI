# 3. Vaisseaux de combat — types et tiers

## Vue d'ensemble

Les **vaisseaux de combat** sont les unités militaires de votre flotte, produites dans
les **chantiers navals** (salles 12, 15 et 16 du vaisseau). Ils sont classés selon :

- **Le type** (genre d'arme) : **Cinétique**, **Faisceau**, **Ionique**.
- **Le tier** (niveau) : **T1, T2, T3** (plus le tier est élevé, plus le vaisseau est puissant).

Chaque combinaison type + tier a un vaisseau spécifique avec un nom unique.

---

## Le triangle de types (avantages/faiblesses)

Les trois types de vaisseaux forment un **triangle d'avantages** semblable à « pierre-papier-ciseaux » :

```
        CINÉTIQUE
         /      \
    bat ION      bat FAISCEAU
        |           |
        v           v
        FAISCEAU → bat → CINÉTIQUE
```

Autrement dit :
- **Cinétique** est **avantageux contre** les vaisseaux **Ioniques**.
- **Ionique** est **avantageux contre** les vaisseaux **Faisceau**.
- **Faisceau** est **avantageux contre** les vaisseaux **Cinétiques**.

### Explication (issue des descriptions des chantiers navals)

| Chantier naval | Produit | Bat | Description |
|----------------|---------|-----|-------------|
| Chantier naval cinétique (salle 12) | Vaisseaux cinétiques | Ionique | « Au combat, ces vaisseaux possèdent un avantage sur les vaisseaux de combat de type ionique. » |
| Chantier naval faisceau (salle 15) | Vaisseaux faisceau | Cinétique | « Au combat, ces vaisseaux possèdent un avantage sur les vaisseaux de combat de type cinétique. » |
| Chantier naval ionique (salle 16) | Vaisseaux ioniques | Faisceau | « Au combat, ces vaisseaux possèdent un avantage sur les vaisseaux de combat de type faisceau. » |

> **Stratégie** : avant d'attaquer, vérifiez le **type dominant** de la flotte ennemie et
> alignez le type qui le **bat**. Un type avantageux peut faire pencher la balance même
> avec une puissance inférieure.

---

## Les vaisseaux de combat, par type et tier

### 🎯 Type FAISCEAU (Beam)
| Tier | Vaisseau | Notes |
|------|----------|-------|
| **T1** | **Verdict** | Vaisseau faisceau de base |
| **T1** | **Pourfendeur d'énergie** | Variante faisceau T1 |
| **T2** | **Champ lumineux incrémentiel** | Vaisseau faisceau intermédiaire |
| **T3** | **Convergence des faisceaux** | Vaisseau faisceau avancé |

### ⚡ Type IONIQUE (Ion)
| Tier | Vaisseau | Notes |
|------|----------|-------|
| **T1** | **Roche dure** | Vaisseau ionique de base |
| **T1** | **Faisceau ciblé** | Variante ionique T1 |
| **T2** | **Structure ondulée** | Vaisseau ionique intermédiaire |
| **T3** | **Configuration ionique** | Vaisseau ionique avancé |

### 🔩 Type CINÉTIQUE (Kinetic)
| Tier | Vaisseau | Notes |
|------|----------|-------|
| **T1** | **Attaque au missile balistique** | Vaisseau cinétique de base |
| **T1** | **Fléau ionique** | Variante cinétique T1 |
| **T2** | **Conduction à l'état solide** | Vaisseau cinétique intermédiaire |
| **T3** | **Topologie dynamique** | Vaisseau cinétique avancé |

---

## Tableau récapitulatif des 12 vaisseaux

| Type | T1 | T1 (variante) | T2 | T3 |
|------|----|---------------|----|----|
| **Faisceau** | Verdict | Pourfendeur d'énergie | Champ lumineux incrémentiel | Convergence des faisceaux |
| **Ionique** | Roche dure | Faisceau ciblé | Structure ondulée | Configuration ionique |
| **Cinétique** | Attaque au missile balistique | Fléau ionique | Conduction à l'état solide | Topologie dynamique |

---

## Les 4 attributs des vaisseaux

Chaque vaisseau possède 4 attributs principaux, qui peuvent être renforcés par les
recherches personnelles et d'alliance :

| Attribut | Rôle |
|----------|------|
| **PV max** | Points de vie (survie) |
| **Attaque (ATQ)** | Dégâts infligés |
| **Défense (DÉF)** | Réduction des dégâts subis |
| **Intelligence (INT)** | Efficacité des capacités / aptitude au combat |

> Ces 4 attributs se déclinent par type (ATQ cinétique, DÉF faisceau, INT ionique, etc.),
> ce qui correspond aux recherches spécialisées vues dans les fichiers 1 et 2.

---

## Production des vaisseaux

Les vaisseaux sont fabriqués dans les **chantiers navals** :
- **Chantier naval cinétique** → vaisseaux cinétiques
- **Chantier naval faisceau** → vaisseaux faisceau
- **Chantier naval ionique** → vaisseaux ioniques

La **vitesse de production** est augmentée par les recherches personnelles 14-16
(Modification du chantier naval) et la capacité de stationnement par le **Hangar** (salle 17).

---

## Compétences / capacité (module d'armement)

Les vaisseaux de combat sont aussi liés à des **champions** : certaines **compositions de
flotte recommandées** par type existent (avec des champions comme Evan, Aliya, Eva, Zora,
Lily, Ajita), chacune avec un style :
- **Faisceau** : dégâts de capacité, compositions axées survie ou attaque.
- **Cinétique** : offensive, dégâts uniques des capacités.
- **Ionique** : équilibre survie/attaque, soins et réduction des dégâts.

> **Note** : les valeurs numériques exactes (PV, ATQ, DÉF, INT, coûts, temps de production)
> des vaisseaux ne sont pas accessibles (configs chiffrées du jeu). Les informations ci-dessus
> proviennent de la localisation officielle.
