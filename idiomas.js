(() => {
  const key = 'cada-euro-idioma';
  const languages = {
    es: 'Español',
    en: 'English',
    sq: 'Shqip',
    fr: 'Français',
    it: 'Italiano',
    de: 'Deutsch'
  };

  let lang = 'es';

  try {
    const saved = localStorage.getItem(key);
    const device = navigator.language.split('-')[0];
    lang = languages[saved] ? saved :
      languages[device] ? device : 'es';
  } catch (e) {}

  const rows = [
    ['Idioma','Language','Gjuha','Langue','Lingua','Sprache'],
    ['Inicio','Home','Kryefaqja','Accueil','Home','Start'],
    ['Movimientos','Transactions','Transaksionet','Transactions','Movimenti','Buchungen'],
    ['Fijos','Bills','Pagesat fikse','Charges','Spese fisse','Fixkosten'],
    ['Presupuestos','Budgets','Buxhetet','Budgets','Budget','Budgets'],
    ['Ajustes','Settings','Cilësimet','Paramètres','Impostazioni','Einstellungen'],
    ['Ingresos','Income','Të ardhurat','Revenus','Entrate','Einnahmen'],
    ['Gastos','Expenses','Shpenzimet','Dépenses','Spese','Ausgaben'],
    ['Ingreso','Income','E ardhur','Revenu','Entrata','Einnahme'],
    ['Gasto','Expense','Shpenzim','Dépense','Spesa','Ausgabe'],
    ['+ Ingreso','+ Income','+ E ardhur','+ Revenu','+ Entrata','+ Einnahme'],
    ['− Gasto','− Expense','− Shpenzim','− Dépense','− Spesa','− Ausgabe'],
    ['Editar','Edit','Ndrysho','Modifier','Modifica','Bearbeiten'],
    ['Eliminar','Delete','Fshi','Supprimer','Elimina','Löschen'],
    ['Guardar','Save','Ruaj','Enregistrer','Salva','Speichern'],
    ['Confirmar','Confirm','Konfirmo','Confirmer','Conferma','Bestätigen'],
    ['Todos','All','Të gjitha','Tous','Tutti','Alle'],
    ['Ver todos','View all','Shiko të gjitha','Tout voir','Vedi tutti','Alle anzeigen'],
    ['Fecha','Date','Data','Date','Data','Datum'],
    ['Concepto','Description','Përshkrimi','Description','Descrizione','Beschreibung'],
    ['Categoría','Category','Kategoria','Catégorie','Categoria','Kategorie'],
    ['Importe (€)','Amount (€)','Shuma (€)','Montant (€)','Importo (€)','Betrag (€)'],
    ['Guardar cambios','Save changes','Ruaj ndryshimet','Enregistrer les modifications','Salva modifiche','Änderungen speichern'],
    ['Guardar movimiento','Save transaction','Ruaj transaksionin','Enregistrer','Salva movimento','Buchung speichern'],
    ['Pagado','Paid','Paguar','Payé','Pagato','Bezahlt'],
    ['Pendiente','Pending','Në pritje','En attente','In sospeso','Ausstehend'],
    ['Estadísticas','Statistics','Statistikat','Statistiques','Statistiche','Statistiken'],
    ['Objetivos','Goals','Objektivat','Objectifs','Obiettivi','Ziele'],
    ['Objetivos de ahorro','Savings goals','Objektivat e kursimit','Objectifs d’épargne','Obiettivi di risparmio','Sparziele'],
    ['Ajustes y seguridad','Settings and security','Cilësimet dhe siguria','Paramètres et sécurité','Impostazioni e sicurezza','Einstellungen und Sicherheit'],
    ['Dinero libre acumulado tras pagos previstos','Available balance after planned payments','Gjendja e disponueshme pas pagesave të planifikuara','Solde disponible après paiements prévus','Saldo disponibile dopo i pagamenti previsti','Verfügbares Guthaben nach geplanten Zahlungen'],
    ['Saldo acumulado sin pendientes:','Accumulated balance before pending payments:','Gjendja e akumuluar pa pagesat në pritje:','Solde cumulé hors paiements en attente :','Saldo accumulato senza pagamenti in sospeso:','Kumuliertes Guthaben ohne offene Zahlungen:'],
    ['↓ Ingresos del mes','↓ Monthly income','↓ Të ardhurat mujore','↓ Revenus du mois','↓ Entrate mensili','↓ Monatseinnahmen'],
    ['↑ Gastos realizados','↑ Expenses paid','↑ Shpenzimet e paguara','↑ Dépenses payées','↑ Spese pagate','↑ Bezahlte Ausgaben'],
    ['✓ Fijos pagados','✓ Bills paid','✓ Pagesat fikse të paguara','✓ Charges payées','✓ Spese fisse pagate','✓ Bezahlte Fixkosten'],
    ['◷ Fijos pendientes','◷ Pending bills','◷ Pagesat në pritje','◷ Charges en attente','◷ Spese in sospeso','◷ Offene Fixkosten'],
    ['Próximos pagos fijos','Upcoming bills','Pagesat e ardhshme','Prochaines charges','Prossimi pagamenti','Anstehende Zahlungen'],
    ['Últimos movimientos','Recent transactions','Transaksionet e fundit','Dernières transactions','Ultimi movimenti','Letzte Buchungen'],
    ['Ver mis estadísticas','View my statistics','Shiko statistikat','Voir mes statistiques','Vedi le statistiche','Meine Statistiken'],
    ['Mis objetivos de ahorro','My savings goals','Objektivat e mia të kursimit','Mes objectifs d’épargne','I miei obiettivi di risparmio','Meine Sparziele'],
    ['Ver movimientos ›','View transactions ›','Shiko transaksionet ›','Voir les transactions ›','Vedi movimenti ›','Buchungen anzeigen ›'],
    ['Ver pagos fijos ›','View bills ›','Shiko pagesat fikse ›','Voir les charges ›','Vedi spese fisse ›','Fixkosten anzeigen ›'],
    ['Pagos automáticos','Recurring payments','Pagesat periodike','Paiements récurrents','Pagamenti ricorrenti','Wiederkehrende Zahlungen'],
    ['Alimentación','Food','Ushqime','Alimentation','Alimentazione','Lebensmittel'],
    ['Supermercado','Groceries','Supermarket','Supermarché','Supermercato','Supermarkt'],
    ['Restaurantes y pedidos','Restaurants and takeaway','Restorante dhe porosi','Restaurants et livraisons','Ristoranti e ordini','Restaurants und Bestellungen'],
    ['Cafés y tabaco','Coffee and tobacco','Kafe dhe duhan','Cafés et tabac','Caffè e tabacco','Kaffee und Tabak'],
    ['Compras por internet','Online shopping','Blerje online','Achats en ligne','Acquisti online','Online-Einkäufe'],
    ['Alquiler e hipoteca','Rent and mortgage','Qira dhe kredi banese','Loyer et prêt immobilier','Affitto e mutuo','Miete und Hypothek'],
    ['Préstamos','Loans','Kredi','Prêts','Prestiti','Kredite'],
    ['Luz y agua','Electricity and water','Energji dhe ujë','Électricité et eau','Luce e acqua','Strom und Wasser'],
    ['Internet y teléfono','Internet and phone','Internet dhe telefon','Internet et téléphone','Internet e telefono','Internet und Telefon'],
    ['Suscripciones','Subscriptions','Abonime','Abonnements','Abbonamenti','Abonnements'],
    ['Gimnasio','Gym','Palestër','Salle de sport','Palestra','Fitnessstudio'],
    ['Coche y gasolina','Car and fuel','Makinë dhe karburant','Voiture et carburant','Auto e carburante','Auto und Kraftstoff'],
    ['Salud y farmacia','Health and pharmacy','Shëndet dhe farmaci','Santé et pharmacie','Salute e farmacia','Gesundheit und Apotheke'],
    ['Familia y colegio','Family and school','Familje dhe shkollë','Famille et école','Famiglia e scuola','Familie und Schule'],
    ['Ropa','Clothing','Veshje','Vêtements','Abbigliamento','Kleidung'],
    ['Ocio','Entertainment','Argëtim','Loisirs','Tempo libero','Freizeit'],
    ['Seguros','Insurance','Sigurime','Assurances','Assicurazioni','Versicherungen'],
    ['Mascotas','Pets','Kafshë shtëpiake','Animaux','Animali domestici','Haustiere'],
    ['Otros','Other','Të tjera','Autres','Altro','Sonstiges'],
    ['Copias de seguridad','Backups','Kopje rezervë','Sauvegardes','Backup','Sicherungen'],
    ['Privacidad','Privacy','Privatësia','Confidentialité','Privacy','Datenschutz'],
    ['Perfil opcional','Optional profile','Profil opsional','Profil facultatif','Profilo facoltativo','Optionales Profil'],
    ['Mis categorías','My categories','Kategoritë e mia','Mes catégories','Le mie categorie','Meine Kategorien'],
    ['Añadir ingreso o gasto','Add income or expense','Shto të ardhur ose shpenzim','Ajouter un revenu ou une dépense','Aggiungi entrata o spesa','Einnahme oder Ausgabe hinzufügen'],
    ['Editar movimiento','Edit transaction','Ndrysho transaksionin','Modifier la transaction','Modifica movimento','Buchung bearbeiten'],
    ['Nuevo gasto fijo','New recurring expense','Shpenzim i ri fiks','Nouvelle charge','Nuova spesa fissa','Neue Fixkosten'],
    ['Que no se te escape ni uno.','Make every euro count.','Mos të të shpëtojë asnjë euro.','Chaque euro compte.','Ogni euro conta.','Jeder Euro zählt.']
  ];

  const codes = Object.keys(languages);
  const dictionary = new Map(rows.map(r => [r[0], r]));

  function translate(value) {
    const row = dictionary.get(value);
    return row ? row[codes.indexOf(lang)] : value;
  }

  function translateUI(root) {
    const selectors = [
      'h2', 'label', '.eyebrow', '.subrow',
      '.tile-label', '.tile small',
      '.insight-link strong', '.tiny',
      '.ghost', '.btn', '.filter-chip',
      '.finance-tab', '.switcher button',
      '.card > strong'
    ].join(',');

    root.querySelectorAll(selectors).forEach(el => {
      Array.from(el.childNodes).forEach(node => {
        if (node.nodeType !== 3) return;
        const original = node.textContent.trim();
        const translated = translate(original);
        if (translated !== original) {
          node.textContent =
            node.textContent.replace(original, translated);
        }
      });
    });

    root.querySelectorAll('select[name="category"] option')
      .forEach(option => {
        option.textContent = translate(option.value);
      });
  }

  function updateLanguage() {
    document.documentElement.lang = lang;

    const navLabels = {
      inicio: 'Inicio',
      movimientos: 'Movimientos',
      fijos: 'Fijos',
      presupuestos: 'Presupuestos',
      ajustes: 'Ajustes'
    };

    document.querySelectorAll('.nav button').forEach(button => {
      const label = navLabels[button.dataset.tab];
      if (!label) return;

      Array.from(button.childNodes).forEach(node => {
        if (node.nodeType === 3 && node.textContent.trim()) {
          node.textContent = translate(label);
        }
      });
    });

    const slogan = document.querySelector('.brand small');
    if (slogan) {
      slogan.textContent = translate('Que no se te escape ni uno.');
    }

    translateUI(document.getElementById('content'));

    const month = document.querySelector('.monthbar h2');
    if (month) {
      const name = view.toLocaleDateString(lang, {
        month: 'long',
        year: 'numeric'
      });
      month.textContent =
        name.charAt(0).toUpperCase() + name.slice(1);
    }

    if (tab === 'ajustes') {
      const card = document.createElement('div');
      card.className = 'card';

      const title = document.createElement('strong');
      title.textContent = '🌐 ' + translate('Idioma');

      const select = document.createElement('select');
      select.id = 'language-selector';
      select.style.cssText =
        'width:100%;padding:12px;margin-top:12px;font:inherit;border:1px solid #ccc;border-radius:10px';

      codes.forEach(code => {
        const option = document.createElement('option');
        option.value = code;
        option.textContent = languages[code];
        option.selected = code === lang;
        select.appendChild(option);
      });

      select.addEventListener('change', () => {
        lang = select.value;
        try {
          localStorage.setItem(key, lang);
        } catch (e) {}
        render();
      });

      card.append(title, select);
      document.getElementById('content').prepend(card);
    }
  }

  const originalRender = render;

  render = function () {
    originalRender();
    updateLanguage();
  };

  const originalModal = showModal;

  showModal = function (title, html) {
    originalModal(translate(title), html);
    translateUI(document.getElementById('modal-content'));
  };

  render();
})();
