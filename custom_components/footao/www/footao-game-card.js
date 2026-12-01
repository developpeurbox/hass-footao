/* ========================================================
   Footao Game Card
   ======================================================== */

const FOOTAO_GAME_CARD_VERSION = "v0.2.5";

/* Domaine de l'intégration (celui du manifest.json). Sert à retrouver
   les sensors footao dans l'éditeur, quel que soit leur nom. */
const FOOTAO_DOMAIN = "footao";

/* Échappement HTML de toute valeur issue d'une entité ou de la config. */
const esc = (v) =>
  String(v ?? "").replace(/[&<>"']/g, (c) => (
    { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]
  ));

/* URL d'image : http(s) ou chemin local absolu uniquement, sinon vide. */
const safeImg = (v) => {
  const u = String(v ?? "").trim();
  return /^(https?:\/\/|\/(?!\/))/i.test(u) ? u : "";
};

/* Logo de chaîne (sprite footao) : l'attribut contient une chaîne CSS complète.
   On n'en garde que la position (deux valeurs numériques) et on reconstruit
   le style avec l'URL du sprite, jamais la valeur brute. */
const spriteStyle = (v) => {
  const m = String(v ?? "").match(
    /background-position:\s*(-?\d+(?:\.\d+)?(?:px)?)\s+(-?\d+(?:\.\d+)?(?:px)?)/i
  );
  return m
    ? `background: url(https://www.footao.tv/i.png?h=4) no-repeat; background-position: ${m[1]} ${m[2]};`
    : "";
};

/* Thèmes : toutes les couleurs passent par des variables CSS --fc-*.
   - dark  : rendu historique (sombre)
   - light : version claire
   - auto  : suit le thème Home Assistant (clair/sombre dynamique) */
const FOOTAO_THEMES = {
  dark: {
    bg: "#1e1e2e", text: "#e0e0f0", strong: "#ffffff",
    soft: "rgba(255,255,255,.55)", faint: "rgba(255,255,255,.4)",
    border: "rgba(255,255,255,.07)", shadow: "rgba(0,0,0,.7)",
    footerBg: "rgba(0,0,0,0.45)", footerColor: "#c8a96e",
  },
  light: {
    bg: "#f4f5f9", text: "#1e1e2e", strong: "#14141f",
    soft: "rgba(0,0,0,.65)", faint: "rgba(0,0,0,.5)",
    border: "rgba(0,0,0,.08)", shadow: "rgba(0,0,0,.25)",
    footerBg: "rgba(0,0,0,0.06)", footerColor: "#8a6d2f",
  },
  auto: {
    bg: "var(--ha-card-background, var(--card-background-color, #1e1e2e))",
    text: "var(--primary-text-color, #e0e0f0)",
    strong: "var(--primary-text-color, #ffffff)",
    soft: "var(--secondary-text-color, rgba(255,255,255,.55))",
    faint: "var(--secondary-text-color, rgba(255,255,255,.4))",
    border: "var(--divider-color, rgba(255,255,255,.07))",
    shadow: "rgba(0,0,0,.35)",
    footerBg: "var(--secondary-background-color, rgba(0,0,0,0.2))",
    footerColor: "var(--primary-color, #c8a96e)",
  },
};

class FootaoGameCard extends HTMLElement {

  constructor() {
    super();
    this._uid = "footao-" + Math.random().toString(36).slice(2, 9);
  }

  setConfig(config) {
    if (!config.entity) throw new Error("Vous devez définir une entité.");
    this._config = config;
    console.info(`%c FOOTAO-GAME-CARD %c ${FOOTAO_GAME_CARD_VERSION} `, "color:#c8a96e;background:#1e1e2e;font-weight:700;padding:2px 4px;border-radius:4px 0 0 4px", "color:#1e1e2e;background:#c8a96e;font-weight:700;padding:2px 4px;border-radius:0 4px 4px 0");
    if (this._hass) this.hass = this._hass;
  }

  /* Applique thème, fond, taille et bandeau via variables CSS. */
  _applyStyleVars() {
    const c = this._config;
    const t = FOOTAO_THEMES[c.theme] || FOOTAO_THEMES.dark;
    const set = (k, v) => this.style.setProperty(k, v);

    set("--fc-bg",     c.background || t.bg);   // couleur CSS ou var(--ma-variable)
    set("--fc-text",   t.text);
    set("--fc-strong", t.strong);
    set("--fc-soft",   t.soft);
    set("--fc-faint",  t.faint);
    set("--fc-border", t.border);
    set("--fc-channel", c.channel_color || t.faint);  // chaîne + type de match
    set("--fc-shadow", t.shadow);

    set("--footao-footer-bg",    c.footer_bg    || t.footerBg);
    set("--footao-footer-color", c.footer_color || t.footerColor);

    const scale = Math.min(150, Math.max(40, Number(c.scale) || 100));
    set("--fc-zoom", String(scale / 100));
  }

  _css(uid) {
    return `
      #${uid} .foot-card {
        position: relative;
        font-family: -apple-system, BlinkMacSystemFont, sans-serif;
        zoom: var(--fc-zoom, 1);
      }
      #${uid} .foot-top { position: relative; padding: 18px 16px 14px; }
      #${uid} .foot-body { position: relative; z-index: 1; }
      #${uid} .foot-empty {
        display: flex; flex-direction: column; align-items: center; gap: 10px;
      }
      #${uid} .foot-game { text-align: center; margin-bottom: 20px; }
      #${uid} .foot-game-name {
        font-weight: 700; color: var(--fc-text); font-size: 16px; display: block;
      }
      #${uid} .foot-game-competition {
        font-size: 12px; color: var(--fc-channel); display: block;
        margin-top: 3px; font-style: italic;
      }
      #${uid} .teams {
        display: flex; justify-content: center; align-items: center;
        gap: clamp(20px, 8%, 64px);
      }
      #${uid} .team-block {
        display: flex; flex-direction: column; align-items: center;
        gap: 6px; width: 80px; flex: 0 0 auto;
      }
      #${uid} .team-logo-wrap {
        position: relative; width: 72px; height: 72px;
        display: flex; align-items: center; justify-content: center;
      }
      #${uid} .team-logo-ghost {
        position: absolute; top: 50%; left: 50%;
        width: 170px; height: 170px;
        transform: translate(-50%, -50%);
        object-fit: contain; opacity: .15;
        filter: grayscale(40%) blur(1px);
        pointer-events: none; z-index: 0;
      }
      #${uid} .team-logo {
        position: relative; z-index: 1; width: 72px; height: 72px;
        object-fit: contain;
        filter: drop-shadow(0 4px 14px var(--fc-shadow));
      }
      #${uid} .team-name {
        font-size: 11px; color: var(--fc-soft);
        text-align: center; line-height: 1.2;
      }
      #${uid} .foot-empty .team-name { font-size: 13px; font-weight: 600; }
      #${uid} .no-match-msg {
        font-size: 11px; color: var(--fc-faint);
        text-align: center; font-style: italic;
      }
      #${uid} .center { text-align: center; flex: 0 0 auto; min-width: 96px; }
      #${uid} .sprite  { width: 64px; height: 15px; margin: 0 auto 4px; }
      #${uid} .chaine  { font-size: 12px; color: var(--fc-channel); margin-bottom: 4px; }
      #${uid} .channel-zone {
        display: flex; flex-direction: column; align-items: center;
        gap: 2px; margin-bottom: 5px;
      }
      #${uid} .heure   { font-size: 28px; font-weight: 800; color: var(--fc-strong); }
      #${uid} .foot-footer {
        background: var(--footao-footer-bg);
        border-top: 1px solid var(--fc-border);
        padding: 11px 16px; text-align: center;
        color: var(--footao-footer-color);
        font-size: 16px; font-weight: 600; letter-spacing: .3px;
      }

      /* ---------- Mode mini ---------- */
      #${uid} .mini-row {
        display: flex; align-items: center; gap: 10px; padding: 10px 14px;
      }
      #${uid} .mini-logos { display: flex; align-items: center; gap: 4px; flex: 0 0 auto; }
      #${uid} .mini-logo {
        width: 30px; height: 30px; object-fit: contain;
        filter: drop-shadow(0 2px 5px var(--fc-shadow));
      }
      #${uid} .mini-teams {
        flex: 1 1 0; min-width: 0;
        display: flex; flex-direction: column; gap: 1px;
      }
      #${uid} .mini-name {
        font-size: 13px; font-weight: 600; color: var(--fc-text);
        white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
      }
      #${uid} .mini-when {
        flex: 0 0 auto; max-width: 60%; text-align: right;
        display: flex; flex-direction: column; gap: 1px;
      }
      #${uid} .mini-date  { font-size: 12px; font-weight: 600; color: var(--footao-footer-color); }
      #${uid} .mini-line {
        display: flex; align-items: baseline; justify-content: flex-end;
        gap: 6px; min-width: 0;
      }
      #${uid} .mini-chaine {
        font-size: 11px; color: var(--fc-channel);
        min-width: 0; white-space: nowrap;
        overflow: hidden; text-overflow: ellipsis;
      }
      #${uid} .mini-heure { flex: 0 0 auto; }
      #${uid} .mini-heure { font-size: 15px; font-weight: 800; color: var(--fc-strong); }
      #${uid} .mini-none  { font-size: 12px; font-style: italic; color: var(--fc-faint); }
    `;
  }

  set hass(hass) {
    this._hass = hass;
    if (!this._config) return;

    const state = hass.states[this._config.entity];
    if (!state) {
      this.innerHTML = `<ha-card style="padding:16px;color:red">Entité introuvable : ${esc(this._config.entity)}</ha-card>`;
      return;
    }

    this._applyStyleVars();

    const b    = state.attributes;
    const uid  = this._uid;
    const mini = this._config.mode === "mini";

    const now = new Date();
    const fin = b.datetime_fin ? new Date(b.datetime_fin.replace(" ", "T")) : null;
    const pasDeMatch = (fin && fin < now) || (!b.domicile && !b.exterieur);

    const wrap = (inner) => `
      <ha-card style="background: var(--fc-bg); border: 1px solid var(--fc-border); overflow: hidden;">
        <style>${this._css(uid)}</style>
        <div id="${uid}">${inner}</div>
      </ha-card>
    `;

    /* ---------- Aucun match ---------- */
    if (pasDeMatch) {
      const logo     = safeImg(b.LogoTeam || b.logoTeam || b.LogoDomicile || b.logoDomicile);
      const teamName = b.team || b.domicile || "";

      if (mini) {
        this.innerHTML = wrap(`
          <div class="foot-card">
            <div class="mini-row">
              ${logo ? `<div class="mini-logos"><img class="mini-logo" src="${esc(logo)}"></div>` : ""}
              <div class="mini-teams">
                ${teamName ? `<span class="mini-name">${esc(teamName)}</span>` : ""}
                <span class="mini-none">Aucun match prévu</span>
              </div>
            </div>
          </div>
        `);
        return;
      }

      this.innerHTML = wrap(`
        <div class="foot-card">
          <div class="foot-top">
            <div class="foot-body">
              <div class="foot-empty">
                <div class="team-logo-wrap">
                  ${logo ? `<img class="team-logo-ghost" src="${esc(logo)}">` : ""}
                  ${logo
                    ? `<img class="team-logo" src="${esc(logo)}">`
                    : `<div style="width:72px;height:72px"></div>`}
                </div>
                ${teamName ? `<span class="team-name">${esc(teamName)}</span>` : ""}
                <span class="no-match-msg">Aucun match prévu prochainement</span>
              </div>
            </div>
          </div>
        </div>
      `);
      return;
    }

    /* ---------- Match ---------- */
    const logoDom    = safeImg(b.LogoDomicile  || b.logoDomicile  || b.team_domicile_logo);
    const logoExt    = safeImg(b.LogoExterieur || b.logoExterieur || b.team_exterieur_logo);
    const gameName   = b.game          || b.event_name    || "";
    const logo1      = spriteStyle(b.Logo1 || b.logo1);
    const diffuseur1 = b.diffuseur1    || "";
    const logo2      = spriteStyle(b.Logo2 || b.logo2);
    const diffuseur2 = b.diffuseur2    || "";
    const heure      = b.heure         || "";
    const date       = b.date          || "";

    if (mini) {
      const showTime = this._config.mini_show_time !== false;
      const chaines  = [diffuseur1, diffuseur2].filter(Boolean).join(" / ");
      this.innerHTML = wrap(`
        <div class="foot-card">
          <div class="mini-row">
            <div class="mini-logos">
              ${logoDom ? `<img class="mini-logo" src="${esc(logoDom)}">` : ""}
              ${logoExt ? `<img class="mini-logo" src="${esc(logoExt)}">` : ""}
            </div>
            <div class="mini-teams">
              <span class="mini-name">${esc(b.domicile)}</span>
              <span class="mini-name">${esc(b.exterieur)}</span>
            </div>
            <div class="mini-when">
              ${date ? `<span class="mini-date">${esc(date)}</span>` : ""}
              ${chaines || (showTime && heure) ? `
                <div class="mini-line">
                  ${chaines ? `<span class="mini-chaine">${esc(chaines)}</span>` : ""}
                  ${showTime && heure ? `<span class="mini-heure">${esc(heure)}</span>` : ""}
                </div>` : ""}
            </div>
          </div>
        </div>
      `);
      return;
    }

    this.innerHTML = wrap(`
      <div class="foot-card">
        <div class="foot-top">
          <div class="foot-body">
            <div class="foot-game">
              <span class="foot-game-name">${esc(gameName)}</span>
              ${b.competition
                ? `<span class="foot-game-competition">${esc(b.competition)}</span>`
                : ""}
            </div>
            <div class="teams">
              <div class="team-block">
                <div class="team-logo-wrap">
                  ${logoDom ? `<img class="team-logo-ghost" src="${esc(logoDom)}">` : ""}
                  ${logoDom
                    ? `<img class="team-logo" src="${esc(logoDom)}">`
                    : `<div style="width:72px;height:72px"></div>`}
                </div>
                <span class="team-name">${esc(b.domicile)}</span>
              </div>
              <div class="center">
                ${diffuseur1 ? `
                  <div class="channel-zone">
                    ${logo1 ? `<div class="sprite" style="${esc(logo1)}"></div>` : ""}
                    <div class="chaine">${esc(diffuseur1)}</div>
                  </div>
                ` : ""}

                ${diffuseur2 ? `
                  <div class="channel-zone">
                    ${logo2 ? `<div class="sprite" style="${esc(logo2)}"></div>` : ""}
                    <div class="chaine">${esc(diffuseur2)}</div>
                  </div>
                ` : ""}

                ${!diffuseur1 && !diffuseur2
                  ? `<div class="chaine">${esc(state.state)}</div>`
                  : ""}

                <div class="heure">${esc(heure)}</div>
              </div>
              <div class="team-block">
                <div class="team-logo-wrap">
                  ${logoExt ? `<img class="team-logo-ghost" src="${esc(logoExt)}">` : ""}
                  ${logoExt
                    ? `<img class="team-logo" src="${esc(logoExt)}">`
                    : `<div style="width:72px;height:72px"></div>`}
                </div>
                <span class="team-name">${esc(b.exterieur)}</span>
              </div>
            </div>
          </div>
        </div>
        ${date ? `<div class="foot-footer">${esc(date)}</div>` : ""}
      </div>
    `);
  }

  static getConfigElement() {
    return document.createElement("footao-game-card-editor");
  }

  static getStubConfig() {
    return { entity: "" };
  }

  getCardSize() { return this._config?.mode === "mini" ? 1 : 3; }
}

if (!customElements.get("footao-game-card")) {
  customElements.define("footao-game-card", FootaoGameCard);
}

/* Déclare la carte dans le sélecteur de cartes de Lovelace. */
window.customCards = window.customCards || [];
window.customCards.push({
  type: "footao-game-card",
  name: "Footao Game Card",
  description: "Prochain match d'un club de football (intégration footao).",
});

/* ========================================================
   ÉDITEUR GRAPHIQUE
   ======================================================== */

class FootaoGameCardEditor extends HTMLElement {

  constructor() {
    super();
    this._config = {};
    this._hass   = null;
    this._built  = false;
    this.attachShadow({ mode: "open" });
  }

  set hass(hass) {
    this._hass = hass;
    if (!this._built) this._render();
  }

  setConfig(config) {
    const entityChanged = (config?.entity || "") !== (this._config?.entity || "");
    this._config = config || {};
    if (!this._built || entityChanged) this._render();
  }

  /* Retrouve les sensors de l'intégration footao SANS se baser sur leur nom :
     on utilise la plateforme du registre d'entités (hass.entities[id].platform).
     Repli si le registre n'est pas disponible : signature des attributs. */
  _footaoEntities() {
    const h   = this._hass;
    const reg = h.entities || {};
    const hasRegistry = Object.values(reg).some((e) => e && e.platform);

    const ids = Object.keys(h.states).filter((id) => {
      if (!id.startsWith("sensor.")) return false;
      if (hasRegistry) return reg[id]?.platform === FOOTAO_DOMAIN;
      const a = h.states[id].attributes || {};
      return "scraped_at" in a && ("domicile" in a || "team" in a);
    });

    /* L'entité déjà configurée reste toujours sélectionnable. */
    const current = this._config?.entity;
    if (current && !ids.includes(current)) ids.push(current);

    return ids.sort();
  }

  _render() {
    if (!this._hass) return;
    this._built = true;

    const entities = this._footaoEntities();

    const c           = this._config || {};
    const current     = c.entity       || "";
    const theme       = c.theme        || "dark";
    const mode        = c.mode         || "full";
    const scale       = Number(c.scale) || 100;
    const background  = c.background   || "";
    const footerBg    = c.footer_bg    || "rgba(0,0,0,0.45)";
    const footerColor = c.footer_color || "#c8a96e";
    const channelColor = c.channel_color || "";
    const showTime    = c.mini_show_time !== false;

    const toHex = (v, fallback = "#000000") =>
      /^#[0-9a-f]{6}$/i.test(v || "") ? v : fallback;

    this.shadowRoot.innerHTML = `
      <style>
        .editor        { padding: 16px; display: flex; flex-direction: column; gap: 14px; }
        .field         { display: flex; flex-direction: column; gap: 4px; }
        label          { font-size: 13px; color: var(--primary-text-color, #fff); }
        select, input[type="text"] {
          width: 100%;
          padding: 8px 10px;
          border-radius: 8px;
          border: 1px solid rgba(255,255,255,.2);
          background: var(--card-background-color, #1e1e2e);
          color: var(--primary-text-color, #fff);
          font-size: 14px;
          cursor: pointer;
          box-sizing: border-box;
        }
        .color-row     { display: flex; align-items: center; gap: 10px; }
        input[type="color"] {
          width: 40px; height: 36px;
          border: none; border-radius: 8px;
          cursor: pointer; padding: 2px;
          background: transparent;
          flex-shrink: 0;
        }
        input[type="text"] { flex: 1; }
        input[type="range"] { flex: 1; }
        .check-row { display: flex; align-items: center; gap: 8px; }
        .hint { font-size: 11px; color: rgba(255,255,255,.35); }
        .scale-val { min-width: 44px; text-align: right; font-size: 13px; color: var(--primary-text-color, #fff); }
      </style>

      <div class="editor">

        <div class="field">
          <label>Sensor Footao</label>
          <select id="entity-select">
            <option value="">-- Choisir un sensor --</option>
            ${entities.map(e => `<option value="${esc(e)}" ${e === current ? "selected" : ""}>${esc(e)}</option>`).join("")}
          </select>
        </div>

        <div class="field">
          <label>Affichage</label>
          <select id="mode-select">
            <option value="full" ${mode !== "mini" ? "selected" : ""}>Complet</option>
            <option value="mini" ${mode === "mini" ? "selected" : ""}>Mini (match + jour)</option>
          </select>
        </div>

        <div class="field" id="mini-time-field" style="${mode === "mini" ? "" : "display:none"}">
          <div class="check-row">
            <input type="checkbox" id="mini-time" ${showTime ? "checked" : ""}>
            <label for="mini-time">Afficher l'heure en mode mini</label>
          </div>
        </div>

        <div class="field">
          <label>Taille</label>
          <div class="color-row">
            <input type="range" id="scale-range" min="40" max="120" step="5" value="${esc(scale)}">
            <span class="scale-val" id="scale-val">${esc(scale)} %</span>
          </div>
          <span class="hint">100 % = taille d'origine. Essaie 70–80 % sur smartphone.</span>
        </div>

        <div class="field">
          <label>Thème</label>
          <select id="theme-select">
            <option value="dark"  ${theme === "dark"  ? "selected" : ""}>Sombre</option>
            <option value="light" ${theme === "light" ? "selected" : ""}>Clair</option>
            <option value="auto"  ${theme === "auto"  ? "selected" : ""}>Dynamique (suit le thème Home Assistant)</option>
          </select>
        </div>

        <div class="field">
          <label>Fond de la carte (optionnel)</label>
          <div class="color-row">
            <input type="color" id="bg-picker" value="${esc(toHex(background, "#1e1e2e"))}">
            <input type="text"  id="bg-text"   value="${esc(background)}" placeholder="ex: #ffffff ou var(--card-background-color)">
          </div>
          <span class="hint">Remplace le fond du thème. Accepte #hex, rgb(), rgba() ou une variable CSS. Vide = fond du thème.</span>
        </div>

        <div class="field">
          <label>Couleur de la chaîne et du type de match</label>
          <div class="color-row">
            <input type="color" id="channel-picker" value="${esc(toHex(channelColor, "#9a9aa8"))}">
            <input type="text"  id="channel-text"   value="${esc(channelColor)}" placeholder="ex: #9a9aa8 ou var(--secondary-text-color)">
          </div>
          <span class="hint">Chaîne TV et compétition (carte complète). Vide = couleur du thème.</span>
        </div>

        <div class="field">
          <label>Couleur de fond du bandeau</label>
          <div class="color-row">
            <input type="color" id="footer-bg-picker" value="${esc(toHex(footerBg))}">
            <input type="text"  id="footer-bg-text"   value="${esc(c.footer_bg || "")}" placeholder="ex: #1a1a2e ou rgba(0,0,0,0.5)">
          </div>
          <span class="hint">Vide = couleur du thème.</span>
        </div>

        <div class="field">
          <label>Couleur du texte du bandeau</label>
          <div class="color-row">
            <input type="color" id="footer-color-picker" value="${esc(toHex(footerColor, "#c8a96e"))}">
            <input type="text"  id="footer-color-text"   value="${esc(c.footer_color || "")}" placeholder="ex: #c8a96e">
          </div>
          <span class="hint">Vide = couleur du thème.</span>
        </div>

      </div>
    `;

    const $ = (id) => this.shadowRoot.getElementById(id);

    /* Applique un patch à la config ; une valeur vide supprime la clé. */
    const update = (patch) => {
      const next = { ...this._config, ...patch };
      for (const k of Object.keys(patch)) {
        if (patch[k] === "" || patch[k] == null) delete next[k];
      }
      this._config = next;
      this.dispatchEvent(new CustomEvent("config-changed", {
        bubbles: true, composed: true,
        detail: { config: this._config },
      }));
    };

    $("entity-select").addEventListener("change", (ev) => {
      if (!ev.target.value) return;
      update({ entity: ev.target.value });
    });

    $("mode-select").addEventListener("change", (ev) => {
      const v = ev.target.value;
      $("mini-time-field").style.display = v === "mini" ? "" : "none";
      update({ mode: v === "mini" ? "mini" : "" });
    });

    $("mini-time").addEventListener("change", (ev) => {
      update({ mini_show_time: ev.target.checked ? "" : false });
    });

    $("scale-range").addEventListener("input", (ev) => {
      $("scale-val").textContent = `${ev.target.value} %`;
    });
    $("scale-range").addEventListener("change", (ev) => {
      const v = Number(ev.target.value);
      update({ scale: v === 100 ? "" : v });
    });

    $("theme-select").addEventListener("change", (ev) => {
      update({ theme: ev.target.value === "dark" ? "" : ev.target.value });
    });

    /* Paires sélecteur de couleur + champ texte. */
    const bindColor = (pickerId, textId, key) => {
      $(pickerId).addEventListener("input", (ev) => {
        $(textId).value = ev.target.value;
        update({ [key]: ev.target.value });
      });
      $(textId).addEventListener("change", (ev) => {
        update({ [key]: ev.target.value.trim() });
      });
    };
    bindColor("bg-picker",           "bg-text",           "background");
    bindColor("channel-picker",      "channel-text",      "channel_color");
    bindColor("footer-bg-picker",    "footer-bg-text",    "footer_bg");
    bindColor("footer-color-picker", "footer-color-text", "footer_color");
  }
}

if (!customElements.get("footao-game-card-editor")) {
  customElements.define("footao-game-card-editor", FootaoGameCardEditor);
}
