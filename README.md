<p align="center">
  <img src="/doc/images/example.jpg" alt="Exemple d'affichage" width="400"/>
</p>

# Footao.tv — Intégration HACS pour Home Assistant

[![PayPal](https://img.shields.io/badge/paypal-me-blue.svg?style=for-the-badge&color=purple&logo=paypal&logoColor=ccc&link=https%3A%2F%2Fpaypal.me%2Fhlaissus%2F5)](https://paypal.me/hlaissus/5)
[![GitHub Release](https://img.shields.io/github/v/release/developpeurbox/hass-footao?style=for-the-badge&color=blue)](https://github.com/developpeurbox/hass-footao/releases)
[![hacs_badge](https://img.shields.io/badge/HACS-Custom-41BDF5.svg?style=for-the-badge&color=blue)](https://github.com/hacs/integration)
[![Community Forum](https://img.shields.io/badge/community-forum-brightgreen.svg?style=for-the-badge&color=pink)](https://forum.hacf.fr/)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg?style=for-the-badge)](https://github.com/developpeurbox/hass-footao/blob/main/LICENSE)
![Téléchargements](https://img.shields.io/github/downloads/developpeurbox/hass-footao/total?label=T%C3%A9l%C3%A9chargements)
[![HACS Action](https://github.com/developpeurbox/hass-footao/actions/workflows/hacs.yml/badge.svg?style=for-the-badge)](https://github.com/developpeurbox/hass-footao/actions/workflows/hacs.yml)
[![HACS Action](https://github.com/developpeurbox/hass-footao/actions/workflows/hassfest.yml/badge.svg?style=for-the-badge)](https://github.com/developpeurbox/hass-footao/actions/workflows/hassfest.yml)

## ✨ Caractéristiques

📅 Suivi multi-équipes : Créez un capteur (sensor) par équipe.

📺 Infos complètes : Chaîne de diffusion, logos des clubs, date et heure précises.

⚙️ Configuration simple : Tout se passe via l'interface utilisateur de Home Assistant.

🎴 Carte Lovelace incluse : Aucune installation séparée nécessaire.

🔔 Prêt pour les automatisations : Idéal pour créer des notifications avant les matchs.

## 📦 Installation

> [!TIP]
> ### Installation Rapide via HACS
> Cliquez sur le bouton ci-dessous pour ajouter automatiquement le dépôt dans HACS :
>
> [![Open your Home Assistant instance and open a repository inside the Home Assistant Community Store.](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=developpeurbox&repository=hass-footao&category=integration)

### 🏗️ Méthode 1 : HACS (Recommandée)

   1. Ouvrez **HACS** dans Home Assistant
   2. Allez dans **Intégrations**
   3. Cliquez sur les **3 points** en haut à droite → **Dépôts personnalisés**
   4. Ajoutez : [https://github.com/developpeurbox/hass-footao](https://github.com/developpeurbox/hass-footao)
   5. Catégorie **Integration**
   6. Cherchez "**footao**" et cliquez sur **Télécharger**
   7. **Redémarrez Home Assistant**

### 🏗️ Méthode 2 : Manuelle
   1. Téléchargez le dossier `custom_components/footao/` de ce dépôt.
   2. Copiez-le dans le dossier `custom_components/` de votre instance Home Assistant.
   3. **Redémarrez Home Assistant**


---

## ⚙️ Configuration

> [!IMPORTANT]
> ### Configuration Rapide
> Cliquez sur le bouton ci-dessous pour démarrer la configuration automatiquement :
>
> [![Open your Home Assistant instance and start setting up a new integration.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=footao)

### Configuration Manuelle

1. Allez dans **Configuration** → **Appareils et Services**
2. Cliquez sur **+ Ajouter une intégration**
3. Cherchez "**Footao**"
4. Choisissez vos équipes : elles se saisissent depuis l'UI au moment de l'ajout de l'intégration :

<p align="center">
  <img src="/doc/images/clubs.png" alt="Footao clubs" width="400"/>
</p>


Vous pouvez les modifier ensuite via **Configurer** sur la carte de l'intégration.


## 🔁 Rafraîchissement

Les données sont mises à jour automatiquement **toutes les 6 heures**. Vous pouvez forcer un rafraîchissement depuis l'UI de l'intégration.

---

## 🏟️ Fichier des clubs — `clubs.json`

L'intégration s'appuie sur un fichier `clubs.json` pour associer chaque nom de club (tel qu'il apparaît sur footao.tv) à un logo provenant d'[Espn](https://www.espn.co.uk/).

### 📄 Structure du fichier

```json
{
  "Paris Saint-Germain": "https://www.thesportsdb.com/images/media/team/badge/xwqputsd.png",
  "Olympique de Marseille": "https://www.thesportsdb.com/images/media/team/badge/yv2d7s1473502891.png",
  "AS Saint-Étienne": "https://www.thesportsdb.com/images/media/team/badge/abc123.png"
}
```

Chaque entrée est une paire **clé → valeur** :
- **Clé** : le nom exact du club tel qu'il apparaît dans les données de footao.tv (sensible à la casse et aux accents).
- **Valeur** : l'URL du logo du club, de préférence issu d'Espn ou de TheSportsDB.

### 🤝 Contribuer — Ajouter ou corriger un club

Le fichier `clubs.json` est **ouvert aux contributions**. Si un club n'est pas reconnu ou si son logo est manquant/incorrect, tout le monde peut proposer une mise à jour.

**Étapes pour contribuer :**

1. **Forker** ce dépôt GitHub.
2. Ouvrir le fichier [`custom_components/footao/clubs.json`](custom_components/footao/clubs.json).
3. Ajouter ou corriger l'entrée du club concerné :
   - Trouver le **nom exact** du club sur [footao.tv](https://footao.tv) (ex: depuis le texte d'un match affiché).
   - Trouver l'**URL du logo** correspondant sur [Espn](https://www.espn.co.uk/).
     > 💡 Chercher le club sur `https://www.espn.co.uk/`, ouvrir sa fiche et copier l'URL du badge.
4. Soumettre une **Pull Request** avec une description claire (club ajouté, ligue, pays).


> ⚠️ Le nom de la clé doit correspondre **exactement** à ce que retourne footao.tv, sinon le logo ne sera pas affiché.

### 🔍 Comment trouver le bon nom de club ?

Si vous n'êtes pas sûr du nom exact utilisé par footao.tv, vous pouvez le retrouver dans les **attributs du sensor** Home Assistant :
- L'attribut `domicile` ou `exterieur` contient le nom brut tel que scrapé depuis footao.tv.
- C'est cette valeur qui doit être utilisée comme clé dans `clubs.json`.

### 🔍 Recharger l'application

Pour voir le nouveau club, rechargez l'appareil ou, pour être plus sûr, supprimez-le.

![rechargement](/doc/images/rechargement.png "rechargement")

## 🎨 Affichage & Notifications

### 🎴 Carte Lovelace

La carte **Footao Game Card** est **incluse** dans l'intégration : aucune installation séparée n'est nécessaire.

> **Vous aviez installé la carte séparément ?** Désinstallez-la dans HACS (Frontend) et supprimez l'ancienne ressource Lovelace pour éviter un doublon.

#### Ajout et configuration

Ajoutez la carte depuis le tableau de bord (**Ajouter une carte** → **Footao Game Card**). Toutes les options sont disponibles dans l'éditeur graphique. Le sélecteur de sensor liste tous les sensors de l'intégration Footao, **même s'ils ont été renommés**.

```yaml
type: custom:footao-game-card
entity: sensor.mon_club
```

| Option | Valeurs | Défaut | Description |
|---|---|---|---|
| `entity` | entity_id | — | Sensor Footao à afficher (obligatoire) |
| `mode` | `full` / `mini` | `full` | `mini` affiche uniquement le match et le jour sur une ligne |
| `mini_show_time` | `true` / `false` | `true` | Affiche l'heure en mode mini |
| `scale` | `40` à `150` | `100` | Taille de la carte en %, pratique pour réduire sur smartphone |
| `theme` | `dark` / `light` / `auto` | `dark` | `auto` suit le thème Home Assistant (clair/sombre dynamique) |
| `background` | couleur CSS ou variable | selon le thème | Remplace le fond de la carte, ex. `#ffffff` ou `var(--card-background-color)` |
| `footer_bg` | couleur CSS | selon le thème | Fond du bandeau de date |
| `footer_color` | couleur CSS | selon le thème | Couleur du texte du bandeau de date |

> [!NOTE]
> L'éditeur graphique limite la taille à 120 % ; le YAML accepte jusqu'à 150 %.

Exemple : carte mini, réduite à 80 % et qui suit le thème de Home Assistant :

```yaml
type: custom:footao-game-card
entity: sensor.mon_club
mode: mini
scale: 80
theme: auto
```
<p align="center">
  <img src="/doc/images/mini.jpg" alt="Exemple d'affichage" width="400"/>

### 🔔 Notification

Voir les [**Footao blueprints**](https://github.com/developpeurbox/hass-footao/blob/main/blueprints/readme.md) pour recevoir un rappel sur votre téléphone le matin du match à 08:00.


## 💬 **Communauté & Support**
🗣️ **Forum Home Assistant** : [Discuter ici](https://forum.hacf.fr/t/carte-lovelace-integration-footao-le-programme-tv-foot-arrive-dans-home-assistant/84145)

---
<details>
<summary><h2>🔧 Attributs disponibles par sensor </h2></summary>

| Attribut | Description |
|---|---|
| `state` | Première chaîne TV (ex: TF1), `Inconnu` si non précisée, ou `Aucun match` |
| `team` | Nom de l'équipe suivie |
| `logoTeam` | URL du logo de l'équipe suivie |
| `domicile` | Équipe à domicile |
| `logoDomicile` | URL du logo de l'équipe à domicile |
| `exterieur` | Équipe à l'extérieur |
| `logoExterieur` | URL du logo de l'équipe à l'extérieur |
| `situation` | `dom` ou `ext` selon le rôle de l'équipe suivie |
| `competition` | Nom de la compétition (ex: Ligue 1, Amical) |
| `date` | Date du match (ex: jeudi 4 juin) |
| `datetime` | Date/heure ISO (ex: 2026-06-04 21:10:00) |
| `datetime_fin` | Fin estimée ISO (ex: 2026-06-05 00:10:00) |
| `display` | `true` si le match est dans le futur |
| `heure` | Heure de diffusion (ex: 21:10) |
| `diffuseur1` | Nom de la première chaîne TV |
| `logo1` | Style CSS du sprite de la première chaîne (footao.tv) |
| `diffuseur2` | Nom de la deuxième chaîne TV, si le match en a une |
| `logo2` | Style CSS du sprite de la deuxième chaîne (footao.tv) |
| `game` | Texte brut du match (ex: France · Côte d'Ivoire) |
| `clubs_updated_at` | Date de dernière mise à jour du fichier clubs |
| `clubs_source` | Source du fichier clubs (ex: `github`) |
| `scraped_at` | Date/heure du dernier scraping (ex: 2026-10-04 17:02:15) |

> [!NOTE]
> Quand aucun match n'est trouvé, seuls `team`, `logoTeam`, `clubs_updated_at`, `clubs_source` et `scraped_at` sont renseignés.

</details>
