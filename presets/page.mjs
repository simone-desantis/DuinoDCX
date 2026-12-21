import { bytesEqual, encodeBank, parseBank, parseCurrentPreset, prepareRecall } from "./parse-preset-bank.js";

const MESSAGES = {
  en: {
    title: "Internal presets",
    close: "Close",
    tabsLabel: "Preset sections",
    tabPresets: "Presets",
    tabManage: "Manage slot",
    tabIO: "Import / Export",
    activeLabel: "Active preset on DCX",
    readingActive: "Reading active preset…",
    saveActiveBtn: "Save",
    confirmSaveActive: "Save current settings to active slot {slot} · {name}?",
    refresh: "Refresh",
    searchPlaceholder: "Search by name or slot…",
    searchAria: "Search presets",
    gridAria: "Stored presets",
    browseHint: "Click a preset to select it, then press <strong>Load preset</strong> (or double-click to load).",
    manageTitle: "Save, rename, lock or clear a slot",
    manageDesc: "Choose a slot number (1–60) or pick one from the <strong>Presets</strong> tab first. Locked slots are protected from accidental changes.",
    slotLabel: "Slot (1–60)",
    nameLabel: "Name (optional, max 8 chars)",
    namePlaceholder: "Keep active name",
    saveBtn: "Save active preset here",
    renameBtn: "Rename slot",
    lockBtn: "Lock / Unlock",
    clearBtn: "Clear slot",
    manageHint: "Read the presets from the DCX first using <strong>Refresh</strong>.",
    exportTitle: "Export backup",
    exportDesc: "Download the full internal preset bank or the active audio set as a <code>.dcx</code> file compatible with Behringer DCX‑Remote.",
    downloadBank: "Download bank (.dcx)",
    downloadSet: "Download current set (.dcx)",
    importTitle: "Import from a bank file",
    importDesc: "Copy a single preset into the selected slot (from <strong>Manage slot</strong>), or restore the entire internal bank.",
    bankFileLabel: "DCX bank file",
    sourcePresetLabel: "Source preset",
    importBtn: "Import into selected slot",
    restoreBankBtn: "Restore entire bank",
    restoreSetTitle: "Restore a current set",
    restoreSetDesc: "Replace the active audio configuration on the DCX using a saved <code>XPCR</code> set file.",
    setFileLabel: "DCX set file",
    restoreSetBtn: "Restore set",
    selectHint: "Select a preset above to load it",
    selectedPrefix: "Selected: ",
    alreadyActive: " (already active)",
    loadPreset: "Load preset",
    loadNamed: "Load {name}",
    reloadPreset: "Reload preset",
    unnamed: "Unnamed",
    activeBadge: "Active",
    lockedBadge: "Locked",
    countOne: "{n} / 60 · {free} free",
    countMany: "{n} / 60 · {free} free",
    countFiltered: "{shown} / {total} presets",
    freeSlotsTitle: "Free slots ({n}) — click to select:",
    noFreeSlots: "All 60 internal slots are currently in use.",
    slotStateFree: "Slot {slot} is free and ready to save.",
    slotStateUsed: "Slot {slot} contains {name} (will overwrite on save).",
    slotStateLocked: "Slot {slot} contains {name} and is locked.",
    emptyBank: "No presets stored on this DCX.",
    emptySearch: "No presets match your search.",
    cardAria: "Slot {slot} · {name}",
    cardAriaLocked: "Slot {slot} · {name} (locked)",
    confirmTitle: "Confirm change",
    confirmOk: "Confirm",
    confirmCancel: "Cancel",
    legendToggleHint: "Click to show or hide this channel on the chart",
    verifyingWrite: "Waiting for DCX to save and verifying…",
    errRead: "Device read failed (HTTP {status})",
    errDeviceChanged: "The selected device changed. Read the presets again.",
    errTransfer: "Transfer failed (HTTP {status})",
    setContains: "Set contains active preset {name}.",
    readingCurrent: "Reading current device data…",
    setMatches: "The active configuration already matches this set.",
    confirmRestoreSet: "Restore this set? This changes the active audio configuration.",
    restoreCanceled: "Restore canceled.",
    errSetReadback: "The set readback did not match the file.",
    setRestored: "Restored and verified the current set.",
    errBankReadback: "The bank readback did not match the requested change.",
    errLockedSlotFile: "The bank file changes locked slot {slot}.",
    bankMatches: "The internal bank already matches this file.",
    confirmRestoreBank: "Restore this bank? {changes} slot(s) will change. Slots missing from the file will be cleared.",
    bankRestored: "Restored and verified the internal bank.",
    errEmptySlot: "Slot {slot} is empty.",
    slotLocked: "locked",
    slotUnlocked: "unlocked",
    slotLockDone: "Slot {slot} {state} and verified.",
    errSlotLocked: "Slot {slot} is locked.",
    confirmClear: "Clear slot {slot} · {name}?",
    clearCanceled: "Clear canceled.",
    clearDone: "Cleared and verified slot {slot}.",
    errChooseSource: "Choose a preset from the bank file.",
    errInvalidName: "Use up to eight ASCII characters for the preset name.",
    confirmOverwrite: "Overwrite slot {slot} · {name}?",
    saveCanceled: "Save canceled.",
    actionImported: "Imported",
    actionRenamed: "Renamed",
    actionSaved: "Saved",
    actionDone: "{action} and verified slot {slot}.",
    confirmLoad: "Load slot {slot} · {name}? This changes the active audio configuration.",
    loadCanceled: "Load canceled.",
    errRecallReadback: "The active preset readback did not match the requested recall.",
    loadDone: "Loaded and verified slot {slot} · {name}.",
    bankChooseHint: "Choose a source preset and destination slot.",
    bankEmptyFile: "This bank is empty.",
    readingPresets: "Reading presets from the selected device…",
    tabWifi: "Wi-Fi",
    wifiTitle: "Saved Wi-Fi profiles",
    wifiDesc: "Store up to two 2.4 GHz networks in flash. If the current one is unavailable, DuinoDCX automatically tries the other and switches to Access Point mode if neither responds.",
    wifiFormTitle: "Save or update a profile",
    wifiSlotLabel: "Profile",
    wifiProfile1: "Profile 1",
    wifiProfile2: "Profile 2",
    wifiSsidLabel: "Network name (SSID)",
    wifiSsidPlaceholder: "e.g. MyHotspot",
    wifiPassLabel: "Password",
    wifiPassPlaceholder: "Optional for open networks",
    wifiSaveBtn: "Save profile",
    wifiScanBtn: "Scan networks",
    wifiNotConfigured: "Not configured",
    wifiConnected: "Connected",
    wifiRemoveBtn: "Remove",
    wifiLoading: "Loading Wi-Fi profiles…",
    wifiSaved: "Saved profile {n}: {ssid}.",
    wifiRemoved: "Removed profile {n}.",
    wifiEnterSsid: "Enter a network name (SSID) first.",
    wifiScanning: "Scanning nearby 2.4 GHz networks…",
    wifiFound: "Found {n} network(s). Pick one from the dropdown below.",
    wifiChooseNetwork: "Choose a scanned network…",
    wifiConfirmRemove: "Remove Wi-Fi profile {n} ({ssid})?",
    wifiErrRead: "Could not load Wi-Fi profiles (HTTP {status}).",
    wifiErrSave: "Could not save Wi-Fi profile (HTTP {status}).",
    wifiErrScan: "Could not scan networks (HTTP {status}).",
    routingTitle: "Routing map",
    routingLive: "Live sync",
    routingLoading: "Reading live routing from DCX2496…",
    routingNoData: "Waiting for DCX2496 state…",
    routingErr: "Could not read routing state (HTTP {status}).",
    routingConfig: "Config",
    routingInputAB: "Inputs A/B",
    routingSum: "Sum",
    routingMuted: "Muted path",
    routingActive: "Active path",
    routingInputs: "INPUTS",
    routingOutputs: "OUTPUTS",
    routingFullRange: "Full",
  },
  it: {
    title: "Preset interni",
    close: "Chiudi",
    tabsLabel: "Sezioni preset",
    tabPresets: "Preset",
    tabManage: "Gestisci slot",
    tabIO: "Importa / Esporta",
    activeLabel: "Preset attivo sul DCX",
    readingActive: "Lettura preset attivo…",
    saveActiveBtn: "Salva",
    confirmSaveActive: "Salvare le impostazioni correnti nello slot attivo {slot} · {name}?",
    refresh: "Aggiorna",
    searchPlaceholder: "Cerca per nome o slot…",
    searchAria: "Cerca preset",
    gridAria: "Preset memorizzati",
    browseHint: "Clicca un preset per selezionarlo, poi premi <strong>Carica preset</strong> (o fai doppio click).",
    manageTitle: "Salva, rinomina, blocca o cancella uno slot",
    manageDesc: "Scegli un numero di slot (1–60) oppure selezionane uno dalla scheda <strong>Preset</strong>. Gli slot bloccati sono protetti da modifiche accidentali.",
    slotLabel: "Slot (1–60)",
    nameLabel: "Nome (opzionale, max 8 caratteri)",
    namePlaceholder: "Mantieni nome attivo",
    saveBtn: "Salva preset attivo qui",
    renameBtn: "Rinomina slot",
    lockBtn: "Blocca / Sblocca",
    clearBtn: "Cancella slot",
    manageHint: "Leggi prima i preset dal DCX premendo <strong>Aggiorna</strong>.",
    exportTitle: "Esporta backup",
    exportDesc: "Scarica l'intero banco preset interno o il set audio attivo in formato <code>.dcx</code> compatibile con Behringer DCX‑Remote.",
    downloadBank: "Scarica banco (.dcx)",
    downloadSet: "Scarica set attivo (.dcx)",
    importTitle: "Importa da un file banco",
    importDesc: "Copia un singolo preset nello slot selezionato (in <strong>Gestisci slot</strong>), oppure ripristina l'intero banco interno.",
    bankFileLabel: "File banco DCX",
    sourcePresetLabel: "Preset sorgente",
    importBtn: "Importa nello slot selezionato",
    restoreBankBtn: "Ripristina intero banco",
    restoreSetTitle: "Ripristina un set attivo",
    restoreSetDesc: "Sostituisci la configurazione audio attiva sul DCX usando un file set <code>XPCR</code> salvato.",
    setFileLabel: "File set DCX",
    restoreSetBtn: "Ripristina set",
    selectHint: "Seleziona un preset qui sopra per caricarlo",
    selectedPrefix: "Selezionato: ",
    alreadyActive: " (già attivo)",
    loadPreset: "Carica preset",
    loadNamed: "Carica {name}",
    reloadPreset: "Ricarica preset",
    unnamed: "Senza nome",
    activeBadge: "Attivo",
    lockedBadge: "Bloccato",
    countOne: "{n} / 60 · {free} liberi",
    countMany: "{n} / 60 · {free} liberi",
    countFiltered: "{shown} / {total} preset",
    freeSlotsTitle: "Slot liberi ({n}) — clicca per selezionare:",
    noFreeSlots: "Tutti i 60 slot interni sono attualmente occupati.",
    slotStateFree: "Lo slot {slot} è libero e pronto per il salvataggio.",
    slotStateUsed: "Lo slot {slot} contiene {name} (verrà sovrascritto salvando).",
    slotStateLocked: "Lo slot {slot} contiene {name} ed è bloccato.",
    emptyBank: "Nessun preset memorizzato su questo DCX.",
    emptySearch: "Nessun preset corrisponde alla ricerca.",
    cardAria: "Slot {slot} · {name}",
    cardAriaLocked: "Slot {slot} · {name} (bloccato)",
    confirmTitle: "Conferma modifica",
    confirmOk: "Conferma",
    confirmCancel: "Annulla",
    legendToggleHint: "Clicca per mostrare o nascondere questo canale sul grafico",
    verifyingWrite: "Attesa salvataggio sul DCX e verifica…",
    errRead: "Lettura dispositivo fallita (HTTP {status})",
    errDeviceChanged: "Il dispositivo selezionato è cambiato. Rileggi i preset.",
    errTransfer: "Trasferimento fallito (HTTP {status})",
    setContains: "Il set contiene il preset attivo {name}.",
    readingCurrent: "Lettura dati attuali dal dispositivo…",
    setMatches: "La configurazione attiva corrisponde già a questo set.",
    confirmRestoreSet: "Ripristinare questo set? La configurazione audio attiva verrà modificata.",
    restoreCanceled: "Ripristino annullato.",
    errSetReadback: "La rilettura del set non corrisponde al file.",
    setRestored: "Set attivo ripristinato e verificato.",
    errBankReadback: "La rilettura del banco non corrisponde alla modifica richiesta.",
    errLockedSlotFile: "Il file banco modifica lo slot bloccato {slot}.",
    bankMatches: "Il banco interno corrisponde già a questo file.",
    confirmRestoreBank: "Ripristinare questo banco? Verranno modificati {changes} slot. Gli slot assenti nel file verranno cancellati.",
    bankRestored: "Banco interno ripristinato e verificato.",
    errEmptySlot: "Lo slot {slot} è vuoto.",
    slotLocked: "bloccato",
    slotUnlocked: "sbloccato",
    slotLockDone: "Slot {slot} {state} e verificato.",
    errSlotLocked: "Lo slot {slot} è bloccato.",
    confirmClear: "Cancellare lo slot {slot} · {name}?",
    clearCanceled: "Cancellazione annullata.",
    clearDone: "Slot {slot} cancellato e verificato.",
    errChooseSource: "Scegli un preset dal file banco.",
    errInvalidName: "Usa fino a otto caratteri ASCII per il nome del preset.",
    confirmOverwrite: "Sovrascrivere lo slot {slot} · {name}?",
    saveCanceled: "Salvataggio annullato.",
    actionImported: "Importato",
    actionRenamed: "Rinominato",
    actionSaved: "Salvato",
    actionDone: "{action} e verificato lo slot {slot}.",
    confirmLoad: "Caricare lo slot {slot} · {name}? La configurazione audio attiva verrà modificata.",
    loadCanceled: "Caricamento annullato.",
    errRecallReadback: "La rilettura del preset attivo non corrisponde al richiamo richiesto.",
    loadDone: "Slot {slot} · {name} caricato e verificato.",
    bankChooseHint: "Scegli un preset sorgente e uno slot di destinazione.",
    bankEmptyFile: "Questo banco è vuoto.",
    readingPresets: "Lettura preset dal dispositivo selezionato…",
    tabWifi: "Wi-Fi",
    wifiTitle: "Profili Wi-Fi memorizzati",
    wifiDesc: "Salva fino a due reti a 2,4 GHz in flash. Se quella attuale non è disponibile, DuinoDCX prova automaticamente l'altra e passa in modalità Access Point se nessuna risponde.",
    wifiFormTitle: "Salva o aggiorna un profilo",
    wifiSlotLabel: "Profilo",
    wifiProfile1: "Profilo 1",
    wifiProfile2: "Profilo 2",
    wifiSsidLabel: "Nome rete (SSID)",
    wifiSsidPlaceholder: "es. MioHotspot",
    wifiPassLabel: "Password",
    wifiPassPlaceholder: "Opzionale per reti aperte",
    wifiSaveBtn: "Salva profilo",
    wifiScanBtn: "Cerca reti",
    wifiNotConfigured: "Non configurata",
    wifiConnected: "Connessa",
    wifiRemoveBtn: "Rimuovi",
    wifiLoading: "Caricamento profili Wi-Fi…",
    wifiSaved: "Profilo {n} salvato: {ssid}.",
    wifiRemoved: "Profilo {n} rimosso.",
    wifiEnterSsid: "Inserisci prima un nome rete (SSID).",
    wifiScanning: "Scansione reti a 2,4 GHz…",
    wifiFound: "Trovate {n} reti. Scegline una dal menu a tendina qui sotto.",
    wifiChooseNetwork: "Scegli una rete trovata…",
    wifiConfirmRemove: "Rimuovere il profilo Wi-Fi {n} ({ssid})?",
    wifiErrRead: "Impossibile leggere i profili Wi-Fi (HTTP {status}).",
    wifiErrSave: "Impossibile salvare il profilo Wi-Fi (HTTP {status}).",
    wifiErrScan: "Impossibile eseguire la scansione reti (HTTP {status}).",
    routingTitle: "Mappa routing",
    routingLive: "Sync live",
    routingLoading: "Lettura routing live dal DCX2496…",
    routingNoData: "In attesa dello stato dal DCX2496…",
    routingErr: "Impossibile leggere lo stato routing (HTTP {status}).",
    routingConfig: "Config",
    routingInputAB: "Ingressi A/B",
    routingSum: "Somma",
    routingMuted: "Percorso muto",
    routingActive: "Percorso attivo",
    routingInputs: "INGRESSI",
    routingOutputs: "USCITE",
    routingFullRange: "Full",
  },
};

const LANG_KEY = "duinodcx.lang";

function detectLang() {
  try {
    const saved = localStorage.getItem(LANG_KEY);
    if (saved === "en" || saved === "it") {
      return saved;
    }
  } catch {}
  const list = navigator.languages?.length ? navigator.languages : [navigator.language || "en"];
  for (const tag of list) {
    const code = String(tag).toLowerCase();
    if (code.startsWith("it")) {
      return "it";
    }
    if (code.startsWith("en")) {
      return "en";
    }
  }
  return "en";
}

let lang = detectLang();

function t(key, params = {}) {
  const template = MESSAGES[lang][key] ?? MESSAGES.en[key] ?? key;
  return template.replace(/\{(\w+)\}/g, (_, name) => String(params[name] ?? ""));
}

const dialog = document.querySelector("#preset-dialog");
const langButtons = [...dialog.querySelectorAll("[data-pd-lang]")];

function applyTranslations() {
  dialog.lang = lang;
  for (const btn of langButtons) {
    btn.setAttribute("aria-pressed", String(btn.dataset.pdLang === lang));
  }
  for (const el of dialog.querySelectorAll("[data-i18n]")) {
    el.textContent = t(el.dataset.i18n);
  }
  for (const el of dialog.querySelectorAll("[data-i18n-html]")) {
    el.innerHTML = t(el.dataset.i18nHtml);
  }
  for (const el of dialog.querySelectorAll("[data-i18n-placeholder]")) {
    el.placeholder = t(el.dataset.i18nPlaceholder);
  }
  for (const el of dialog.querySelectorAll("[data-i18n-aria]")) {
    el.setAttribute("aria-label", t(el.dataset.i18nAria));
  }
}

applyTranslations();

const refresh = document.querySelector("#refresh");
const saveActive = document.querySelector("#save-active");
const status = document.querySelector("#status");
const loader = document.querySelector("#pd-loader");
const loaderText = document.querySelector("#pd-loader-text");
const confirmDialog = document.querySelector("#pd-confirm-dialog");
const confirmTitle = document.querySelector("#pdc-title");
const confirmMessage = document.querySelector("#pdc-message");
const confirmOk = document.querySelector("#pdc-ok");
const confirmCancel = document.querySelector("#pdc-cancel");
const grid = document.querySelector("#presets");
const searchInput = document.querySelector("#preset-search");
const countBadge = document.querySelector("#preset-count");
const download = document.querySelector("#download");
const currentStatus = document.querySelector("#current-status");
const selection = document.querySelector("#preset-selection");
const edit = document.querySelector("#edit");
const manageHint = document.querySelector("#manage-hint");
const slotInput = document.querySelector("#slot");
const slotState = document.querySelector("#slot-state");
const freeSlotsWrap = document.querySelector("#free-slots-wrap");
const freeSlotsLabel = document.querySelector("#free-slots-label");
const freeSlotsList = document.querySelector("#free-slots-list");
const nameInput = document.querySelector("#name");
const store = document.querySelector("#store");
const rename = document.querySelector("#rename");
const recall = document.querySelector("#recall");
const toggleLock = document.querySelector("#toggle-lock");
const clear = document.querySelector("#clear");
const importer = document.querySelector("#import");
const bankFile = document.querySelector("#bank-file");
const sourcePreset = document.querySelector("#source-preset");
const importPreset = document.querySelector("#import-preset");
const restoreBank = document.querySelector("#restore-bank");
const fileStatus = document.querySelector("#file-status");
const setFile = document.querySelector("#set-file");
const restoreSet = document.querySelector("#restore-set");
const setStatus = document.querySelector("#set-status");
const tabs = [...dialog.querySelectorAll("[data-pd-tab]")];
const panels = [...dialog.querySelectorAll("[data-pd-panel]")];
let wifiBox = null;
let wifiList = null;
let wifiStatus = null;
let wifiSlot = null;
let wifiSsid = null;
let wifiPassword = null;
let wifiScan = null;
let wifiScanList = null;

let filePresets = [];
let fileBank;
let setDocument;
let downloadUrl;
let activeSlot = null;
let activePresetInfo = null;
let selectedSlot = null;
let displayedPresets = [];
let lastWifiData = null;
let reading = false;

function setStatusMessage(message, tone = "", busy = false) {
  status.replaceChildren();
  if (busy && message) {
    const sp = document.createElement("span");
    sp.className = "pd-spinner-sm";
    sp.setAttribute("aria-hidden", "true");
    status.append(sp);
  }
  status.append(message);
  if (tone) {
    status.dataset.tone = tone;
  } else {
    delete status.dataset.tone;
  }
}

function showLoader(message) {
  if (!loader) {
    return;
  }
  if (message) {
    loaderText.textContent = message;
    loader.hidden = false;
  } else {
    loader.hidden = true;
  }
}

function confirmAction(message, { danger = false } = {}) {
  if (!confirmDialog || typeof confirmDialog.showModal !== "function") {
    return Promise.resolve(window.confirm(message));
  }
  confirmTitle.textContent = t("confirmTitle");
  confirmMessage.textContent = message;
  confirmOk.textContent = t("confirmOk");
  confirmCancel.textContent = t("confirmCancel");
  confirmOk.className = "btn btn-sm " + (danger ? "btn-danger" : "btn-primary");
  return new Promise(resolve => {
    const finish = result => {
      confirmOk.removeEventListener("click", onOk);
      confirmCancel.removeEventListener("click", onCancel);
      confirmDialog.removeEventListener("cancel", onCancel);
      if (confirmDialog.open) {
        confirmDialog.close();
      }
      resolve(result);
    };
    const onOk = () => finish(true);
    const onCancel = event => {
      if (event) {
        event.preventDefault();
      }
      finish(false);
    };
    confirmOk.addEventListener("click", onOk);
    confirmCancel.addEventListener("click", onCancel);
    confirmDialog.addEventListener("cancel", onCancel);
    confirmDialog.showModal();
  });
}

function switchTab(name) {
  for (const tab of tabs) {
    tab.setAttribute("aria-selected", String(tab.dataset.pdTab === name));
  }
  for (const panel of panels) {
    panel.hidden = panel.dataset.pdPanel !== name;
  }
}

for (const tab of tabs) {
  tab.addEventListener("click", () => switchTab(tab.dataset.pdTab));
}

function formatSlot(slot) {
  return String(slot).padStart(2, "0");
}

function setReading(busy) {
  reading = busy;
  refresh.disabled = reading;
  saveActive.disabled = reading || activeSlot === null;
  store.disabled = reading;
  rename.disabled = reading;
  toggleLock.disabled = reading;
  clear.disabled = reading;
  bankFile.disabled = reading;
  sourcePreset.disabled = reading || filePresets.length === 0;
  importPreset.disabled = sourcePreset.disabled;
  restoreBank.disabled = reading || !fileBank;
  setFile.disabled = reading;
  restoreSet.disabled = reading || !setDocument;
  updateSelection();
}

function updateSelection() {
  const selected = displayedPresets.find(preset => preset.slot === selectedSlot);
  if (selected) {
    const isCurrent = selected.slot === activeSlot;
    selection.replaceChildren(t("selectedPrefix"));
    const strong = document.createElement("strong");
    strong.textContent = `${formatSlot(selected.slot)} · ${selected.name}`;
    selection.append(strong);
    if (isCurrent) {
      selection.append(t("alreadyActive"));
    }
    recall.textContent = isCurrent ? t("reloadPreset") : t("loadNamed", { name: selected.name });
  } else {
    selection.textContent = t("selectHint");
    recall.textContent = t("loadPreset");
  }
  recall.disabled = reading || !selected;
  for (const card of grid.querySelectorAll(".pd-card")) {
    const slot = Number(card.dataset.slot);
    card.disabled = reading;
    card.setAttribute("aria-pressed", String(slot === selectedSlot));
    card.classList.toggle("is-active", slot === activeSlot);
    const badge = card.querySelector(".pd-badge-active");
    if (badge) {
      badge.hidden = slot !== activeSlot;
    }
  }
}

function showActive(info) {
  activePresetInfo = info;
  activeSlot = info.slot;
  const label = info.name || t("unnamed");
  currentStatus.textContent = info.slot === null ? label : `${formatSlot(info.slot)} · ${label}`;
  saveActive.disabled = reading || activeSlot === null;
  updateSelection();
}

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function read(path, target, { retries = 0, retryDelay = 1200 } = {}) {
  for (let attempt = 0; ; attempt++) {
    const response = await fetch(path, { cache: "no-store" });
    if ((response.status === 503 || response.status === 504) && attempt < retries) {
      await sleep(retryDelay);
      continue;
    }
    if (!response.ok) {
      throw new Error(t("errRead", { status: response.status }));
    }
    const device = response.headers.get("X-DCX-Device");
    if (target) {
      if (device === null || (target.device !== undefined && target.device !== device)) {
        throw new Error(t("errDeviceChanged"));
      }
      target.device = device;
    }
    return response.arrayBuffer();
  }
}

async function write(path, document, target) {
  const response = await fetch(path, {
    method: "PUT",
    headers: { "Content-Type": "application/octet-stream", "X-DCX-Device": target.device },
    body: document,
  });
  if (response.status !== 202) {
    throw new Error(t("errTransfer", { status: response.status }));
  }
}

function renderPresetGrid() {
  const query = searchInput.value.trim().toLowerCase();
  const filtered = query
    ? displayedPresets.filter(({ slot, name }) =>
        String(slot).includes(query) || formatSlot(slot).includes(query) || name.toLowerCase().includes(query))
    : displayedPresets;

  countBadge.textContent = query
    ? t("countFiltered", { shown: filtered.length, total: displayedPresets.length })
    : t(displayedPresets.length === 1 ? "countOne" : "countMany", {
        n: displayedPresets.length,
        free: Math.max(0, 60 - displayedPresets.length),
      });

  grid.replaceChildren();
  if (filtered.length === 0) {
    const empty = document.createElement("div");
    empty.className = "pd-empty";
    empty.textContent = displayedPresets.length === 0 ? t("emptyBank") : t("emptySearch");
    grid.append(empty);
    grid.hidden = false;
    return;
  }

  for (const { slot, name, locked } of filtered) {
    const displayName = name || t("unnamed");
    const card = document.createElement("button");
    card.type = "button";
    card.className = "pd-card";
    card.dataset.slot = slot;
    card.setAttribute("aria-label", t(locked ? "cardAriaLocked" : "cardAria", { slot, name: displayName }));

    const radio = document.createElement("span");
    radio.className = "pd-radio";
    radio.setAttribute("aria-hidden", "true");

    const slotPill = document.createElement("span");
    slotPill.className = "pd-slot";
    slotPill.textContent = formatSlot(slot);

    const meta = document.createElement("span");
    meta.className = "pd-card-meta";

    const nameEl = document.createElement("span");
    nameEl.className = "pd-card-name";
    nameEl.textContent = displayName;

    const badges = document.createElement("span");
    badges.className = "pd-badges";

    const activeBadge = document.createElement("span");
    activeBadge.className = "pd-badge pd-badge-active";
    activeBadge.textContent = t("activeBadge");
    activeBadge.hidden = slot !== activeSlot;
    badges.append(activeBadge);

    if (locked) {
      const lockBadge = document.createElement("span");
      lockBadge.className = "pd-badge pd-badge-locked";
      lockBadge.textContent = t("lockedBadge");
      badges.append(lockBadge);
    }

    meta.append(nameEl, badges);
    card.append(radio, slotPill, meta);

    card.addEventListener("click", () => {
      selectedSlot = slot;
      slotInput.value = slot;
      updateSelection();
      updateSlotStateHint();
    });
    card.addEventListener("dblclick", () => {
      selectedSlot = slot;
      slotInput.value = slot;
      updateSelection();
      if (!reading) {
        changePreset("recall");
      }
    });

    grid.append(card);
  }
  grid.hidden = false;
  updateSelection();
}

function updateSlotStateHint() {
  if (!slotState || displayedPresets.length === 0) {
    return;
  }
  const slot = slotInput.valueAsNumber;
  if (!Number.isInteger(slot) || slot < 1 || slot > 60) {
    slotState.textContent = "";
    delete slotState.dataset.tone;
    return;
  }
  const stored = displayedPresets.find(preset => preset.slot === slot);
  if (!stored) {
    slotState.textContent = t("slotStateFree", { slot: formatSlot(slot) });
    slotState.dataset.tone = "free";
  } else if (stored.locked) {
    slotState.textContent = t("slotStateLocked", { slot: formatSlot(slot), name: stored.name });
    slotState.dataset.tone = "locked";
  } else {
    slotState.textContent = t("slotStateUsed", { slot: formatSlot(slot), name: stored.name });
    slotState.dataset.tone = "used";
  }
  if (freeSlotsList) {
    for (const btn of freeSlotsList.querySelectorAll(".pd-free-pill")) {
      btn.setAttribute("aria-pressed", String(Number(btn.dataset.freeSlot) === slot));
    }
  }
}

function renderFreeSlots(bank) {
  if (!freeSlotsWrap || !freeSlotsList) {
    return;
  }
  const occupied = new Set(displayedPresets.map(preset => preset.slot));
  const flags = bank ? new Uint8Array(bank, 12, 60) : null;
  const free = [];
  for (let slot = 1; slot <= 60; slot++) {
    if (!occupied.has(slot) && !(flags && (flags[slot - 1] & 1))) {
      free.push(slot);
    }
  }
  freeSlotsWrap.hidden = false;
  freeSlotsList.replaceChildren();
  if (free.length === 0) {
    freeSlotsLabel.textContent = t("noFreeSlots");
  } else {
    freeSlotsLabel.textContent = t("freeSlotsTitle", { n: free.length });
    for (const slot of free) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "pd-free-pill";
      btn.dataset.freeSlot = slot;
      btn.textContent = formatSlot(slot);
      btn.setAttribute("aria-pressed", String(slotInput.valueAsNumber === slot));
      btn.addEventListener("click", () => {
        slotInput.value = slot;
        updateSlotStateHint();
        nameInput.focus();
      });
      freeSlotsList.append(btn);
    }
  }
  updateSlotStateHint();
}

let lastLoadedBank = null;

function showBank(bank, presets) {
  lastLoadedBank = bank;
  displayedPresets = presets;
  if (!presets.some(preset => preset.slot === selectedSlot)) {
    selectedSlot = null;
  }
  renderPresetGrid();
  renderFreeSlots(bank);
  if (downloadUrl) {
    URL.revokeObjectURL(downloadUrl);
  }
  downloadUrl = URL.createObjectURL(new Blob([bank], { type: "application/octet-stream" }));
  download.href = downloadUrl;
  download.hidden = false;
  edit.hidden = false;
  manageHint.hidden = true;
  importer.hidden = false;
}

searchInput.addEventListener("input", () => {
  if (displayedPresets.length > 0) {
    renderPresetGrid();
  }
});

function samePreset(expected, observed) {
  return observed && expected.slot === observed.slot &&
    bytesEqual(expected.nameBytes, observed.nameBytes) &&
    bytesEqual(expected.parameters, observed.parameters);
}

setFile.addEventListener("change", async () => {
  setDocument = undefined;
  setStatus.textContent = "";
  setReading(true);
  try {
    const file = setFile.files[0];
    if (!file) {
      return;
    }
    const document = await file.arrayBuffer();
    const active = parseCurrentPreset(document);
    setDocument = document;
    setStatus.textContent = t("setContains", { name: active.name || t("unnamed") });
  } catch (error) {
    setStatus.textContent = error.message;
  } finally {
    setReading(false);
  }
});

restoreSet.addEventListener("click", async () => {
  if (!setDocument) {
    return;
  }
  if (!await confirmAction(t("confirmRestoreSet"))) {
    setStatus.textContent = t("restoreCanceled");
    return;
  }
  setReading(true);
  setStatus.textContent = t("readingCurrent");
  try {
    const target = {};
    const before = await read("/api/current-preset", target);
    const expected = new Uint8Array(setDocument);
    if (bytesEqual(expected, new Uint8Array(before))) {
      setStatus.textContent = t("setMatches");
      return;
    }
    await write("/api/current-preset", setDocument, target);
    setStatus.textContent = t("verifyingWrite");
    await sleep(600);
    const checked = await read("/api/current-preset", target, { retries: 3, retryDelay: 1000 });
    if (!bytesEqual(expected, new Uint8Array(checked))) {
      throw new Error(t("errSetReadback"));
    }
    const active = parseCurrentPreset(checked);
    showActive(active);
    setStatus.textContent = t("setRestored");
  } catch (error) {
    setStatus.textContent = error.message;
  } finally {
    setReading(false);
  }
});

async function writeVerifiedBank(document, expected, target) {
  await write("/api/preset-bank", document, target);
  setStatusMessage(t("verifyingWrite"), "", true);
  await sleep(1500);
  const checkedBank = await read("/api/preset-bank", target, { retries: 3, retryDelay: 1500 });
  const checked = parseBank(checkedBank);
  if (checked.length !== expected.length ||
      !expected.every(preset => samePreset(preset, checked.find(other => other.slot === preset.slot))) ||
      !bytesEqual(new Uint8Array(document, 12, 60), new Uint8Array(checkedBank, 12, 60))) {
    throw new Error(t("errBankReadback"));
  }
  showBank(checkedBank, checked);
}

restoreBank.addEventListener("click", async () => {
  if (!fileBank) {
    return;
  }
  setReading(true);
  setStatusMessage(t("readingCurrent"), "", true);
  try {
    const target = {};
    const bank = await read("/api/preset-bank", target);
    const existing = new Map(parseBank(bank).map(preset => [preset.slot, preset]));
    const replacement = new Map(filePresets.map(preset => [preset.slot, preset]));
    const beforeFlags = new Uint8Array(bank, 12, 60);
    const afterFlags = new Uint8Array(fileBank, 12, 60);
    let changes = 0;
    for (let slot = 1; slot <= 60; slot++) {
      const before = existing.get(slot);
      const after = replacement.get(slot);
      const sameContents = before ? samePreset(before, after) : !after;
      if (sameContents && beforeFlags[slot - 1] === afterFlags[slot - 1]) {
        continue;
      }
      if (beforeFlags[slot - 1] & 1) {
        throw new Error(t("errLockedSlotFile", { slot }));
      }
      changes++;
    }
    if (!changes) {
      setStatusMessage(t("bankMatches"), "ok");
      return;
    }
    if (!await confirmAction(t("confirmRestoreBank", { changes }), { danger: true })) {
      setStatusMessage(t("restoreCanceled"));
      return;
    }
    await writeVerifiedBank(fileBank, filePresets, target);
    setStatusMessage(t("bankRestored"), "ok");
  } catch (error) {
    setStatusMessage(error.message, "error");
  } finally {
    setReading(false);
  }
});

async function changePreset(operation) {
  if (operation !== "recall" && !slotInput.reportValidity()) {
    return;
  }
  const slot = operation === "recall" ? selectedSlot : slotInput.valueAsNumber;
  const cached = displayedPresets.find(preset => preset.slot === slot);

  // Instant upfront validation & confirmation (no 4-second wait!)
  if (operation === "clear") {
    if (!cached) {
      setStatusMessage(t("errEmptySlot", { slot }), "error");
      return;
    }
    if (cached.locked) {
      setStatusMessage(t("errSlotLocked", { slot }), "error");
      return;
    }
    if (!await confirmAction(t("confirmClear", { slot, name: cached.name }), { danger: true })) {
      setStatusMessage(t("clearCanceled"));
      return;
    }
  } else if (operation === "recall") {
    if (!cached) {
      setStatusMessage(t("errEmptySlot", { slot }), "error");
      return;
    }
    if (!await confirmAction(t("confirmLoad", { slot, name: cached.name }))) {
      setStatusMessage(t("loadCanceled"));
      return;
    }
  } else if (operation === "save" || operation === "import") {
    if (cached?.locked) {
      setStatusMessage(t("errSlotLocked", { slot }), "error");
      return;
    }
    if (cached && !await confirmAction(t("confirmOverwrite", { slot, name: cached.name }))) {
      setStatusMessage(t("saveCanceled"));
      return;
    }
  }

  setReading(true);
  setStatusMessage(t("readingCurrent"), "", true);
  try {
    const target = {};
    const bank = await read("/api/preset-bank", target);
    const presets = parseBank(bank);
    const stored = presets.find(preset => preset.slot === slot);
    if (operation === "toggle-lock" || operation === "clear") {
      if (!stored) {
        throw new Error(t("errEmptySlot", { slot }));
      }
      if (operation === "toggle-lock") {
        const document = bank.slice(0);
        new Uint8Array(document)[11 + slot] ^= 1;
        await writeVerifiedBank(document, presets, target);
        setStatusMessage(t("slotLockDone", { slot, state: t(stored.locked ? "slotUnlocked" : "slotLocked") }), "ok");
        return;
      }
      if (stored.locked) {
        throw new Error(t("errSlotLocked", { slot }));
      }
      const remaining = presets.filter(preset => preset.slot !== slot);
      await writeVerifiedBank(encodeBank(bank, remaining), remaining, target);
      setStatusMessage(t("clearDone", { slot }), "ok");
      return;
    }
    if (operation !== "recall") {
      if (stored?.locked || (new Uint8Array(bank)[11 + slot] & 1)) {
        throw new Error(t("errSlotLocked", { slot }));
      }
      if (operation === "rename" && !stored) {
        throw new Error(t("errEmptySlot", { slot }));
      }
      const source = operation === "import"
        ? filePresets.find(preset => preset.slot === Number(sourcePreset.value))
        : operation === "rename" ? stored
        : parseCurrentPreset(await read("/api/current-preset", target));
      if (!source) {
        throw new Error(t("errChooseSource"));
      }
      const name = operation === "import" ? "" : nameInput.value.trim();
      if ((name || operation === "rename") && !/^[ -~]{1,8}$/.test(name)) {
        throw new Error(t("errInvalidName"));
      }
      const nameBytes = name ? Uint8Array.of(...new TextEncoder().encode(name.padEnd(8)), 0, 0)
        : source.nameBytes;
      const updated = [...presets.filter(preset => preset.slot !== slot), { ...source, slot, nameBytes }];
      await writeVerifiedBank(encodeBank(bank, updated), updated, target);
      const actionKey = { import: "actionImported", rename: "actionRenamed", save: "actionSaved" }[operation];
      setStatusMessage(t("actionDone", { action: t(actionKey), slot }), "ok");
    } else {
      if (!stored) {
        throw new Error(t("errEmptySlot", { slot }));
      }
      const snapshot = await read("/api/current-preset", target);
      await write("/api/current-preset", prepareRecall(snapshot, stored), target);
      setStatusMessage(t("verifyingWrite"), "", true);
      await sleep(600);
      const checked = parseCurrentPreset(await read("/api/current-preset", target, { retries: 3, retryDelay: 1000 }));
      if (!samePreset(stored, checked)) {
        throw new Error(t("errRecallReadback"));
      }
      showActive(checked);
      setStatusMessage(t("loadDone", { slot, name: stored.name }), "ok");
    }
  } catch (error) {
    setStatusMessage(error.message, "error");
  } finally {
    setReading(false);
  }
}

slotInput.addEventListener("input", updateSlotStateHint);
edit.addEventListener("submit", event => event.preventDefault());
store.addEventListener("click", () => changePreset("save"));
rename.addEventListener("click", () => changePreset("rename"));
recall.addEventListener("click", () => changePreset("recall"));
toggleLock.addEventListener("click", () => changePreset("toggle-lock"));
clear.addEventListener("click", () => changePreset("clear"));
importPreset.addEventListener("click", () => changePreset("import"));

bankFile.addEventListener("change", async () => {
  filePresets = [];
  fileBank = undefined;
  sourcePreset.replaceChildren();
  fileStatus.textContent = "";
  setReading(true);
  try {
    const file = bankFile.files[0];
    if (!file) {
      return;
    }
    const document = await file.arrayBuffer();
    filePresets = parseBank(document);
    fileBank = document;
    for (const { slot, name } of filePresets) {
      sourcePreset.add(new Option(`${formatSlot(slot)} · ${name}`, slot));
    }
    fileStatus.textContent = filePresets.length ? t("bankChooseHint") : t("bankEmptyFile");
  } catch (error) {
    fileStatus.textContent = error.message;
  } finally {
    setReading(false);
  }
});

async function loadPresets() {
  if (reading) {
    return;
  }
  setReading(true);
  grid.hidden = true;
  download.hidden = true;
  currentStatus.textContent = t("readingActive");
  setStatusMessage("");
  showLoader(t("readingPresets"));
  try {
    const target = {};
    try {
      showActive(parseCurrentPreset(await read("/api/current-preset", target)));
    } catch (error) {
      activeSlot = null;
      currentStatus.textContent = error.message;
    }
    const bank = await read("/api/preset-bank", target);
    const presets = parseBank(bank);
    showBank(bank, presets);
    setStatusMessage("");
  } catch (error) {
    manageHint.hidden = false;
    setStatusMessage(error.message, "error");
  } finally {
    showLoader("");
    setReading(false);
  }
}

async function saveToActiveSlot() {
  if (activeSlot === null || reading) {
    return;
  }
  const slot = activeSlot;
  const cached = displayedPresets.find(preset => preset.slot === slot);
  if (cached?.locked) {
    setStatusMessage(t("errSlotLocked", { slot }), "error");
    return;
  }
  const initialName = cached ? cached.name : (activePresetInfo?.name || t("unnamed"));
  if (!await confirmAction(t("confirmSaveActive", { slot, name: initialName }))) {
    setStatusMessage(t("saveCanceled"));
    return;
  }
  setReading(true);
  setStatusMessage(t("readingCurrent"), "", true);
  try {
    const target = {};
    const bank = await read("/api/preset-bank", target);
    const presets = parseBank(bank);
    const stored = presets.find(preset => preset.slot === slot);
    if (stored?.locked || (new Uint8Array(bank)[11 + slot] & 1)) {
      throw new Error(t("errSlotLocked", { slot }));
    }
    const current = parseCurrentPreset(await read("/api/current-preset", target));
    const displayName = stored ? stored.name : (current.name || t("unnamed"));
    const nameBytes = stored ? stored.nameBytes : current.nameBytes;
    const updated = [...presets.filter(preset => preset.slot !== slot), { ...current, slot, nameBytes }];
    await writeVerifiedBank(encodeBank(bank, updated), updated, target);
    showActive({ ...current, slot, nameBytes, name: displayName });
    setStatusMessage(t("actionDone", { action: t("actionSaved"), slot }), "ok");
  } catch (error) {
    setStatusMessage(error.message, "error");
  } finally {
    setReading(false);
  }
}

saveActive.addEventListener("click", saveToActiveSlot);
refresh.addEventListener("click", loadPresets);
dialog.addEventListener("preset-open", () => {
  switchTab("browse");
  loadPresets();
});
countBadge.textContent = t("countMany", { n: 0, free: 60 });

function setWifiStatus(message, tone = "") {
  if (!wifiStatus) {
    return;
  }
  wifiStatus.textContent = message;
  if (tone) {
    wifiStatus.dataset.tone = tone;
  } else {
    delete wifiStatus.dataset.tone;
  }
}

function renderWifiProfiles(data) {
  lastWifiData = data;
  if (!wifiList) {
    return;
  }
  const current = data.current || "";
  const profiles = Array.isArray(data.profiles) ? data.profiles : ["", ""];
  wifiList.replaceChildren();
  profiles.forEach((ssid, index) => {
    const item = document.createElement("div");
    const isConnected = Boolean(ssid && ssid === current);
    item.className = "dcx-wifi-card" + (isConnected ? " is-connected" : "");

    const meta = document.createElement("div");
    meta.style.minWidth = "0";
    const label = document.createElement("div");
    label.className = "small text-muted";
    label.textContent = t(index === 0 ? "wifiProfile1" : "wifiProfile2");
    const value = document.createElement("div");
    value.style.fontWeight = ssid ? "600" : "400";
    value.style.fontStyle = ssid ? "normal" : "italic";
    value.textContent = ssid || t("wifiNotConfigured");
    meta.append(label, value);
    if (isConnected) {
      const badge = document.createElement("span");
      badge.className = "badge badge-success mt-1";
      badge.textContent = data.ip ? `${t("wifiConnected")} · ${data.ip}` : t("wifiConnected");
      meta.append(badge);
    }

    item.append(meta);
    if (ssid) {
      const remove = document.createElement("button");
      remove.type = "button";
      remove.className = "btn btn-outline-danger btn-sm";
      remove.textContent = t("wifiRemoveBtn");
      remove.addEventListener("click", async () => {
        if (!await confirmAction(t("wifiConfirmRemove", { n: index + 1, ssid }), { danger: true })) {
          return;
        }
        await saveWifiProfile(index, "", "");
      });
      item.append(remove);
    }
    wifiList.append(item);
  });
}

function buildWifiProfilesBox() {
  const box = document.createElement("div");
  box.className = "dcx-wifi-profiles";
  box.innerHTML = `
    <h6 data-w-i18n="wifiTitle"></h6>
    <p data-w-i18n="wifiDesc"></p>
    <div id="dcx-wifi-list" style="display:flex;flex-direction:column;gap:.45rem;"></div>
    <p id="dcx-wifi-status" class="dcx-wifi-status" role="status"></p>
    <form id="dcx-wifi-form" class="mt-1">
      <div class="form-row">
        <div class="form-group col-sm-4 mb-2">
          <label class="small mb-1" for="dcx-wifi-slot" data-w-i18n="wifiSlotLabel"></label>
          <select class="form-control form-control-sm" id="dcx-wifi-slot">
            <option value="0" data-w-i18n="wifiProfile1"></option>
            <option value="1" data-w-i18n="wifiProfile2"></option>
          </select>
        </div>
        <div class="form-group col-sm-8 mb-2">
          <label class="small mb-1" for="dcx-wifi-ssid" data-w-i18n="wifiSsidLabel"></label>
          <input class="form-control form-control-sm" id="dcx-wifi-ssid" maxlength="32" data-w-ph="wifiSsidPlaceholder">
        </div>
      </div>
      <div class="form-group mb-2" id="dcx-wifi-scan-wrap" hidden>
        <label class="small mb-1" for="dcx-wifi-scan-select" data-w-i18n="wifiChooseNetwork"></label>
        <select class="form-control form-control-sm" id="dcx-wifi-scan-select"></select>
      </div>
      <div class="form-group mb-2">
        <label class="small mb-1" for="dcx-wifi-password" data-w-i18n="wifiPassLabel"></label>
        <input class="form-control form-control-sm" id="dcx-wifi-password" type="password" maxlength="64" autocomplete="new-password" data-w-ph="wifiPassPlaceholder">
      </div>
      <div class="d-flex flex-wrap" style="gap:.5rem;">
        <button type="submit" class="btn btn-primary btn-sm" data-w-i18n="wifiSaveBtn"></button>
        <button type="button" class="btn btn-secondary btn-sm" id="dcx-wifi-scan" data-w-i18n="wifiScanBtn"></button>
      </div>
    </form>
  `;
  wifiBox = box;
  wifiList = box.querySelector("#dcx-wifi-list");
  wifiStatus = box.querySelector("#dcx-wifi-status");
  wifiSlot = box.querySelector("#dcx-wifi-slot");
  wifiSsid = box.querySelector("#dcx-wifi-ssid");
  wifiPassword = box.querySelector("#dcx-wifi-password");
  wifiScan = box.querySelector("#dcx-wifi-scan");
  wifiScanList = box.querySelector("#dcx-wifi-scan-select");
  const wifiScanWrap = box.querySelector("#dcx-wifi-scan-wrap");

  wifiScanList.addEventListener("change", () => {
    if (wifiScanList.value) {
      wifiSsid.value = wifiScanList.value;
      wifiPassword.focus();
    }
  });

  box.querySelector("#dcx-wifi-form").addEventListener("submit", async event => {
    event.preventDefault();
    const ssid = wifiSsid.value.trim();
    if (!ssid) {
      setWifiStatus(t("wifiEnterSsid"), "error");
      wifiSsid.focus();
      return;
    }
    await saveWifiProfile(Number(wifiSlot.value), ssid, wifiPassword.value);
  });

  wifiScan.addEventListener("click", async () => {
    wifiScan.disabled = true;
    setWifiStatus(t("wifiScanning"));
    try {
      const response = await fetch("/api/networks", { cache: "no-store" });
      if (!response.ok) {
        throw new Error(t("wifiErrScan", { status: response.status }));
      }
      const networks = [...new Set(await response.json())].filter(Boolean).sort();
      const placeholder = new Option(t("wifiChooseNetwork"), "");
      placeholder.disabled = true;
      placeholder.selected = true;
      wifiScanList.replaceChildren(placeholder, ...networks.map(ssid => new Option(ssid, ssid)));
      wifiScanWrap.hidden = networks.length === 0;
      setWifiStatus(t("wifiFound", { n: networks.length }), "ok");
    } catch (error) {
      setWifiStatus(error.message, "error");
    } finally {
      wifiScan.disabled = false;
    }
  });

  applyWifiBoxTranslations();
  return box;
}

function applyWifiBoxTranslations() {
  if (!wifiBox) {
    return;
  }
  for (const el of wifiBox.querySelectorAll("[data-w-i18n]")) {
    el.textContent = t(el.dataset.wI18n);
  }
  for (const el of wifiBox.querySelectorAll("[data-w-ph]")) {
    el.placeholder = t(el.dataset.wPh);
  }
  if (lastWifiData) {
    renderWifiProfiles(lastWifiData);
  }
}

function mountWifiProfilesIfOpen() {
  const modals = document.querySelectorAll(".modal-content");
  for (const modal of modals) {
    if (modal.id === "preset-dialog") {
      continue;
    }
    const header = modal.querySelector(".modal-title");
    const body = modal.querySelector(".modal-body");
    if (!header || !body) {
      continue;
    }
    const titleText = header.textContent.trim();
    if ((titleText === "Wifi Setup" || titleText === "Configurazione Wi-Fi") && !body.querySelector(".dcx-wifi-profiles")) {
      body.append(buildWifiProfilesBox());
      loadWifiProfiles();
    }
  }
}

async function loadWifiProfiles() {
  setWifiStatus(t("wifiLoading"));
  try {
    const response = await fetch("/api/wifi-profiles", { cache: "no-store" });
    if (!response.ok) {
      throw new Error(t("wifiErrRead", { status: response.status }));
    }
    renderWifiProfiles(await response.json());
    setWifiStatus("");
  } catch (error) {
    setWifiStatus(error.message, "error");
  }
}

async function saveWifiProfile(slot, ssid, password) {
  const body = new URLSearchParams({ slot: String(slot), ssid, password });
  try {
    const response = await fetch("/api/wifi-profiles", {
      method: "PUT",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body,
    });
    if (!response.ok) {
      throw new Error(t("wifiErrSave", { status: response.status }));
    }
    renderWifiProfiles(await response.json());
    setWifiStatus(
      ssid ? t("wifiSaved", { n: slot + 1, ssid }) : t("wifiRemoved", { n: slot + 1 }),
      "ok"
    );
    if (ssid) {
      wifiPassword.value = "";
    }
  } catch (error) {
    setWifiStatus(error.message, "error");
  }
}

const UI_TEXT_IT = {
  "Internal presets": "Preset interni",
  "Presets": "Preset",
  "Routing map": "Mappa routing",
  "Reset (0 dB)": "Azzera (0 dB)",
  "+ Add EQ band": "+ Aggiungi banda EQ",
  "Wifi Setup": "Configurazione Wi-Fi",
  "Settings": "Impostazioni",
  "Firmware Update": "Aggiornamento firmware",
  "Close": "Chiudi",
  "Save": "Salva",
  "Connect": "Connetti",
  "Disconnect": "Disconnetti",
  "Download": "Scarica",
  "Network": "Rete",
  "Choose a network": "Scegli una rete",
  "Username": "Nome utente",
  "Password": "Password",
  "Access Point SSID": "SSID Access Point",
  "Access Point Password": "Password Access Point",
  "MDNS Host Name": "Nome host mDNS",
  "Hardware Flow Control": "Controllo di flusso hardware",
  "Automatically disable AP": "Disattiva AP automaticamente",
  "Enabled": "Abilitato",
  "Disabled": "Disabilitato",
  "Latest firmware installed": "Ultimo firmware installato",
  "Searching…": "Ricerca…",
  "Inputs": "Ingressi",
  "Outputs": "Uscite",
  "outputs": "uscite",
  "Routing": "Instradamento",
  "Link Setup": "Configurazione link",
  "Source Setup": "Configurazione sorgenti",
  "Sum Setup": "Configurazione somma",
  "Output Source": "Sorgente uscita",
  "Output Names": "Nomi uscite",
  "Output Config": "Configurazione uscite",
  "Mute Outs When Powered": "Muta uscite all'accensione",
  "Air Temperature": "Temperatura aria",
  "Channel Name": "Nome canale",
  "Gain": "Guadagno",
  "Apply Gain": "Applica guadagno",
  "Mute": "Muto",
  "Phase": "Fase",
  "Polarity": "Polarità",
  "Source": "Sorgente",
  "Delay": "Ritardo",
  "Delay Link": "Link ritardo",
  "Delay Units": "Unità ritardo",
  "Long Delay": "Ritardo lungo",
  "Long Delay Link": "Link ritardo lungo",
  "Short Delay": "Ritardo corto",
  "Is Delay On": "Ritardo attivo",
  "Is Delay Correction On": "Correzione ritardo attiva",
  "Crossover": "Crossover",
  "Crossover Link": "Link crossover",
  "Crossover Frequency Response": "Risposta in frequenza crossover",
  "Highpass Filter": "Filtro passa-alto",
  "Highpass Frequency": "Frequenza passa-alto",
  "Lowpass Filter": "Filtro passa-basso",
  "Lowpass Frequency": "Frequenza passa-basso",
  "Bandpass": "Passa-banda",
  "EQ Frequency": "Frequenza EQ",
  "EQ Gain": "Guadagno EQ",
  "EQ Index": "Indice EQ",
  "EQ Number": "Numero EQ",
  "EQ Q": "Fattore Q EQ",
  "EQ Shelving": "Shelving EQ",
  "EQ Type": "Tipo EQ",
  "Is EQ On": "EQ attivo",
  "EQ Frequency Response: All": "Risposta in frequenza EQ: Tutte",
  "Dynamic EQ": "EQ dinamico",
  "Dynamic EQ Attack": "Attacco EQ dinamico",
  "Dynamic EQ Frequency": "Frequenza EQ dinamico",
  "Dynamic EQ Gain": "Guadagno EQ dinamico",
  "Dynamic EQ Q": "Fattore Q EQ dinamico",
  "Dynamic EQ Ratio": "Rapporto EQ dinamico",
  "Dynamic EQ Release": "Rilascio EQ dinamico",
  "Dynamic EQ Shelving": "Shelving EQ dinamico",
  "Dynamic EQ Threshold": "Soglia EQ dinamico",
  "Dynamic EQ Type": "Tipo EQ dinamico",
  "Is Dynamic EQ On": "EQ dinamico attivo",
  "Limiter": "Limiter",
  "Limiter Release": "Rilascio limiter",
  "Limiter Threshold": "Soglia limiter",
  "Is Limiter On": "Limiter attivo",
  "Stereolink": "Link stereo",
  "Stereolink Mode": "Modalità link stereo",
  "Input A Sum Gain": "Guadagno somma ingresso A",
  "Input B Sum Gain": "Guadagno somma ingresso B",
  "Input C Sum Gain": "Guadagno somma ingresso C",
  "Input AB Source": "Sorgente ingressi AB",
  "Input C Gain": "Guadagno ingresso C",
  "Input Sum Type": "Tipo somma ingressi",
  "Confirm change": "Conferma modifica",
  "Check network connection.": "Controlla la connessione di rete.",
  "WiFi disconnected": "Wi-Fi disconnesso",
  "Fetching WiFi status failed.": "Impossibile leggere lo stato Wi-Fi.",
  "Fetching firmware version failed.": "Impossibile leggere la versione firmware.",
  "Fetching settings failed.": "Impossibile leggere le impostazioni.",
  "Failed set selected device.": "Impossibile selezionare il dispositivo.",
  "Failed to update settings": "Aggiornamento impostazioni fallito",
  "Failed to update settings.": "Aggiornamento impostazioni fallito.",
  "Settings saved. Device will reboot now.": "Impostazioni salvate. Il dispositivo si riavvierà ora.",
  "Max 32 chars": "Max 32 caratteri",
  "Min 1 and max 32 chars": "Min 1 e max 32 caratteri",
  "Min 8 and max 32 chars": "Min 8 e max 32 caratteri",
};

const UI_PREFIX_IT = [
  ["Current version: ", "Versione attuale: "],
  ["New release found: ", "Nuova versione disponibile: "],
  ["Could not connect to network ", "Impossibile connettersi alla rete "],
  ["Frequency Response: ", "Risposta in frequenza: "],
  ["Equalizer ", "Equalizzatore "],
  ["EQ bands: ", "Bande EQ: "],
  ["You are about to change ", "Stai per modificare "],
  ["This is ", "Questo è "],
];

const origTextNodes = new WeakMap();
const origAttrs = new WeakMap();
let translatingDom = false;

function translateStringToIt(value) {
  const match = value.match(/^(\s*)([\s\S]*?)(\s*)$/);
  if (!match) {
    return value;
  }
  const [, lead, core, trail] = match;
  if (!core) {
    return value;
  }
  if (Object.prototype.hasOwnProperty.call(UI_TEXT_IT, core)) {
    return lead + UI_TEXT_IT[core] + trail;
  }
  for (const [enPrefix, itPrefix] of UI_PREFIX_IT) {
    if (core.startsWith(enPrefix)) {
      return lead + itPrefix + core.slice(enPrefix.length) + trail;
    }
  }
  return value;
}

function translateNode(node) {
  if (node.nodeType === Node.TEXT_NODE) {
    if (!node.parentElement || node.parentElement.closest("#preset-dialog,#pd-confirm-dialog,#routing-view,.dcx-wifi-profiles,.dcx-lang-row,script,style,code")) {
      return;
    }
    if (!origTextNodes.has(node)) {
      origTextNodes.set(node, node.nodeValue);
    }
    const base = origTextNodes.get(node);
    const next = lang === "it" ? translateStringToIt(base) : base;
    if (node.nodeValue !== next) {
      node.nodeValue = next;
    }
    return;
  }
  if (node.nodeType !== Node.ELEMENT_NODE || node.id === "preset-dialog" || node.id === "pd-confirm-dialog" || node.id === "routing-view" ||
      node.closest("#preset-dialog,#pd-confirm-dialog,#routing-view,.dcx-wifi-profiles,.dcx-lang-row")) {
    return;
  }
  if (node.tagName === "SCRIPT" || node.tagName === "STYLE") {
    return;
  }
  for (const attr of ["placeholder", "title", "aria-label"]) {
    if (node.hasAttribute(attr)) {
      let map = origAttrs.get(node);
      if (!map) {
        map = {};
        origAttrs.set(node, map);
      }
      if (!(attr in map)) {
        map[attr] = node.getAttribute(attr);
      }
      const next = lang === "it" ? translateStringToIt(map[attr]) : map[attr];
      if (node.getAttribute(attr) !== next) {
        node.setAttribute(attr, next);
      }
    }
  }
  for (const child of node.childNodes) {
    translateNode(child);
  }
}

function mountSettingsLanguageIfOpen() {
  for (const modal of document.querySelectorAll(".modal-content")) {
    if (modal.id === "preset-dialog") {
      continue;
    }
    const header = modal.querySelector(".modal-title");
    const body = modal.querySelector(".modal-body");
    if (!header || !body) {
      continue;
    }
    const titleText = header.textContent.trim();
    if ((titleText === "Settings" || titleText === "Impostazioni") && !body.querySelector(".dcx-lang-row")) {
      const row = document.createElement("div");
      row.className = "dcx-lang-row form-group pt-3 mt-3 border-top d-flex align-items-center justify-content-between";
      const label = document.createElement("span");
      label.className = "font-weight-bold";
      label.dataset.lLabel = "1";
      label.textContent = lang === "it" ? "Lingua interfaccia" : "Interface language";
      const grp = document.createElement("div");
      grp.className = "btn-group btn-group-sm";
      for (const code of ["en", "it"]) {
        const b = document.createElement("button");
        b.type = "button";
        b.dataset.sLang = code;
        b.className = "btn " + (lang === code ? "btn-primary" : "btn-secondary");
        b.textContent = code.toUpperCase();
        b.addEventListener("click", () => setLanguage(code));
        grp.append(b);
      }
      row.append(label, grp);
      body.append(row);
    }
  }
}

function syncSettingsLanguageRow() {
  for (const row of document.querySelectorAll(".dcx-lang-row")) {
    const label = row.querySelector("[data-l-label]");
    if (label) {
      label.textContent = lang === "it" ? "Lingua interfaccia" : "Interface language";
    }
    for (const b of row.querySelectorAll("[data-s-lang]")) {
      const active = b.dataset.sLang === lang;
      b.classList.toggle("btn-primary", active);
      b.classList.toggle("btn-secondary", !active);
    }
  }
}

function translateApp() {
  if (translatingDom || !document.body) {
    return;
  }
  translatingDom = true;
  try {
    document.documentElement.lang = lang;
    translateNode(document.body);
    applyWifiBoxTranslations();
    mountWifiProfilesIfOpen();
    mountSettingsLanguageIfOpen();
    syncSettingsLanguageRow();
    syncRoutingView();
    enhanceOutputCardsAndChart();
  } finally {
    translatingDom = false;
  }
}

const domObserver = new MutationObserver(mutations => {
  if (translatingDom) {
    return;
  }
  translatingDom = true;
  try {
    if (lang === "it") {
      for (const m of mutations) {
        if (m.type === "characterData") {
          const target = m.target;
          if (target.parentElement && !target.parentElement.closest("#preset-dialog,.dcx-wifi-profiles,.dcx-lang-row,script,style,code")) {
            origTextNodes.set(target, target.nodeValue);
            const next = translateStringToIt(target.nodeValue);
            if (target.nodeValue !== next) {
              target.nodeValue = next;
            }
          }
        } else {
          for (const added of m.addedNodes) {
            translateNode(added);
          }
        }
      }
    }
    mountWifiProfilesIfOpen();
    mountSettingsLanguageIfOpen();
    syncRoutingView();
    enhanceOutputCardsAndChart();
  } finally {
    translatingDom = false;
  }
});

function setLanguage(next) {
  if (next !== "en" && next !== "it") {
    return;
  }
  lang = next;
  try {
    localStorage.setItem(LANG_KEY, lang);
  } catch {}
  applyTranslations();
  applyRoutingTranslations();
  translateApp();
  if (activePresetInfo) {
    showActive(activePresetInfo);
  }
  if (displayedPresets.length > 0) {
    renderPresetGrid();
    renderFreeSlots(lastLoadedBank);
  } else {
    countBadge.textContent = t("countMany", { n: 0, free: 60 });
    updateSelection();
  }
  setStatusMessage("");
  setWifiStatus("");
}

for (const btn of langButtons) {
  btn.addEventListener("click", () => setLanguage(btn.dataset.pdLang));
}

// --- Live Inline Routing View ---
let rdHost = null;
let rdPills = null;
let rdStatus = null;
let rdStage = null;
let rdLegend = null;

const RD_SOURCES = ["A", "B", "C", "Sum"];
const RD_CONFIGS = ["MONO", "LMH LMH", "LL MM HH", "LH LH LH"];
const RD_SUM_TYPES = ["Off", "A", "B", "C", "A+B", "A+C", "B+C"];
const RD_AB_SOURCES = ["Analog", "AES/EBU"];
const RD_NAMES = [
  "Full-range", "Subwoofer", "Low", "Low-mid", "Mid", "Hi-mid", "Hi",
  "Left Full-range", "Left Subwoofer", "Left Low", "Left Low-mid", "Left Mid", "Left Hi-mid", "Left Hi",
  "Right Full-range", "Right Subwoofer", "Right Low", "Right Low-mid", "Right Mid", "Right Hi-mid", "Right Hi",
  "Center Full-range", "Center Subwoofer", "Center Low", "Center Low-mid", "Center Mid", "Center Hi-mid", "Center Hi",
];
const RD_COLORS = { A: "#38bdf8", B: "#a78bfa", C: "#fbbf24", Sum: "#34d399" };

let lastRoutingState = null;
let lastRoutingLevels = null;
let routingTimer = null;
const routingClipHoldUntil = {};

function ensureRoutingMounted() {
  const view = document.getElementById("routing-view");
  if (!view) {
    return null;
  }
  if (!view.querySelector(".rd-card")) {
    view.innerHTML = `
      <div class="rd-card">
        <div class="rd-meta">
          <div class="rd-pills" id="rd-pills"></div>
          <span class="rd-live"><span class="rd-live-dot" aria-hidden="true"></span><span data-r-i18n="routingLive"></span></span>
        </div>
        <div class="rd-body">
          <p class="rd-status" id="rd-status" role="status"></p>
          <div id="rd-stage"></div>
          <div class="rd-legend" id="rd-legend"></div>
        </div>
      </div>
    `;
    rdHost = view;
    rdPills = view.querySelector("#rd-pills");
    rdStatus = view.querySelector("#rd-status");
    rdStage = view.querySelector("#rd-stage");
    rdLegend = view.querySelector("#rd-legend");
    applyRoutingTranslations();
  }
  return view;
}

function isRoutingVisible() {
  const view = document.getElementById("routing-view");
  return Boolean(view && view.style.display !== "none");
}

function applyRoutingTranslations() {
  if (!rdHost) {
    return;
  }
  rdHost.lang = lang;
  for (const el of rdHost.querySelectorAll("[data-r-i18n]")) {
    el.textContent = t(el.dataset.rI18n);
  }
  if (lastRoutingState) {
    renderRoutingMap(lastRoutingState, lastRoutingLevels);
  }
}

function parseRoutingState(buffer) {
  const bytes = new Uint8Array(buffer);
  if (bytes.length < 1 + 1015 + 911) {
    return null;
  }
  const p0 = bytes.subarray(1, 1 + 1015);
  const p1 = bytes.subarray(1 + 1015, 1 + 1015 + 911);
  const mutes = [p0[149], p0[290], p0[432], p0[574], p0[715], p0[885], p1[54], p1[223], p1[392], p1[561]];
  const eqs = [p0[155], p0[297], p0[439], p0[581], p0[722], p0[891], p1[61], p1[230], p1[399], p1[568]];
  const delays = [p0[151], p0[293], p0[434], p0[576], p0[718], p0[887], p1[56], p1[225], p1[394], p1[563]];
  const outSources = [p0[857], p1[26], p1[195], p1[365], p1[534], p1[703]];
  const outNames = [p0[855], p1[24], p1[193], p1[362], p1[531], p1[701]];
  const outHp = [p0[859], p1[29], p1[198], p1[367], p1[536], p1[705]];
  const outLp = [p0[864], p1[33], p1[202], p1[371], p1[541], p1[710]];
  const outLim = [p0[869], p1[38], p1[207], p1[376], p1[545], p1[714]];

  return {
    sumType: RD_SUM_TYPES[p0[117]] || "Off",
    abSource: RD_AB_SOURCES[p0[119]] || "Analog",
    outputConfig: RD_CONFIGS[p0[123]] || "MONO",
    inputs: ["A", "B", "C", "Sum"].map((id, i) => ({
      id,
      mute: Boolean(mutes[i]),
      eq: Boolean(eqs[i]),
      delay: Boolean(delays[i]),
    })),
    outputs: Array.from({ length: 6 }, (_, i) => ({
      index: i + 1,
      source: RD_SOURCES[outSources[i]] || "A",
      name: RD_NAMES[outNames[i]] || `Out ${i + 1}`,
      mute: Boolean(mutes[4 + i]),
      eq: Boolean(eqs[4 + i]),
      delay: Boolean(delays[4 + i]),
      hp: outHp[i] > 0,
      lp: outLp[i] > 0,
      limiter: Boolean(outLim[i]),
    })),
  };
}

function parseRoutingLevels(buffer) {
  const bytes = new Uint8Array(buffer);
  if (bytes.length < 17) {
    return null;
  }
  const decode = b => ({ level: b & 0x1F, clip: Boolean(b & 0x20) });
  return {
    A: decode(bytes[8]),
    B: decode(bytes[9]),
    C: decode(bytes[10]),
    outputs: Array.from({ length: 6 }, (_, i) => decode(bytes[11 + i])),
  };
}

function escSvg(text) {
  return String(text).replace(/[&<>"]/g, ch => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;" }[ch]));
}

function formatGainDb(value) {
  const n = Number(value);
  if (!Number.isFinite(n)) {
    return "";
  }
  const rounded = Math.round(n * 10) / 10;
  return `${rounded > 0 ? "+" : ""}${rounded.toFixed(1)} dB`;
}

function countActiveEqBands(ch) {
  if (!ch || !ch.isEQOn || !ch.eqs) {
    return 0;
  }
  let count = 0;
  for (const k of Object.keys(ch.eqs)) {
    if (ch.eqs[k]?.eQGain) {
      count++;
    }
  }
  return count;
}

function formatHzShort(hz) {
  const n = Number(hz);
  if (!Number.isFinite(n) || n <= 0) {
    return "";
  }
  return n >= 1000 ? `${(n / 1000).toFixed(n % 1000 === 0 ? 0 : 1)}k` : `${Math.round(n)}`;
}

function buildOutputSparkline(outIndex, color, muted) {
  const dev = window.__dcxDevice;
  const Filter = window.__dcxFilter;
  const ch = dev?.outputs?.[String(outIndex)];
  if (!ch || !Filter) {
    return { svg: "", range: "", eqCount: 0 };
  }
  const pts = Filter.generateFrequencyPoints(20, 20000, 44);
  const f = new Filter(pts);
  f.applyCrosover(ch.highpassFilter, ch.highpassFrequency, true);
  f.applyCrosover(ch.lowpassFilter, ch.lowpassFrequency, false);
  const xoverDb = f.getMagnitude();

  let eqCount = 0;
  if (ch.isEQOn && ch.eqs) {
    for (const k of Object.keys(ch.eqs)) {
      const band = ch.eqs[k];
      if (!band || !band.eQGain) {
        continue;
      }
      eqCount++;
      if (band.eQType === "Bandpass") {
        f.parametricEQ(band.eQFrequency, band.eQGain, band.eQQ);
      } else if (band.eQShelving === "6dB") {
        f.firstOrderShelving(band.eQFrequency, band.eQGain, band.eQType === "High Shelv");
      } else if (band.eQShelving === "12dB") {
        f.secondOrderShelving(band.eQFrequency, band.eQGain, band.eQType === "High Shelv");
      }
    }
  }
  const combinedDb = f.getMagnitude();

  const w = 96;
  const h = 34;
  const mapY = db => {
    const clamped = Math.max(-24, Math.min(15, db));
    // 0 dB sits at y=14, +15 dB at y=2, -24 dB at y=32
    return clamped >= 0 ? 14 - (clamped / 15) * 12 : 14 + (-clamped / 24) * 18;
  };
  const toPath = arr => arr.map((db, i) => {
    const x = (2 + (i / (arr.length - 1)) * (w - 4)).toFixed(1);
    const y = mapY(db).toFixed(1);
    return (i === 0 ? "M" : "L") + x + " " + y;
  }).join(" ");

  const xp = toPath(xoverDb);
  const cp = toPath(combinedDb);
  const stroke = muted ? "#94a3b8" : color;
  const fill = muted ? "rgba(148,163,184,.10)" : `${color}24`;

  const hasHp = ch.highpassFilter && ch.highpassFilter !== "off";
  const hasLp = ch.lowpassFilter && ch.lowpassFilter !== "off";
  const range = hasHp && hasLp
    ? `${formatHzShort(ch.highpassFrequency)}–${formatHzShort(ch.lowpassFrequency)} Hz`
    : hasHp ? `${formatHzShort(ch.highpassFrequency)} Hz+`
    : hasLp ? `≤${formatHzShort(ch.lowpassFrequency)} Hz`
    : t("routingFullRange");

  const svg =
    `<rect x="0" y="0" width="${w}" height="${h}" rx="5" fill="rgba(0,0,0,.32)" stroke="rgba(255,255,255,.10)"/>` +
    `<line x1="2" y1="14" x2="${w - 2}" y2="14" stroke="rgba(255,255,255,.16)" stroke-width="1" stroke-dasharray="2 2"/>` +
    `<path d="${cp} L${w - 2} ${h - 1} L2 ${h - 1} Z" fill="${fill}"/>` +
    (eqCount > 0 ? `<path d="${xp}" fill="none" stroke="#e2e8f0" opacity=".42" stroke-width="1.2" stroke-dasharray="3 3"/>` : "") +
    `<path d="${cp}" fill="none" stroke="${stroke}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`;

  return { svg, range, eqCount };
}

function renderRoutingMap(state, levels) {
  rdPills.innerHTML =
    `<span class="rd-pill">${escSvg(t("routingConfig"))}: ${escSvg(state.outputConfig)}</span>` +
    `<span class="rd-pill">${escSvg(t("routingInputAB"))}: ${escSvg(state.abSource)}</span>` +
    `<span class="rd-pill">${escSvg(t("routingSum"))}: ${escSvg(state.sumType)}</span>`;

  const sumFeeders = state.sumType === "Off" ? [] : state.sumType.split("+");
  const inPos = {
    A: { x: 20, y: 52, w: 168, h: 72 },
    B: { x: 20, y: 184, w: 168, h: 72 },
    C: { x: 20, y: 316, w: 168, h: 72 },
    Sum: { x: 244, y: 184, w: 146, h: 72 },
  };
  const outX = 508;
  const outW = 332;
  const outH = 62;
  const outGap = 11;
  const outTop = 30;
  const outPos = state.outputs.map((_, i) => ({ x: outX, y: outTop + i * (outH + outGap), w: outW, h: outH }));

  const inputById = Object.fromEntries(state.inputs.map(inp => [inp.id, inp]));
  const parts = [];
  parts.push(`<svg class="rd-canvas" viewBox="0 0 860 476" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${escSvg(t("routingTitle"))}">`);
  parts.push(`<defs><filter id="rd-glow" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="2.2" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>`);
  parts.push(`<text x="24" y="20" fill="#8b95a2" font-size="11" font-weight="700" letter-spacing="1.2">${escSvg(t("routingInputs"))}</text>`);
  parts.push(`<text x="${outX}" y="20" fill="#8b95a2" font-size="11" font-weight="700" letter-spacing="1.2">${escSvg(t("routingOutputs"))}</text>`);

  // Feeder curves: A/B/C -> Sum
  for (const id of sumFeeders) {
    const src = inPos[id];
    const dst = inPos.Sum;
    if (!src) {
      continue;
    }
    const muted = inputById[id]?.mute || inputById.Sum?.mute;
    const x1 = src.x + src.w;
    const y1 = src.y + src.h / 2;
    const x2 = dst.x;
    const y2 = dst.y + dst.h / 2;
    const cx = (x1 + x2) / 2;
    const color = muted ? "#6b7280" : RD_COLORS[id];
    parts.push(`<path d="M${x1} ${y1} C${cx} ${y1} ${cx} ${y2} ${x2} ${y2}" fill="none" stroke="${color}" stroke-width="${muted ? 1.5 : 2.2}" stroke-dasharray="${muted ? "4 4" : "none"}" opacity="${muted ? .45 : .85}"/>`);
  }

  // Signal curves: Source (A/B/C/Sum) -> Output 1..6
  state.outputs.forEach((out, idx) => {
    const src = inPos[out.source];
    const dst = outPos[idx];
    const srcMuted = inputById[out.source]?.mute || (out.source === "Sum" && state.sumType === "Off");
    const muted = out.mute || srcMuted;
    const x1 = src.x + src.w;
    const y1 = src.y + src.h / 2;
    const x2 = dst.x;
    const y2 = dst.y + dst.h / 2;
    const dx = Math.max(60, (x2 - x1) * 0.48);
    const color = muted ? "#6b7280" : RD_COLORS[out.source];
    parts.push(`<path d="M${x1} ${y1} C${x1 + dx} ${y1} ${x2 - dx} ${y2} ${x2} ${y2}" fill="none" stroke="${color}" stroke-width="${muted ? 1.5 : 2.8}" stroke-dasharray="${muted ? "5 5" : "none"}" opacity="${muted ? .35 : .92}" ${muted ? "" : 'filter="url(#rd-glow)"'}/>`);
    parts.push(`<circle cx="${x2}" cy="${y2}" r="${muted ? 3 : 4}" fill="${color}" opacity="${muted ? .45 : 1}"/>`);
  });

  // Helper to draw segmented LED VU meter + CLIP/LIM peak-hold indicator
  const nowMs = Date.now();
  const vuBar = (x, y, w, meter, key, isOutput) => {
    const segs = 6;
    const gap = 2.5;
    const badgeW = 30;
    const barW = w - badgeW - 6;
    const segW = (barW - gap * (segs - 1)) / segs;
    const level = meter ? meter.level : 0;
    const liveClip = Boolean(meter && meter.clip);
    if (liveClip) {
      routingClipHoldUntil[key] = nowMs + 1500;
    }
    const clipping = liveClip || (routingClipHoldUntil[key] || 0) > nowMs;
    const segColors = ["#22c55e", "#22c55e", "#22c55e", "#4ade80", "#f59e0b", "#ef4444"];
    let out = "";
    for (let i = 0; i < segs; i++) {
      const lit = level >= i + 1;
      const sx = (x + i * (segW + gap)).toFixed(1);
      out += `<rect x="${sx}" y="${y}" width="${segW.toFixed(1)}" height="6" rx="1.8" fill="${lit ? segColors[i] : "rgba(255,255,255,.10)"}"/>`;
    }
    const bx = (x + barW + 6).toFixed(1);
    const label = isOutput ? "LIM" : "CLIP";
    out += `<rect x="${bx}" y="${y - 2}" width="${badgeW}" height="10" rx="3" fill="${clipping ? "#ef4444" : "rgba(255,255,255,.07)"}"/>`;
    out += `<text x="${(Number(bx) + badgeW / 2).toFixed(1)}" y="${y + 5.6}" text-anchor="middle" fill="${clipping ? "#fff" : "#64748b"}" font-size="7.2" font-weight="700">${label}</text>`;
    return out;
  };

  // Input cards (A, B, C, Sum)
  const devInputs = window.__dcxDevice?.inputs;
  const devOutputs = window.__dcxDevice?.outputs;
  for (const inp of state.inputs) {
    const pos = inPos[inp.id];
    const isSumOff = inp.id === "Sum" && state.sumType === "Off";
    const dimmed = inp.mute || isSumOff;
    const accent = RD_COLORS[inp.id];
    const ch = devInputs?.[inp.id];
    const gainText = ch ? formatGainDb(ch.gain) : "";
    const eqCount = countActiveEqBands(ch);
    const sub = inp.id === "Sum" ? state.sumType : (inp.id === "C" ? "Line / Mic" : state.abSource);
    const flags = [];
    if (inp.mute) flags.push({ text: "MUTE", bg: "rgba(239,68,68,.26)", fg: "#fca5a5" });
    if (inp.eq) flags.push({ text: eqCount > 0 ? `EQ·${eqCount}` : "EQ", bg: "rgba(56,189,248,.18)", fg: "#7dd3fc" });
    if (ch?.isDynamicEQOn) flags.push({ text: "DYN", bg: "rgba(236,72,153,.20)", fg: "#f9a8d4" });
    if (inp.delay) flags.push({ text: "DLY", bg: "rgba(167,139,250,.18)", fg: "#c4b5fd" });

    parts.push(`<g opacity="${dimmed ? .55 : 1}">`);
    parts.push(`<rect x="${pos.x}" y="${pos.y}" width="${pos.w}" height="${pos.h}" rx="10" fill="#272c33" stroke="${dimmed ? "rgba(255,255,255,.12)" : accent}" stroke-width="${dimmed ? 1 : 1.5}"/>`);
    parts.push(`<rect x="${pos.x}" y="${pos.y}" width="5" height="${pos.h}" rx="2.5" fill="${dimmed ? "#6b7280" : accent}"/>`);
    parts.push(`<text x="${pos.x + 15}" y="${pos.y + 23}" fill="#fff" font-size="13.5" font-weight="700">${inp.id === "Sum" ? escSvg(t("routingSum").toUpperCase()) : `IN ${inp.id}`}</text>`);
    if (gainText) {
      parts.push(`<text x="${pos.x + pos.w - 10}" y="${pos.y + 22}" text-anchor="end" fill="#e2e8f0" font-size="10.5" font-weight="700" font-family="ui-monospace,Consolas,monospace">${escSvg(gainText)}</text>`);
    }
    parts.push(`<text x="${pos.x + 15}" y="${pos.y + 42}" fill="#9aa4b0" font-size="10.5">${escSvg(sub)}</text>`);
    let fx = pos.x + pos.w - 10;
    for (const f of flags.reverse()) {
      const fw = f.text.length * 5.8 + 8;
      if (fx - fw < pos.x + 62) {
        break;
      }
      fx -= fw;
      parts.push(`<rect x="${fx}" y="${pos.y + 30}" width="${fw}" height="15" rx="3.5" fill="${f.bg}"/>`);
      parts.push(`<text x="${fx + fw / 2}" y="${pos.y + 40.5}" text-anchor="middle" fill="${f.fg}" font-size="8.5" font-weight="700">${escSvg(f.text)}</text>`);
      fx -= 3;
    }
    if (inp.id !== "Sum") {
      parts.push(vuBar(pos.x + 15, pos.y + pos.h - 13, pos.w - 25, levels ? levels[inp.id] : null, `in_${inp.id}`, false));
    }
    parts.push(`</g>`);
  }

  // Output cards (1..6)
  state.outputs.forEach((out, idx) => {
    const pos = outPos[idx];
    const chColor = OUT_COLORS[idx];
    const ch = devOutputs?.[String(out.index)];
    const gainText = ch ? formatGainDb(ch.gain) : "";
    const spark = buildOutputSparkline(out.index, chColor, out.mute);
    const xover = out.hp && out.lp ? "HP+LP" : out.hp ? "HP" : out.lp ? "LP" : t("routingFullRange");
    const subText = spark.range || xover;
    const pills = [];
    if (out.mute) pills.push({ text: "MUTE", bg: "rgba(239,68,68,.26)", fg: "#fca5a5" });
    if (out.eq) pills.push({ text: spark.eqCount > 0 ? `EQ·${spark.eqCount}` : "EQ", bg: "rgba(56,189,248,.18)", fg: "#7dd3fc" });
    if (ch?.isDynamicEQOn) pills.push({ text: "DYN", bg: "rgba(236,72,153,.20)", fg: "#f9a8d4" });
    if (out.delay) pills.push({ text: "DLY", bg: "rgba(167,139,250,.18)", fg: "#c4b5fd" });
    if (out.limiter) pills.push({ text: "LIM", bg: "rgba(245,158,11,.20)", fg: "#fcd34d" });
    if (ch && (ch.polarity === "Inverted" || Number(ch.phase) > 0)) {
      pills.push({ text: "Ø", bg: "rgba(251,146,60,.22)", fg: "#fdba74" });
    }

    parts.push(`<g opacity="${out.mute ? .52 : 1}">`);
    parts.push(`<rect x="${pos.x}" y="${pos.y}" width="${pos.w}" height="${pos.h}" rx="9" fill="#272c33" stroke="${out.mute ? "rgba(255,255,255,.11)" : chColor}" stroke-width="${out.mute ? 1 : 1.4}"/>`);
    parts.push(`<rect x="${pos.x}" y="${pos.y}" width="5" height="${pos.h}" rx="2.5" fill="${out.mute ? "#6b7280" : chColor}"/>`);
    parts.push(`<rect x="${pos.x + 13}" y="${pos.y + 8}" width="22" height="18" rx="4.5" fill="${chColor}26" stroke="${chColor}"/>`);
    parts.push(`<text x="${pos.x + 24}" y="${pos.y + 21}" text-anchor="middle" fill="#fff" font-size="11" font-weight="700" font-family="ui-monospace,Consolas,monospace">${out.index}</text>`);
    parts.push(`<text x="${pos.x + 41}" y="${pos.y + 21}" fill="#fff" font-size="11.5" font-weight="600">${escSvg(out.name)}</text>`);
    if (gainText) {
      parts.push(`<text x="${pos.x + pos.w - 110}" y="${pos.y + 21}" text-anchor="end" fill="#e2e8f0" font-size="10.5" font-weight="700" font-family="ui-monospace,Consolas,monospace">${escSvg(gainText)}</text>`);
    }
    parts.push(`<text x="${pos.x + 13}" y="${pos.y + 42}" fill="#9aa4b0" font-size="10" font-family="ui-monospace,Consolas,monospace">${escSvg(subText)}</text>`);
    let px = pos.x + 13 + subText.length * 6.1 + 6;
    for (const p of pills) {
      const pw = p.text.length * 5.8 + 8;
      if (px + pw > pos.x + pos.w - 108) {
        break;
      }
      parts.push(`<rect x="${px}" y="${pos.y + 30}" width="${pw}" height="15" rx="3.5" fill="${p.bg}"/>`);
      parts.push(`<text x="${px + pw / 2}" y="${pos.y + 40.5}" text-anchor="middle" fill="${p.fg}" font-size="8.5" font-weight="700">${escSvg(p.text)}</text>`);
      px += pw + 3;
    }
    if (spark.svg) {
      parts.push(`<g transform="translate(${pos.x + pos.w - 104}, ${pos.y + 9})">${spark.svg}</g>`);
    }
    parts.push(vuBar(pos.x + 13, pos.y + pos.h - 11, pos.w - 23, levels ? levels.outputs[idx] : null, `out_${out.index}`, true));
    parts.push(`</g>`);
  });

  parts.push(`</svg>`);
  rdStage.innerHTML = parts.join("");
  rdLegend.innerHTML =
    `<span class="rd-legend-item"><span class="rd-swatch" style="background:#38bdf8"></span>IN A</span>` +
    `<span class="rd-legend-item"><span class="rd-swatch" style="background:#a78bfa"></span>IN B</span>` +
    `<span class="rd-legend-item"><span class="rd-swatch" style="background:#fbbf24"></span>IN C</span>` +
    `<span class="rd-legend-item"><span class="rd-swatch" style="background:#34d399"></span>${escSvg(t("routingSum").toUpperCase())}</span>` +
    `<span class="rd-legend-item"><span class="rd-swatch" style="background:#6b7280;opacity:.6"></span>${escSvg(t("routingMuted"))}</span>` +
    `<span class="rd-legend-item"><span class="rd-swatch" style="background:transparent;border-top:2px dashed rgba(226,232,240,.55);height:0"></span>Crossover</span>` +
    `<span class="rd-legend-item"><span class="rd-swatch" style="background:#e2e8f0"></span>Crossover + EQ</span>` +
    `<span class="rd-legend-item" style="color:#f9a8d4;font-weight:700">DYN</span>` +
    `<span class="rd-legend-item" style="color:#c4b5fd;font-weight:700">DLY</span>` +
    `<span class="rd-legend-item" style="color:#fcd34d;font-weight:700">LIM</span>` +
    `<span class="rd-legend-item" style="color:#fdba74;font-weight:700">Ø</span>`;
}

async function pollRouting(includeState) {
  if (!isRoutingVisible() || !ensureRoutingMounted()) {
    return;
  }
  try {
    if (includeState || !lastRoutingState) {
      const res = await fetch("/api/state", { cache: "no-store" });
      if (!res.ok) {
        throw new Error(t("routingErr", { status: res.status }));
      }
      const parsed = parseRoutingState(await res.arrayBuffer());
      if (parsed) {
        lastRoutingState = parsed;
      }
    }
    try {
      const st = await fetch("/api/status", { cache: "no-store" });
      if (st.ok) {
        lastRoutingLevels = parseRoutingLevels(await st.arrayBuffer());
      }
    } catch {}
    if (lastRoutingState) {
      rdStatus.textContent = "";
      delete rdStatus.dataset.tone;
      renderRoutingMap(lastRoutingState, lastRoutingLevels);
    } else {
      rdStatus.textContent = t("routingNoData");
    }
  } catch (error) {
    if (rdStatus) {
      rdStatus.textContent = error.message;
      rdStatus.dataset.tone = "error";
    }
  }
}

function stopRoutingPoll() {
  if (routingTimer) {
    clearInterval(routingTimer);
    routingTimer = null;
  }
}

function syncRoutingView() {
  const view = ensureRoutingMounted();
  if (view && view.style.display !== "none") {
    if (!routingTimer) {
      if (!lastRoutingState && rdStatus) {
        rdStatus.textContent = t("routingLoading");
        delete rdStatus.dataset.tone;
      }
      pollRouting(true);
      let tick = 0;
      routingTimer = setInterval(() => {
        if (!isRoutingVisible()) {
          stopRoutingPoll();
          return;
        }
        tick++;
        pollRouting(tick % 6 === 0);
      }, 350);
    }
  } else {
    stopRoutingPoll();
  }
}

const OUT_COLORS = ["#38bdf8", "#f472b6", "#fbbf24", "#a78bfa", "#34d399", "#fb923c"];
const chartHiddenChannels = {};

function enhanceOutputCardsAndChart() {
  for (const header of document.querySelectorAll(".card > .card-header")) {
    if (header.closest("#preset-dialog,#routing-view")) {
      continue;
    }
    const text = header.textContent.trim();
    const match = text.match(/^([1-6])\s*\.\s*(.+)$/);
    if (match) {
      const idx = Number(match[1]) - 1;
      const color = OUT_COLORS[idx];
      let dot = header.querySelector(".dcx-ch-dot");
      if (!dot) {
        dot = document.createElement("span");
        dot.className = "dcx-ch-dot";
        dot.setAttribute("aria-hidden", "true");
        header.prepend(dot);
      }
      dot.style.background = color;
      dot.style.boxShadow = `0 0 0 3px ${color}33`;
      const card = header.parentElement;
      if (card) {
        card.style.borderLeft = `3px solid ${color}`;
      }
      continue;
    }

    if (text.startsWith("Crossover Frequency Response") || text.startsWith("Risposta in frequenza crossover") ||
        text.startsWith("EQ Frequency Response: All") || text.startsWith("Risposta in frequenza EQ: Tutte")) {
      const card = header.parentElement;
      const body = card?.querySelector(".card-body");
      const container = card?.parentElement;
      if (!body || !container) {
        continue;
      }
      const isInputsEq = /\bInputs\b|\bIngressi\b/i.test(text);
      if (isInputsEq) {
        continue;
      }
      const labels = [];
      const seen = new Set();
      const collect = root => {
        for (const el of root.querySelectorAll(".card-header, .nav-link, button")) {
          if (el === header || el.closest("#preset-dialog,#routing-view")) {
            continue;
          }
          const m = el.textContent.trim().match(/^([1-6])\s*\.\s*(.+)$/);
          if (m && !seen.has(Number(m[1]))) {
            seen.add(Number(m[1]));
            labels.push({ num: Number(m[1]), name: m[2].replace(/\s*Equalizer\s*$/i, "").trim() });
          }
        }
      };
      collect(container);
      if (labels.length === 0) {
        collect(document);
      }
      if (labels.length === 0) {
        continue;
      }
      labels.sort((a, b) => a.num - b.num);
      const isEqChart = text.startsWith("EQ Frequency Response: All") || text.startsWith("Risposta in frequenza EQ: Tutte");
      const seriesSelector = isEqChart ? ".recharts-line" : ".recharts-area";
      const hiddenKey = isEqChart ? "eq" : "xover";
      if (!chartHiddenChannels[hiddenKey]) {
        chartHiddenChannels[hiddenKey] = new Set();
      }
      const hiddenSet = chartHiddenChannels[hiddenKey];
      const applyChartVisibility = () => {
        const series = body.querySelectorAll(seriesSelector);
        series.forEach((node, idx) => {
          node.style.display = hiddenSet.has(idx + 1) ? "none" : "";
        });
      };
      const sig = labels.map(l => `${l.num}:${l.name}`).join("|") + ":" + lang;
      let legend = body.querySelector(".dcx-xover-legend");
      if (!legend || legend.dataset.sig !== sig) {
        if (!legend) {
          legend = document.createElement("div");
          legend.className = "dcx-xover-legend";
          body.append(legend);
        }
        legend.dataset.sig = sig;
        legend.replaceChildren(...labels.map(({ num, name }) => {
          const color = OUT_COLORS[num - 1];
          const item = document.createElement("button");
          item.type = "button";
          item.className = "dcx-xover-item";
          item.title = t("legendToggleHint");
          item.setAttribute("aria-pressed", String(!hiddenSet.has(num)));
          const sw = document.createElement("span");
          sw.className = "dcx-xover-swatch";
          sw.style.background = color;
          sw.style.boxShadow = `0 0 0 2px ${color}33`;
          item.append(sw, `${num}. ${name}`);
          item.addEventListener("click", () => {
            if (hiddenSet.has(num)) {
              hiddenSet.delete(num);
            } else {
              hiddenSet.add(num);
            }
            item.setAttribute("aria-pressed", String(!hiddenSet.has(num)));
            applyChartVisibility();
          });
          return item;
        }));
      }
      applyChartVisibility();
    }
  }
  enhanceFilterCurveHints();
}

function buildCurveHintSvg(kind, value) {
  const v = String(value || "").trim();
  const base = `<line x1="2" y1="12" x2="46" y2="12" stroke="rgba(255,255,255,.18)" stroke-width="1" stroke-dasharray="2 2"/>`;
  let path = "M2 12 L46 12";
  let color = "#94a3b8";
  let caption = v;

  if (kind === "eq") {
    color = "#38bdf8";
    if (v === "Bandpass") {
      path = "M2 14 C12 14 16 14 19 8 C22 3 26 3 29 8 C32 14 36 14 46 14";
      caption = lang === "it" ? "Campana (Bell)" : "Bell (Parametric)";
    } else if (v === "Low Shelv") {
      path = "M2 6 L16 6 C22 6 24 14 30 14 L46 14";
      caption = lang === "it" ? "Ripiano bassi" : "Low shelf";
    } else if (v === "High Shelv") {
      path = "M2 14 L18 14 C24 14 26 6 32 6 L46 6";
      caption = lang === "it" ? "Ripiano alti" : "High shelf";
    }
  } else {
    const slope = parseInt(v.replace(/\D+/g, ""), 10) || 0;
    const isHp = kind === "hp";
    if (v === "off" || !slope) {
      path = "M2 12 L46 12";
      color = "#94a3b8";
      caption = "Bypass";
    } else {
      color = isHp ? "#38bdf8" : "#f472b6";
      const steep = { 6: 20, 12: 14, 18: 10, 24: 7, 48: 3 }[slope] || 10;
      const family = v.startsWith("lr") ? "LR" : v.startsWith("bes") ? "Bessel" : "Butterworth";
      caption = `${family} ${slope} dB/oct`;
      if (isHp) {
        const knee = 24;
        const startX = Math.max(2, knee - steep);
        path = `M${startX} 21 Q${knee - steep * 0.25} 7 ${knee + 4} 6 L46 6`;
      } else {
        const knee = 24;
        const endX = Math.min(46, knee + steep);
        path = `M2 6 L${knee - 4} 6 Q${knee + steep * 0.25} 7 ${endX} 21`;
      }
    }
  }

  return {
    svg: `<svg width="48" height="24" viewBox="0 0 48 24" aria-hidden="true">${base}<path d="${path}" fill="none" stroke="${color}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    caption,
  };
}

function detectSelectCurveKind(select) {
  const opts = [...select.options].map(o => o.value);
  if (opts.includes("Bandpass") && opts.includes("Low Shelv")) {
    return "eq";
  }
  if (opts.includes("but6") && opts.includes("lr24")) {
    const row = select.closest(".row");
    let prev = row?.previousElementSibling;
    while (prev) {
      const txt = prev.textContent.trim();
      if (/Lowpass|passa-basso/i.test(txt)) return "lp";
      if (/Highpass|passa-alto/i.test(txt)) return "hp";
      prev = prev.previousElementSibling;
    }
    return "hp";
  }
  return null;
}

function updateCurveHint(select, kind) {
  const parent = select.parentElement;
  if (!parent) {
    return;
  }
  let hint = parent.querySelector(".dcx-curve-hint");
  const key = `${kind}:${select.value}:${lang}`;
  if (hint && hint.dataset.key === key) {
    return;
  }
  if (!hint) {
    hint = document.createElement("div");
    hint.className = "dcx-curve-hint";
    select.after(hint);
  }
  const { svg, caption } = buildCurveHintSvg(kind, select.value);
  hint.dataset.key = key;
  hint.innerHTML = svg + `<span>${escSvg(caption)}</span>`;
}

function enhanceFilterCurveHints() {
  for (const select of document.querySelectorAll("select")) {
    if (select.closest("#preset-dialog,#routing-view,.dcx-wifi-profiles")) {
      continue;
    }
    const kind = detectSelectCurveKind(select);
    if (!kind) {
      continue;
    }
    if (!select.dataset.curveBound) {
      select.dataset.curveBound = "1";
      select.addEventListener("change", () => updateCurveHint(select, kind));
    }
    updateCurveHint(select, kind);
  }
}

syncRoutingView();
translateApp();
domObserver.observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ["style"] });
