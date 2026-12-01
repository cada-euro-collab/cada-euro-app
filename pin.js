(() => {
  const KEY = 'cada-euro-pin-v1';
  const root = document.documentElement;
  let record = JSON.parse(localStorage.getItem(KEY) || 'null');
  let locked = false;
  let revision = 0;

  const texts = {
    es: ['Seguridad', 'Activar PIN', 'Cambiar PIN', 'Desactivar PIN', 'Introduce tu PIN', 'PIN actual', 'Nuevo PIN', 'Repetir PIN', 'Confirmar', 'Cancelar', 'PIN incorrecto', 'Introduce seis cifras iguales', 'Protección opcional de acceso. Guarda bien tu PIN.', 'Espera 30 segundos', 'No se pudo completar la operación'],
    en: ['Security', 'Enable PIN', 'Change PIN', 'Disable PIN', 'Enter your PIN', 'Current PIN', 'New PIN', 'Repeat PIN', 'Confirm', 'Cancel', 'Incorrect PIN', 'Enter matching six-digit PINs', 'Optional access protection. Remember your PIN.', 'Wait 30 seconds', 'Operation failed'],
    sq: ['Siguria', 'Aktivizo PIN-in', 'Ndrysho PIN-in', 'Çaktivizo PIN-in', 'Vendos PIN-in', 'PIN aktual', 'PIN i ri', 'Përsërit PIN-in', 'Konfirmo', 'Anulo', 'PIN i gabuar', 'Vendos gjashtë shifra të njëjta', 'Mbrojtje opsionale. Mos e harro PIN-in.', 'Prit 30 sekonda', 'Veprimi dështoi'],
    fr: ['Sécurité', 'Activer le PIN', 'Modifier le PIN', 'Désactiver le PIN', 'Saisissez votre PIN', 'PIN actuel', 'Nouveau PIN', 'Répéter le PIN', 'Confirmer', 'Annuler', 'PIN incorrect', 'Saisissez deux PIN identiques à six chiffres', 'Protection facultative. Retenez votre PIN.', 'Attendez 30 secondes', 'Échec de l’opération'],
    it: ['Sicurezza', 'Attiva PIN', 'Cambia PIN', 'Disattiva PIN', 'Inserisci il PIN', 'PIN attuale', 'Nuovo PIN', 'Ripeti PIN', 'Conferma', 'Annulla', 'PIN errato', 'Inserisci due PIN identici di sei cifre', 'Protezione facoltativa. Ricorda il PIN.', 'Attendi 30 secondi', 'Operazione non riuscita'],
    de: ['Sicherheit', 'PIN aktivieren', 'PIN ändern', 'PIN deaktivieren', 'PIN eingeben', 'Aktuelle PIN', 'Neue PIN', 'PIN wiederholen', 'Bestätigen', 'Abbrechen', 'Falsche PIN', 'Zwei gleiche sechsstellige PINs eingeben', 'Optionaler Schutz. Merke dir deine PIN.', '30 Sekunden warten', 'Vorgang fehlgeschlagen']
  };

  const T = () => texts[root.lang] || texts.es;

  const style = document.createElement('style');

  style.textContent = `
    #ce-pin-panel {
      position:fixed;
      inset:0;
      z-index:99999;
      background:var(--bg);
      display:grid;
      place-items:center;
      padding:20px;
      overflow:auto;
    }

    #ce-pin-panel[hidden] {
      display:none;
    }

    #ce-pin-panel .card {
      width:100%;
      max-width:360px;
      margin:0;
      padding:24px;
      text-align:center;
    }

    #ce-pin-panel input {
      text-align:center;
      font-size:23px;
      letter-spacing:6px;
    }

    #ce-pin-panel .btn,
    #ce-pin-panel .ghost {
      width:100%;
      margin-top:10px;
    }

    html.ce-pin-locked #app,
    html.ce-pin-locked #overlay,
    html.ce-pin-locked #toast {
      visibility:hidden !important;
    }
  `;

  document.head.appendChild(style);

  const panel = document.createElement('section');

  panel.id = 'ce-pin-panel';
  panel.hidden = true;
  panel.setAttribute('role','dialog');
  panel.setAttribute('aria-modal','true');

  document.body.appendChild(panel);

  async function hashPin(pin, salt) {
    const enc = new TextEncoder();

    const key = await crypto.subtle.importKey(
      'raw', enc.encode(pin), 'PBKDF2',
      false, ['deriveBits']
    );

    const bits = await crypto.subtle.deriveBits({
      name:'PBKDF2',
      salt:enc.encode(salt),
      iterations:200000,
      hash:'SHA-256'
    }, key, 256);

    return Array.from(new Uint8Array(bits))
      .map(x => x.toString(16).padStart(2,'0'))
      .join('');
  }

  async function savePin(pin) {
    const salt = Array.from(
      crypto.getRandomValues(new Uint8Array(16))
    ).map(x => x.toString(16).padStart(2,'0')).join('');

    const next = {
      salt,
      hash:await hashPin(pin,salt),
      tries:0,
      until:0
    };

    localStorage.setItem(KEY,JSON.stringify(next));
    record = next;
  }

  async function verify(pin) {
    if (!record) return false;

    if ((record.until || 0) > Date.now()) {
      throw new Error('wait');
    }

    const valid =
      await hashPin(pin,record.salt) === record.hash;

    record.tries = valid ? 0 : (record.tries || 0) + 1;
    record.until = 0;

    if (record.tries >= 5) {
      record.tries = 0;
      record.until = Date.now() + 30000;
    }

    localStorage.setItem(KEY,JSON.stringify(record));

    return valid;
  }

  function closePanel() {
    revision++;
    locked = false;
    panel.hidden = true;
    panel.innerHTML = '';
    root.classList.remove('ce-pin-locked');

    document.getElementById('app').inert = false;
  }

  function field(name,label) {
    return `
      <div class="field">
        <label for="ce-pin-${name}">${label}</label>
        <input id="ce-pin-${name}"
          name="${name}"
          type="password"
          inputmode="numeric"
          maxlength="6"
          pattern="[0-9]{6}"
          autocomplete="off"
          required>
      </div>
    `;
  }

  function showPanel(mode) {
    const currentRevision = ++revision;
    const t = T();

    locked = mode === 'unlock';

    if (locked) {
      root.classList.add('ce-pin-locked');
    }

    document.getElementById('app').inert = true;

    const heading =
      mode === 'unlock' ? t[4] :
      mode === 'enable' ? t[1] :
      mode === 'change' ? t[2] : t[3];

    panel.innerHTML = `
      <div class="card">
        <div style="font-size:40px">🔒</div>
        <h2>Cada Euro</h2>
        <p>${heading}</p>

        <form>
          ${mode !== 'enable' ?
            field('old',t[5]) : ''}

          ${mode === 'enable' || mode === 'change' ?
            field('next',t[6]) +
            field('repeat',t[7]) : ''}

          <p class="bad" id="ce-pin-error"
            role="alert"></p>

          <button type="submit"
            class="btn">${t[8]}</button>

          ${locked ? '' :
            `<button type="button" class="ghost"
              id="ce-pin-cancel">${t[9]}</button>`}
        </form>
      </div>
    `;

    panel.hidden = false;

    panel.querySelector('#ce-pin-cancel')
      ?.addEventListener('click',closePanel);

    const form = panel.querySelector('form');

    form.addEventListener('submit',async e => {
      e.preventDefault();

      const error = panel.querySelector('#ce-pin-error');
      const button = form.querySelector('[type=submit]');
      const values = new FormData(form);

      const old = values.get('old') || '';
      const next = values.get('next') || '';
      const repeat = values.get('repeat') || '';

      error.textContent = '';
      button.disabled = true;

      try {
        if (mode !== 'enable') {
          if (!await verify(old)) {
            error.textContent = t[10];
            return;
          }
        }

        if (currentRevision !== revision) return;

        if (mode === 'enable' || mode === 'change') {
          if (!/^[0-9]{6}$/.test(next) ||
              next !== repeat) {
            error.textContent = t[11];
            return;
          }

          await savePin(next);
        }

        if (mode === 'disable') {
          localStorage.removeItem(KEY);
          record = null;
        }

        if (currentRevision !== revision) return;

        if (record && document.hidden) {
          showPanel('unlock');
          return;
        }

        closePanel();
        render();

      } catch (err) {
        error.textContent =
          err.message === 'wait' ? t[13] : t[14];

      } finally {
        button.disabled = false;
      }
    });
  }

  function lockApp() {
    if (record) showPanel('unlock');
  }

  function renderSecurity() {
    if (tab !== 'ajustes') return;

    document.getElementById('ce-security-card')?.remove();

    const t = T();
    const card = document.createElement('div');

    card.className = 'card';
    card.id = 'ce-security-card';

    card.innerHTML = `
      <strong>🔒 ${t[0]}</strong>
      <p class="note">${t[12]}</p>
      <div class="actions">
        <button class="ghost" id="ce-pin-main">
          ${record ? t[2] : t[1]}
        </button>
        ${record ?
          `<button class="ghost danger"
            id="ce-pin-disable">${t[3]}</button>` : ''}
      </div>
    `;

    card.querySelector('#ce-pin-main')
      .addEventListener('click',() =>
        showPanel(record ? 'change' : 'enable')
      );

    card.querySelector('#ce-pin-disable')
      ?.addEventListener('click',() =>
        showPanel('disable')
      );

    const premium =
      document.getElementById('premium-card');

    if (premium) {
      premium.before(card);
    } else {
      document.getElementById('content').prepend(card);
    }
  }

  const previousRender = render;

  render = function() {
    previousRender();
    renderSecurity();
  };

  document.addEventListener('visibilitychange',() => {
    if (document.hidden && record) lockApp();
  });

  window.addEventListener('pagehide',lockApp);

  window.addEventListener('pageshow',e => {
    if (e.persisted && record) lockApp();
  });

  if (record) {
    lockApp();
  } else {
    root.classList.remove('ce-pin-locked');
  }

  render();
})();
