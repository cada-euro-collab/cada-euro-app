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
  const extra = `
Hola,|Hello,|Përshëndetje,|Bonjour,|Ciao,|Hallo,
¿Dónde se va mi dinero?|Where does my money go?|Ku shkojnë paratë e mia?|Où va mon argent ?|Dove vanno i miei soldi?|Wohin geht mein Geld?
Empieza a ahorrar con una meta|Start saving towards a goal|Fillo të kursesh për një objektiv|Commencez à épargner|Inizia a risparmiare|Beginne mit dem Sparen
registros|records|regjistrime|opérations|registrazioni|Buchungen
objetivo(s) creados|goals created|objektiva të krijuara|objectifs créés|obiettivi creati|erstellte Ziele
+ Añadir fijo|+ Add bill|+ Shto pagesë fikse|+ Ajouter une charge|+ Aggiungi spesa fissa|+ Fixkosten hinzufügen
Marcar pagado|Mark as paid|Shëno si të paguar|Marquer comme payé|Segna come pagato|Als bezahlt markieren
Omitir|Skip|Anashkalo|Ignorer|Salta|Überspringen
Deshacer|Undo|Zhbëj|Annuler|Annulla|Rückgängig
Reactivar|Reactivate|Riaktivizo|Réactiver|Riattiva|Reaktivieren
Mis recurrencias|My recurring payments|Pagesat e mia periodike|Mes paiements récurrents|I miei pagamenti ricorrenti|Meine regelmäßigen Zahlungen
Mensual|Monthly|Mujore|Mensuel|Mensile|Monatlich
Semanal|Weekly|Javore|Hebdomadaire|Settimanale|Wöchentlich
Anual|Yearly|Vjetore|Annuel|Annuale|Jährlich
Activo|Active|Aktive|Actif|Attivo|Aktiv
Pausado|Paused|Pezulluar|En pause|In pausa|Pausiert
Pausar|Pause|Pezullo|Mettre en pause|Sospendi|Pausieren
Activar|Activate|Aktivizo|Activer|Attiva|Aktivieren
Omitido este período|Skipped this period|Anashkaluar këtë periudhë|Ignoré pour cette période|Saltato in questo periodo|Dieses Mal übersprungen
Pagos de|Payments for|Pagesat për|Paiements de|Pagamenti di|Zahlungen für
Fijo pagado|Paid bill|Pagesë fikse e paguar|Charge payée|Spesa fissa pagata|Bezahlte Fixkosten
Ver fijo|View bill|Shiko pagesën|Voir la charge|Vedi spesa fissa|Zahlung anzeigen
Nombre:|Name:|Emri:|Nom :|Nome:|Name:
Cambiar nombre|Change name|Ndrysho emrin|Changer le nom|Cambia nome|Namen ändern
Añadir nombre o apodo|Add name or nickname|Shto emër ose pseudonim|Ajouter un nom ou surnom|Aggiungi nome o soprannome|Namen hinzufügen
+ Añadir categoría|+ Add category|+ Shto kategori|+ Ajouter une catégorie|+ Aggiungi categoria|+ Kategorie hinzufügen
Añadir categoría|Add category|Shto kategori|Ajouter une catégorie|Aggiungi categoria|Kategorie hinzufügen
Nueva categoría|New category|Kategori e re|Nouvelle catégorie|Nuova categoria|Neue Kategorie
Nombre de la categoría|Category name|Emri i kategorisë|Nom de la catégorie|Nome categoria|Kategoriename
Tu nombre (opcional)|Your name (optional)|Emri yt (opsional)|Votre nom (facultatif)|Il tuo nome (facoltativo)|Dein Name (optional)
Nombre o apodo|Name or nickname|Emër ose pseudonim|Nom ou surnom|Nome o soprannome|Name oder Spitzname
↓ Exportar copia|↓ Export backup|↓ Eksporto kopjen|↓ Exporter la sauvegarde|↓ Esporta backup|↓ Sicherung exportieren
↑ Restaurar copia|↑ Restore backup|↑ Rikthe kopjen|↑ Restaurer la sauvegarde|↑ Ripristina backup|↑ Sicherung wiederherstellen
Borrar todos los datos de este dispositivo|Delete all data on this device|Fshi të gjitha të dhënat e pajisjes|Effacer toutes les données|Elimina tutti i dati del dispositivo|Alle Gerätedaten löschen
🔒 Ver política de privacidad|🔒 Privacy policy|🔒 Politika e privatësisë|🔒 Politique de confidentialité|🔒 Informativa sulla privacy|🔒 Datenschutzerklärung
+ Nuevo límite|+ New limit|+ Kufizim i ri|+ Nouvelle limite|+ Nuovo limite|+ Neues Limit
Modificar|Modify|Ndrysho|Modifier|Modifica|Ändern
Gastos por categoría|Expenses by category|Shpenzimet sipas kategorisë|Dépenses par catégorie|Spese per categoria|Ausgaben nach Kategorie
Estadísticas del mes|Monthly statistics|Statistikat mujore|Statistiques du mois|Statistiche mensili|Monatsstatistik
Gastos pagados|Paid expenses|Shpenzime të paguara|Dépenses payées|Spese pagate|Bezahlte Ausgaben
Resultado del mes|Monthly result|Rezultati mujor|Résultat mensuel|Risultato mensile|Monatsergebnis
¿Dónde se va tu dinero?|Where does your money go?|Ku shkojnë paratë e tua?|Où va votre argent ?|Dove vanno i tuoi soldi?|Wohin geht dein Geld?
Total gastado|Total spent|Totali i shpenzuar|Total dépensé|Totale speso|Gesamtausgaben
Comparación mensual|Monthly comparison|Krahasimi mujor|Comparaison mensuelle|Confronto mensile|Monatsvergleich
Mes seleccionado|Selected month|Muaji i zgjedhur|Mois sélectionné|Mese selezionato|Ausgewählter Monat
Mes anterior|Previous month|Muaji i kaluar|Mois précédent|Mese precedente|Vormonat
Mes siguiente|Next month|Muaji tjetër|Mois suivant|Mese successivo|Nächster Monat
+ Nuevo|+ New|+ I ri|+ Nouveau|+ Nuovo|+ Neu
+ Aportar|+ Add savings|+ Shto kursime|+ Ajouter|+ Aggiungi|+ Einzahlen
Retirar|Withdraw|Tërhiq|Retirer|Preleva|Abheben
Editar objetivo|Edit goal|Ndrysho objektivin|Modifier l’objectif|Modifica obiettivo|Ziel bearbeiten
Nuevo objetivo de ahorro|New savings goal|Objektiv i ri kursimi|Nouvel objectif d’épargne|Nuovo obiettivo di risparmio|Neues Sparziel
Crear objetivo|Create goal|Krijo objektivin|Créer un objectif|Crea obiettivo|Ziel erstellen
Nombre del objetivo|Goal name|Emri i objektivit|Nom de l’objectif|Nome obiettivo|Zielname
Cantidad objetivo (€)|Target amount (€)|Shuma e synuar (€)|Montant cible (€)|Importo obiettivo (€)|Zielbetrag (€)
Ya tengo ahorrados (€)|Already saved (€)|Kam kursyer (€)|Déjà épargné (€)|Già risparmiato (€)|Bereits gespart (€)
¡Meta alcanzada!|Goal reached!|Objektivi u arrit!|Objectif atteint !|Obiettivo raggiunto!|Ziel erreicht!
Guardar gasto fijo|Save bill|Ruaj pagesën fikse|Enregistrer la charge|Salva spesa fissa|Fixkosten speichern
Se repite|Repeats|Përsëritet|Répétition|Si ripete|Wiederholung
Cada mes|Every month|Çdo muaj|Chaque mois|Ogni mese|Jeden Monat
Cada semana|Every week|Çdo javë|Chaque semaine|Ogni settimana|Jede Woche
Cada año|Every year|Çdo vit|Chaque année|Ogni anno|Jedes Jahr
Día de pago (1–31)|Payment day (1–31)|Dita e pagesës (1–31)|Jour de paiement (1–31)|Giorno di pagamento (1–31)|Zahlungstag (1–31)
Fecha de inicio|Start date|Data e fillimit|Date de début|Data di inizio|Startdatum
Guardar presupuesto|Save budget|Ruaj buxhetin|Enregistrer le budget|Salva budget|Budget speichern
Nuevo presupuesto|New budget|Buxhet i ri|Nouveau budget|Nuovo budget|Neues Budget
Editar presupuesto|Edit budget|Ndrysho buxhetin|Modifier le budget|Modifica budget|Budget bearbeiten
Límite mensual (€)|Monthly limit (€)|Kufiri mujor (€)|Limite mensuelle (€)|Limite mensile (€)|Monatslimit (€)
Entendido|Understood|E kuptova|Compris|Capito|Verstanden
Cerrar|Close|Mbyll|Fermer|Chiudi|Schließen
No has indicado ningún nombre.|You have not entered a name.|Nuk ke vendosur emër.|Vous n’avez indiqué aucun nom.|Non hai inserito un nome.|Du hast keinen Namen angegeben.
Aún no hay categorías personalizadas.|No custom categories yet.|Nuk ka kategori të personalizuara.|Aucune catégorie personnalisée.|Nessuna categoria personalizzata.|Noch keine eigenen Kategorien.
Puedes usar un nombre o apodo para personalizar la bienvenida. No pedimos apellidos ni edad.|You can use a nickname or first name. We do not ask for your surname or age.|Mund të përdorësh emër ose pseudonim. Nuk kërkojmë mbiemër apo moshë.|Utilisez un prénom ou un surnom. Nous ne demandons ni nom de famille ni âge.|Puoi usare un nome o soprannome. Non chiediamo cognome o età.|Du kannst einen Namen oder Spitznamen verwenden. Wir fragen nicht nach Nachnamen oder Alter.
Añade categorías para adaptar Cada Euro a tus gastos.|Add categories to suit your expenses.|Shto kategori sipas shpenzimeve të tua.|Ajoutez des catégories adaptées à vos dépenses.|Aggiungi categorie adatte alle tue spese.|Füge passende Ausgabenkategorien hinzu.
No hay movimientos en este filtro.|No transactions in this filter.|Nuk ka transaksione në këtë filtër.|Aucune transaction dans ce filtre.|Nessun movimento in questo filtro.|Keine Buchungen in diesem Filter.
No hay pagos fijos pendientes este mes.|No pending bills this month.|Nuk ka pagesa fikse në pritje këtë muaj.|Aucune charge en attente ce mois-ci.|Nessuna spesa fissa in sospeso questo mese.|Keine offenen Fixkosten in diesem Monat.
Pulsa + para registrar tu primer ingreso o gasto.|Tap + to record your first income or expense.|Shtyp + për të regjistruar të ardhurat ose shpenzimet.|Appuyez sur + pour enregistrer un revenu ou une dépense.|Premi + per registrare un'entrata o una spesa.|Tippe auf +, um eine Einnahme oder Ausgabe zu erfassen.
Pulsa «Editar» para corregir un movimiento. Los pagos fijos confirmados se administran desde Fijos y no se descuentan dos veces.|Tap Edit to correct a transaction. Confirmed bills are managed in Bills and are not deducted twice.|Shtyp Ndrysho për të korrigjuar një transaksion. Pagesat e konfirmuara menaxhohen te Pagesat fikse dhe nuk zbriten dy herë.|Appuyez sur Modifier pour corriger une transaction. Les charges confirmées sont gérées séparément et ne sont pas déduites deux fois.|Premi Modifica per correggere un movimento. Le spese fisse confermate non vengono sottratte due volte.|Tippe auf Bearbeiten, um eine Buchung zu korrigieren. Bestätigte Fixkosten werden nicht doppelt abgezogen.
Los pagos se programan automáticamente para cada período. Solo pasan a «gastados» cuando los confirmas. Puedes pausarlos, editarlos, eliminarlos u omitir un mes.|Payments repeat automatically. They count as expenses only when confirmed. You can pause, edit, delete or skip them.|Pagesat përsëriten automatikisht. Llogariten si shpenzime vetëm kur i konfirmon. Mund t'i pezullosh, ndryshosh, fshish ose anashkalosh.|Les paiements se répètent automatiquement. Ils sont comptabilisés après confirmation. Vous pouvez les modifier, suspendre, supprimer ou ignorer.|I pagamenti si ripetono automaticamente. Vengono conteggiati dopo la conferma. Puoi sospenderli, modificarli, eliminarli o saltarli.|Zahlungen wiederholen sich automatisch. Sie zählen erst nach Bestätigung als Ausgaben. Du kannst sie pausieren, bearbeiten, löschen oder überspringen.
No hay gastos recurrentes programados en este mes.|No recurring expenses scheduled this month.|Nuk ka shpenzime periodike këtë muaj.|Aucune charge récurrente ce mois-ci.|Nessuna spesa ricorrente questo mese.|Keine regelmäßigen Ausgaben in diesem Monat.
Todavía no has configurado presupuestos.|You have not set any budgets yet.|Nuk ke vendosur ende buxhete.|Aucun budget configuré.|Non hai ancora impostato budget.|Noch keine Budgets eingerichtet.
No hay gastos pagados en este mes.|No paid expenses this month.|Nuk ka shpenzime të paguara këtë muaj.|Aucune dépense payée ce mois-ci.|Nessuna spesa pagata questo mese.|Keine bezahlten Ausgaben in diesem Monat.
`;

  extra.trim().split('\n').forEach(line => {
    const row = line.trim().split('|');
    if (row.length === 6) {
      dictionary.set(row[0], row);
    }
  });

  translateUI = function(root) {
    if (!root || lang === 'es') return;

    const selectors = [
      'h2', 'label', 'button', '.eyebrow',
      '.subrow', '.tile-label', '.tile small',
      '.insight-link strong', '.insight-link small',
      '.finance-tab', '.card > strong',
      '.pill', '.hint', '.note', '.empty',
      '.card-title', '.stat-number small',
      '.donut-center small', '.compare-label span',
      '.saving-summary small', '.help-text',
      'a.ghost'
    ].join(',');

    root.querySelectorAll(selectors).forEach(el => {
      const original = el.textContent.trim();
      const translated = translate(original);

      if (translated !== original) {
        el.textContent = translated;
        return;
      }

      Array.from(el.childNodes).forEach(node => {
        if (node.nodeType !== 3) return;
        const value = node.textContent.trim();
        node.textContent = node.textContent.replace(
          value, translate(value)
        );
      });
    });

    root.querySelectorAll('.detail').forEach(el => {
      const parts = el.textContent.split(' · ');
      if (parts.length !== 2) return;

      el.textContent = parts.map(part => {
        if (BASE_CATS.includes(part) ||
          ['Ingreso','Fijo pagado','Mensual',
           'Semanal','Anual'].includes(part)) {
          return translate(part);
        }
        return part;
      }).join(' · ');
    });

    root.querySelectorAll('.category-name').forEach(el => {
      if (BASE_CATS.includes(el.textContent.trim())) {
        el.textContent = translate(el.textContent.trim());
      }
    });

    root.querySelectorAll('select option').forEach(el => {
      if (el.parentElement.name === 'category') {
        el.textContent = BASE_CATS.includes(el.value)
          ? translate(el.value) : el.value;
      } else {
        el.textContent = translate(el.textContent.trim());
      }
    });

    root.querySelectorAll('.greeting').forEach(el => {
      el.textContent = el.textContent.replace(
        /^Hola,/, translate('Hola,')
      );
    });

    root.querySelectorAll('.pill').forEach(el => {
      el.textContent = el.textContent.replace(
        /(\d+) registros$/,
        (_, n) => n + ' ' + translate('registros')
      );
    });

    root.querySelectorAll('.insight-link small')
      .forEach(el => {
        el.textContent = el.textContent.replace(
          /(\d+) objetivo\(s\) creados$/,
          (_, n) => n + ' ' + translate('objetivo(s) creados')
        );
      });

    root.querySelectorAll('.section-head h2')
      .forEach(el => {
        if (el.textContent.startsWith('Pagos de ')) {
          el.textContent = translate('Pagos de') + ' ' +
            view.toLocaleDateString(lang, {
              month: 'long', year: 'numeric'
            });
        }
      });
  };
  render();
})();
