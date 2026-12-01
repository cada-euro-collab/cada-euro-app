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
  };  const finalTexts = `
Tus datos se guardan solo en este navegador del móvil. Si borras los datos del navegador, cambias de móvil o desinstalas la app, podrías perderlos. Exporta copias con frecuencia.|Your data is stored only on this device. If you clear browser data, change phones or uninstall the app, you may lose it. Export backups regularly.|Të dhënat ruhen vetëm në këtë pajisje. Nëse fshin të dhënat, ndërron telefonin ose çinstalon aplikacionin, mund t'i humbasësh. Eksporto kopje rezervë rregullisht.|Vos données sont stockées uniquement sur cet appareil. Vous pourriez les perdre en changeant de téléphone ou en supprimant les données. Exportez régulièrement des sauvegardes.|I dati sono salvati solo su questo dispositivo. Potresti perderli cambiando telefono o cancellando i dati. Esporta regolarmente un backup.|Deine Daten werden nur auf diesem Gerät gespeichert. Beim Löschen der Browserdaten, Gerätewechsel oder Deinstallieren können sie verloren gehen. Erstelle regelmäßig Sicherungen.
Esta versión no solicita cuentas bancarias ni envía tus movimientos a un servidor. No utiliza publicidad ni analítica. Al publicarla con un alojamiento web, ese proveedor puede registrar datos técnicos como la dirección IP.|This version does not access bank accounts or send transactions to a server. It uses no advertising or analytics. The hosting provider may record technical data such as IP addresses.|Ky version nuk kërkon llogari bankare dhe nuk dërgon transaksione në server. Nuk përdor reklama apo analiza. Ofruesi i hostingut mund të regjistrojë të dhëna teknike si adresa IP.|Cette version n'accède pas aux comptes bancaires et n'envoie pas les transactions à un serveur. Elle n'utilise ni publicité ni analyse. L'hébergeur peut enregistrer des données techniques comme l'adresse IP.|Questa versione non accede ai conti bancari e non invia movimenti a un server. Non usa pubblicità o analisi. Il servizio di hosting può registrare dati tecnici come l'indirizzo IP.|Diese Version greift nicht auf Bankkonten zu und sendet keine Buchungen an einen Server. Sie verwendet weder Werbung noch Analysen. Der Hostinganbieter kann technische Daten wie IP-Adressen erfassen.
Cada Euro · versión 1.2 de pruebas|Cada Euro · test version 1.2|Cada Euro · versioni testues 1.2|Cada Euro · version test 1.2|Cada Euro · versione di prova 1.2|Cada Euro · Testversion 1.2
Esta versión es una aplicación web progresiva. Aún no es una aplicación publicada en Google Play ni dispone de sincronización entre dispositivos o notificaciones automáticas.|This is a progressive web app. It is not yet published on Google Play and does not support device synchronization or automatic notifications.|Ky është një aplikacion web progresiv. Ende nuk është publikuar në Google Play dhe nuk ka sinkronizim ose njoftime automatike.|Cette application web progressive n'est pas encore publiée sur Google Play et ne propose ni synchronisation ni notifications automatiques.|Questa applicazione web progressiva non è ancora pubblicata su Google Play e non offre sincronizzazione o notifiche automatiche.|Diese progressive Web-App ist noch nicht bei Google Play veröffentlicht und bietet keine Synchronisierung oder automatischen Benachrichtigungen.
Cómo funciona Cada Euro|How Cada Euro works|Si funksionon Cada Euro|Comment fonctionne Cada Euro|Come funziona Cada Euro|So funktioniert Cada Euro
Cada Euro calcula tus ingresos y gastos del mes seleccionado. La cantidad «Dinero libre» resta también los gastos fijos programados que aún no has marcado como pagados.|Cada Euro calculates your monthly income and expenses. Available money also deducts pending recurring payments.|Cada Euro llogarit të ardhurat dhe shpenzimet mujore. Gjendja e disponueshme zbret edhe pagesat fikse në pritje.|Cada Euro calcule vos revenus et dépenses du mois. Le solde disponible déduit aussi les charges en attente.|Cada Euro calcola entrate e spese mensili. Il saldo disponibile sottrae anche le spese fisse in sospeso.|Cada Euro berechnet deine monatlichen Einnahmen und Ausgaben. Offene Fixkosten werden vom verfügbaren Guthaben abgezogen.
Los gastos fijos se repiten automáticamente en las fechas que hayas elegido, pero no se contabilizan como pagados sin tu confirmación.|Recurring bills repeat on your selected dates but count as paid only after confirmation.|Pagesat fikse përsëriten në datat e zgjedhura, por llogariten si të paguara vetëm pas konfirmimit.|Les charges se répètent aux dates choisies et sont comptabilisées après confirmation.|Le spese fisse si ripetono nelle date scelte e risultano pagate solo dopo conferma.|Fixkosten wiederholen sich an den gewählten Terminen und gelten erst nach Bestätigung als bezahlt.
Los movimientos se guardan en el almacenamiento de este navegador, no en una cuenta bancaria. Haz copias de seguridad en Ajustes.|Transactions are stored in this browser, not in a bank account. Create backups in Settings.|Transaksionet ruhen në këtë shfletues, jo në bankë. Krijo kopje rezervë te Cilësimet.|Les transactions sont stockées dans ce navigateur, pas sur un compte bancaire. Effectuez des sauvegardes dans les paramètres.|I movimenti sono salvati nel browser, non in banca. Crea backup nelle impostazioni.|Buchungen werden im Browser gespeichert, nicht auf einem Bankkonto. Erstelle Sicherungen in den Einstellungen.
No necesitamos apellidos, edad ni correo. Puedes dejarlo vacío.|No surname, age or email is required. You can leave this blank.|Nuk kërkojmë mbiemër, moshë apo email. Mund ta lësh bosh.|Aucun nom de famille, âge ou e-mail requis. Ce champ est facultatif.|Non servono cognome, età o email. Puoi lasciarlo vuoto.|Nachname, Alter und E-Mail sind nicht erforderlich. Das Feld ist optional.
Crea tus pagos de alquiler, préstamos, internet, gimnasio y suscripciones.|Set up your rent, loans, internet, gym and subscriptions.|Vendos pagesat e qirasë, kredive, internetit, palestrës dhe abonimeve.|Configurez votre loyer, vos prêts, internet et abonnements.|Configura affitto, prestiti, internet, palestra e abbonamenti.|Erstelle Zahlungen für Miete, Kredite, Internet, Fitnessstudio und Abos.
Al cambiar el importe de un gasto recurrente, los pagos ya confirmados conservan su importe original.|Changing a recurring expense does not change previously confirmed payments.|Ndryshimi i shumës nuk prek pagesat e konfirmuara më parë.|La modification d'une charge ne change pas les paiements déjà confirmés.|La modifica di una spesa non cambia i pagamenti già confermati.|Eine Änderung der Fixkosten beeinflusst keine bereits bestätigten Zahlungen.
Pon un límite mensual, por ejemplo 200 € para supermercado. El gasto cuenta cuando se registra o se confirma el pago fijo.|Set a monthly limit, for example €200 for groceries. Expenses count when recorded or confirmed.|Vendos një kufi mujor, për shembull 200 € për supermarket. Shpenzimet llogariten kur regjistrohen ose konfirmohen.|Fixez une limite mensuelle, par exemple 200 € pour les courses. Les dépenses sont comptées après enregistrement ou confirmation.|Imposta un limite mensile, ad esempio 200 € per la spesa. Le spese contano quando registrate o confermate.|Lege ein Monatslimit fest, zum Beispiel 200 € für Einkäufe. Ausgaben zählen nach Erfassung oder Bestätigung.
Pon 0 para quitar el límite de esta categoría.|Enter 0 to remove this category limit.|Vendos 0 për të hequr kufirin.|Saisissez 0 pour supprimer la limite.|Inserisci 0 per rimuovere il limite.|Gib 0 ein, um das Limit zu entfernen.
Solo gastos registrados o confirmados como pagados; los fijos pendientes no cuentan aquí.|Only recorded or confirmed expenses are included. Pending bills are excluded.|Përfshihen vetëm shpenzimet e regjistruara ose të konfirmuara. Pagesat në pritje nuk përfshihen.|Seules les dépenses enregistrées ou confirmées sont incluses.|Sono incluse solo le spese registrate o confermate.|Nur erfasste oder bestätigte Ausgaben werden berücksichtigt.
Registra un gasto o confirma un pago fijo para ver tus gráficos.|Record an expense or confirm a bill to see your charts.|Regjistro një shpenzim ose konfirmo një pagesë për të parë grafikët.|Enregistrez une dépense pour afficher les graphiques.|Registra una spesa per vedere i grafici.|Erfasse eine Ausgabe, um die Diagramme anzuzeigen.
Estos cálculos provienen únicamente de los datos que hayas registrado en Cada Euro. No representan el saldo de tu banco.|These calculations use only your recorded data, not your actual bank balance.|Këto llogaritje bazohen vetëm në të dhënat e regjistruara, jo në gjendjen bankare.|Ces calculs reposent uniquement sur vos données enregistrées, pas sur votre solde bancaire.|Questi calcoli utilizzano solo i dati registrati, non il saldo bancario.|Diese Berechnungen verwenden nur deine erfassten Daten, nicht deinen Kontostand.
Ahorrado entre tus objetivos|Total savings across goals|Kursimet totale|Épargne totale|Risparmi totali|Gesamtersparnisse
Meta:|Target:|Synimi:|Objectif :|Obiettivo:|Ziel:
objetivo|goal|objektiv|objectif|obiettivo|Ziel
objetivos|goals|objektiva|objectifs|obiettivi|Ziele
ahorrados|saved|të kursyera|épargnés|risparmiati|gespart
Faltan|Remaining|Mungojnë|Restant|Mancano|Fehlend
1 objetivo(s) creados|1 goal created|1 objektiv i krijuar|1 objectif créé|1 obiettivo creato|1 erstelltes Ziel
Otras categorías|Other categories|Kategori të tjera|Autres catégories|Altre categorie|Andere Kategorien
Añadir ahorro|Add savings|Shto kursime|Ajouter une épargne|Aggiungi risparmio|Ersparnisse hinzufügen
Retirar del objetivo|Withdraw savings|Tërhiq kursime|Retirer une épargne|Preleva risparmi|Ersparnisse abheben
Cantidad que retiras (€)|Withdrawal amount (€)|Shuma që tërheq (€)|Montant retiré (€)|Importo prelevato (€)|Auszahlungsbetrag (€)
Cantidad que añades (€)|Contribution amount (€)|Shuma që shton (€)|Montant ajouté (€)|Importo aggiunto (€)|Einzahlungsbetrag (€)
Esto es un seguimiento manual: no retira dinero de tus movimientos ni de tu banco.|This is manual tracking. It does not withdraw money from your transactions or bank account.|Ky është regjistrim manual. Nuk tërheq para nga banka apo transaksionet.|Ce suivi manuel ne retire pas d'argent de votre compte.|Questo monitoraggio manuale non preleva denaro dalla banca.|Dies ist eine manuelle Erfassung ohne Abbuchung vom Bankkonto.
Solo se actualiza el seguimiento de tu meta, no tus ingresos o gastos.|Only your savings goal is updated, not your income or expenses.|Përditësohet vetëm objektivi, jo të ardhurat apo shpenzimet.|Seul votre objectif est actualisé, pas vos revenus ou dépenses.|Si aggiorna solo l'obiettivo, non entrate o spese.|Nur dein Sparziel wird aktualisiert, nicht deine Einnahmen oder Ausgaben.
Puedes corregir el importe ahorrado cuando quieras. Esta función no mueve dinero ni se conecta con tus cuentas bancarias.|You can edit your savings amount at any time. This feature does not move money or connect to bank accounts.|Mund ta ndryshosh shumën e kursyer kur të duash. Nuk kryen transferta bankare.|Vous pouvez modifier le montant épargné à tout moment. Aucun transfert bancaire n'est effectué.|Puoi modificare i risparmi in qualsiasi momento. Non vengono effettuati trasferimenti bancari.|Du kannst den Sparbetrag jederzeit ändern. Es werden keine Banküberweisungen ausgeführt.
Aún no tienes objetivos. Crea el primero con el botón «+ Nuevo».|No savings goals yet. Create one with + New.|Nuk ke ende objektiva. Krijo një me + I ri.|Aucun objectif. Créez-en un avec + Nouveau.|Nessun obiettivo. Creane uno con + Nuovo.|Noch keine Sparziele. Erstelle eines mit + Neu.
Editar gasto recurrente|Edit recurring bill|Ndrysho pagesën fikse|Modifier la charge|Modifica spesa fissa|Fixkosten bearbeiten
Ej. Pedido por internet|E.g. Online order|P.sh. Porosi online|Ex. Commande en ligne|Es. Ordine online|Z. B. Onlinebestellung
Ej. Alquiler o gimnasio|E.g. Rent or gym|P.sh. Qira ose palestër|Ex. Loyer ou sport|Es. Affitto o palestra|Z. B. Miete oder Fitnessstudio
Ej. Fondo de emergencia|E.g. Emergency fund|P.sh. Fond emergjence|Ex. Fonds d'urgence|Es. Fondo di emergenza|Z. B. Notfallfonds
Ej. Mascotas|E.g. Pets|P.sh. Kafshë shtëpiake|Ex. Animaux|Es. Animali|Z. B. Haustiere
Ej. María|E.g. Maria|P.sh. Maria|Ex. Marie|Es. Maria|Z. B. Maria
Movimiento guardado ✓|Transaction saved ✓|Transaksioni u ruajt ✓|Transaction enregistrée ✓|Movimento salvato ✓|Buchung gespeichert ✓
Movimiento actualizado ✓|Transaction updated ✓|Transaksioni u përditësua ✓|Transaction actualisée ✓|Movimento aggiornato ✓|Buchung aktualisiert ✓
Movimiento eliminado|Transaction deleted|Transaksioni u fshi|Transaction supprimée|Movimento eliminato|Buchung gelöscht
Gasto fijo guardado ✓|Bill saved ✓|Pagesa fikse u ruajt ✓|Charge enregistrée ✓|Spesa fissa salvata ✓|Fixkosten gespeichert ✓
Gasto fijo eliminado ✓|Bill deleted ✓|Pagesa fikse u fshi ✓|Charge supprimée ✓|Spesa fissa eliminata ✓|Fixkosten gelöscht ✓
Pago confirmado ✓|Payment confirmed ✓|Pagesa u konfirmua ✓|Paiement confirmé ✓|Pagamento confermato ✓|Zahlung bestätigt ✓
Pago omitido|Payment skipped|Pagesa u anashkalua|Paiement ignoré|Pagamento saltato|Zahlung übersprungen
Pago vuelto a pendiente|Payment marked pending|Pagesa në pritje|Paiement remis en attente|Pagamento in sospeso|Zahlung wieder offen
Perfil actualizado ✓|Profile updated ✓|Profili u përditësua ✓|Profil actualisé ✓|Profilo aggiornato ✓|Profil aktualisiert ✓
Presupuesto actualizado ✓|Budget updated ✓|Buxheti u përditësua ✓|Budget actualisé ✓|Budget aggiornato ✓|Budget aktualisiert ✓
Categoría añadida ✓|Category added ✓|Kategoria u shtua ✓|Catégorie ajoutée ✓|Categoria aggiunta ✓|Kategorie hinzugefügt ✓
Objetivo guardado ✓|Goal saved ✓|Objektivi u ruajt ✓|Objectif enregistré ✓|Obiettivo salvato ✓|Ziel gespeichert ✓
Objetivo eliminado|Goal deleted|Objektivi u fshi|Objectif supprimé|Obiettivo eliminato|Ziel gelöscht
Ahorro añadido ✓|Savings added ✓|Kursimet u shtuan ✓|Épargne ajoutée ✓|Risparmio aggiunto ✓|Ersparnisse hinzugefügt ✓
Retirada registrada ✓|Withdrawal recorded ✓|Tërheqja u regjistrua ✓|Retrait enregistré ✓|Prelievo registrato ✓|Auszahlung erfasst ✓
Copia preparada para guardar|Backup ready to save|Kopja gati për ruajtje|Sauvegarde prête|Backup pronto|Sicherung bereit
Copia restaurada ✓|Backup restored ✓|Kopja u rikthye ✓|Sauvegarde restaurée ✓|Backup ripristinato ✓|Sicherung wiederhergestellt ✓
Datos borrados|Data deleted|Të dhënat u fshinë|Données supprimées|Dati eliminati|Daten gelöscht
Introduce una cantidad válida|Enter a valid amount|Vendos një shumë të vlefshme|Saisissez un montant valide|Inserisci un importo valido|Gib einen gültigen Betrag ein
Comprueba el importe, concepto y fecha.|Check amount, description and date.|Kontrollo shumën, përshkrimin dhe datën.|Vérifiez le montant, la description et la date.|Controlla importo, descrizione e data.|Prüfe Betrag, Beschreibung und Datum.
Comprueba los datos del gasto fijo.|Check the recurring payment details.|Kontrollo të dhënat e pagesës fikse.|Vérifiez les données de la charge.|Controlla i dati della spesa fissa.|Prüfe die Fixkostendaten.
Esta categoría ya existe.|This category already exists.|Kjo kategori ekziston.|Cette catégorie existe déjà.|Questa categoria esiste già.|Diese Kategorie existiert bereits.
Revisa el nombre y las cantidades.|Check the name and amounts.|Kontrollo emrin dhe shumat.|Vérifiez le nom et les montants.|Controlla nome e importi.|Prüfe Name und Beträge.
No puedes retirar más de lo que has registrado.|You cannot withdraw more than you have saved.|Nuk mund të tërheqësh më shumë se kursimet e regjistruara.|Vous ne pouvez pas retirer plus que votre épargne.|Non puoi prelevare più di quanto risparmiato.|Du kannst nicht mehr als deine Ersparnisse abheben.
Importe demasiado grande|Amount too large|Shumë tepër e madhe|Montant trop élevé|Importo troppo elevato|Betrag zu groß
¿Restaurar esta copia? Sustituirá TODOS los datos actuales. Exporta primero una copia si los necesitas.|Restore this backup? ALL current data will be replaced. Export a backup first if needed.|Të rikthehet kopja? TË GJITHA të dhënat aktuale do të zëvendësohen. Eksporto fillimisht një kopje nëse nevojitet.|Restaurer cette sauvegarde ? TOUTES les données actuelles seront remplacées. Exportez une copie si nécessaire.|Ripristinare il backup? TUTTI i dati attuali verranno sostituiti. Esporta prima una copia se necessario.|Sicherung wiederherstellen? ALLE aktuellen Daten werden ersetzt. Exportiere bei Bedarf zuerst eine Sicherung.
¿Seguro que quieres BORRAR todos los movimientos, gastos fijos, presupuestos y objetivos? Esta acción no se puede deshacer sin una copia de seguridad.|Delete ALL transactions, bills, budgets and goals? This cannot be undone without a backup.|Të fshihen TË GJITHA transaksionet, pagesat, buxhetet dhe objektivat? Nuk mund të rikthehen pa kopje rezervë.|Supprimer TOUTES les transactions, charges, budgets et objectifs ? Cette action est irréversible sans sauvegarde.|Eliminare TUTTI i movimenti, spese fisse, budget e obiettivi? Non è possibile annullare senza backup.|ALLE Buchungen, Fixkosten, Budgets und Ziele löschen? Ohne Sicherung ist dies unwiderruflich.
Última confirmación: ¿borrar todos los datos locales?|Final confirmation: delete all local data?|Konfirmimi i fundit: të fshihen të gjitha të dhënat lokale?|Dernière confirmation : effacer toutes les données locales ?|Ultima conferma: eliminare tutti i dati locali?|Letzte Bestätigung: alle lokalen Daten löschen?
`;

  finalTexts.trim().split('\n').forEach(line => {
    const row = line.trim().split('|');
    if (row.length === 6) {
      dictionary.set(row[0], row);
    }
  });

  const previousTranslateUI = translateUI;

  translateUI = function(root) {
    previousTranslateUI(root);

    if (!root || lang === 'es') return;

    root.querySelectorAll('[placeholder]')
      .forEach(el => {
        el.placeholder = translate(el.placeholder);
      });

    root.querySelectorAll('[aria-label], [title]')
      .forEach(el => {
        ['aria-label', 'title'].forEach(attr => {
          if (el.hasAttribute(attr)) {
            el.setAttribute(attr,
              translate(el.getAttribute(attr)));
          }
        });
      });

    root.querySelectorAll('.goal-details strong, .goal-details span, .goal-heading .detail, .saving-summary small')
      .forEach(el => {
        let value = el.textContent;
        value = value.replace(/^Meta:/,
          translate('Meta:'));
        value = value.replace(/^Faltan/,
          translate('Faltan'));
        value = value.replace(/ahorrados$/,
          translate('ahorrados'));
        value = value.replace(/objetivos$/,
          translate('objetivos'));
        value = value.replace(/objetivo$/,
          translate('objetivo'));
        el.textContent = translate(value);
      });

    root.querySelectorAll('.insight-link small')
      .forEach(el => {
        if (el.textContent ===
          '1 ' + translate('objetivo(s) creados')) {
          el.textContent =
            translate('1 objetivo(s) creados');
        }
      });

    root.querySelectorAll('.budget-head strong')
      .forEach(el => {
        for (const cat of BASE_CATS) {
          if (el.textContent.endsWith(' ' + cat)) {
            el.textContent = el.textContent.slice(
              0, -cat.length) + translate(cat);
            break;
          }
        }
      });
  };

  const previousNotify = notify;

  notify = function(message) {
    previousNotify(translate(message));
  };

  const originalAlert = window.alert.bind(window);
  const originalConfirm = window.confirm.bind(window);

  window.alert = function(message) {
    originalAlert(translate(String(message)));
  };

  window.confirm = function(message) {
    return originalConfirm(translate(String(message)));
  };  const previousUIFinal = translateUI;

  translateUI = function(root) {
    previousUIFinal(root);

    const explanations = {
      es: 'Así se calcula: saldo anterior + ingresos − gastos pagados − pagos fijos pendientes = dinero disponible. No es el saldo de tu banco.',
      en: 'Calculation: previous balance + income − paid expenses − pending bills = available money. This is not your bank balance.',
      sq: 'Si llogaritet: gjendja e mëparshme + të ardhurat − shpenzimet e paguara − pagesat fikse në pritje = paratë e disponueshme. Nuk është gjendja e llogarisë bankare.',
      fr: 'Calcul : solde précédent + revenus − dépenses payées − charges en attente = argent disponible. Ce n’est pas votre solde bancaire.',
      it: 'Calcolo: saldo precedente + entrate − spese pagate − pagamenti in sospeso = denaro disponibile. Non è il saldo bancario.',
      de: 'Berechnung: vorheriges Guthaben + Einnahmen − bezahlte Ausgaben − offene Fixkosten = verfügbares Geld. Dies ist nicht dein Kontostand.'
    };

    root.querySelectorAll('.hint').forEach(el => {
      if (el.textContent.trim().startsWith('Así se calcula:')) {
        el.textContent = explanations[lang];
      }
    });
  };  const globe = document.createElement('button');
  globe.type = 'button';
  globe.id = 'language-btn';
  globe.className = 'icon-btn';

  globe.innerHTML = `
    <svg width="25" height="25"
      viewBox="0 0 24 24"
      fill="none" stroke="currentColor"
      stroke-width="1.7" aria-hidden="true">
      <circle cx="12" cy="12" r="10"/>
      <ellipse cx="12" cy="12" rx="4.5" ry="10"/>
      <path d="M2 12h20M4 6.5h16M4 17.5h16"/>
    </svg>
  `;

  document.getElementById('help-btn').after(globe);

  globe.addEventListener('click', () => {
    showModal('Idioma',
      '<div id="quick-languages"></div>');

    const list =
      document.getElementById('quick-languages');

    codes.forEach(code => {
      const button = document.createElement('button');

      button.className = 'ghost wide';
      button.type = 'button';
      button.style.marginBottom = '10px';

      button.textContent = languages[code] +
        (lang === code ? ' ✓' : '');

      button.addEventListener('click', () => {
        lang = code;

        try {
          localStorage.setItem(key, lang);
        } catch (e) {}

        closeModal();
        render();
      });

      list.appendChild(button);
    });
  });

  const renderWithGlobe = render;

  render = function() {
    renderWithGlobe();
    globe.title = translate('Idioma');
    globe.setAttribute('aria-label',
      translate('Idioma'));
  };  const premiumTexts = {
    es: [
      'Un solo pago. Para siempre.',
      'Sin publicidad',
      'Sin suscripciones',
      'Sin cuotas mensuales',
      'Todas las funciones',
      'Obtener Premium',
      'Restaurar compra',
      'Próximamente disponible'
    ],
    en: [
      'One payment. Forever.',
      'No ads',
      'No subscriptions',
      'No monthly fees',
      'All features',
      'Get Premium',
      'Restore purchase',
      'Coming soon'
    ],
    sq: [
      'Një pagesë. Përgjithmonë.',
      'Pa reklama',
      'Pa abonime',
      'Pa pagesa mujore',
      'Të gjitha funksionet',
      'Merr Premium',
      'Rikthe blerjen',
      'Së shpejti'
    ],
    fr: [
      'Un seul paiement. À vie.',
      'Sans publicité',
      'Sans abonnement',
      'Sans frais mensuels',
      'Toutes les fonctionnalités',
      'Obtenir Premium',
      'Restaurer l’achat',
      'Disponible prochainement'
    ],
    it: [
      'Un solo pagamento. Per sempre.',
      'Senza pubblicità',
      'Senza abbonamenti',
      'Senza costi mensili',
      'Tutte le funzionalità',
      'Ottieni Premium',
      'Ripristina acquisto',
      'Disponibile a breve'
    ],
    de: [
      'Einmal zahlen. Für immer.',
      'Keine Werbung',
      'Keine Abonnements',
      'Keine Monatsgebühren',
      'Alle Funktionen',
      'Premium erhalten',
      'Kauf wiederherstellen',
      'Demnächst verfügbar'
    ]
  };

  function renderPremiumCard() {
    if (tab !== 'ajustes') return;

    const t = premiumTexts[lang] ||
      premiumTexts.es;

    const card = document.createElement('div');
    card.className = 'card';
    card.id = 'premium-card';
    card.style.cssText =
      'border:1px solid #d5bd79;padding:20px';

    const price = new Intl.NumberFormat(lang, {
      style: 'currency',
      currency: 'EUR'
    }).format(1.99);

    card.innerHTML = `
      <strong style="font-size:21px">
        👑 Cada Euro Premium
      </strong>

      <div style="font-size:34px;
        font-weight:800;color:#146B50;
        margin-top:12px">
        ${price}
      </div>

      <p class="note">${t[0]}</p>

      <div style="line-height:2;margin:16px 0">
        ✓ ${t[1]}<br>
        ✓ ${t[2]}<br>
        ✓ ${t[3]}<br>
        ✓ ${t[4]}
      </div>

      <button class="btn wide" disabled
        style="opacity:.65">
        ${t[5]} — ${price}
      </button>

      <button class="ghost wide" disabled
        style="margin-top:10px;opacity:.65">
        ${t[6]}
      </button>

      <p class="note"
        style="text-align:center">
        ${t[7]}
      </p>
    `;

    const selector =
      document.getElementById('language-selector');

    if (selector) {
      selector.closest('.card').after(card);
    } else {
      document.getElementById('content')
        .prepend(card);
    }
  }

  const renderBeforePremium = render;

  render = function() {
    renderBeforePremium();
    renderPremiumCard();
  };  const themeKey = 'cada-euro-theme';
  let themeMode = 'auto';

  try {
    themeMode = localStorage.getItem(themeKey)
      || 'auto';
  } catch (e) {}

  if (!['light','dark','auto'].includes(themeMode)) {
    themeMode = 'auto';
  }

  const systemTheme = window.matchMedia(
    '(prefers-color-scheme: dark)'
  );

  const darkStyle = document.createElement('style');

  darkStyle.textContent = `
    html[data-theme="dark"] {
      color-scheme: dark;
      --dark:#103F33;
      --green:#237B5C;
      --green-soft:#243D32;
      --bg:#101C18;
      --muted:#A8BCB2;
      --stroke:#35483E;
      --red:#FFA59A;
      --gold:#F2C678;
      --text:#EAF3EE;
    }

    html[data-theme="dark"] body {
      background:var(--bg);
    }

    [data-theme="dark"] .card,
    [data-theme="dark"] .tile,
    [data-theme="dark"] .modal,
    [data-theme="dark"] .nav,
    [data-theme="dark"] .insight-link,
    [data-theme="dark"] .stat-number,
    [data-theme="dark"] .monthbar button,
    [data-theme="dark"] .filter-chip,
    [data-theme="dark"] .donut-center,
    [data-theme="dark"] input,
    [data-theme="dark"] select,
    [data-theme="dark"] textarea {
      background:#20332B;
      color:var(--text);
      border-color:var(--stroke);
    }

    [data-theme="dark"] .good,
    [data-theme="dark"] .greeting,
    [data-theme="dark"] .tile-button small {
      color:#87DDB3;
    }

    [data-theme="dark"] .hint,
    [data-theme="dark"] .comparison-result,
    [data-theme="dark"] .ghost,
    [data-theme="dark"] .tiny,
    [data-theme="dark"] .pill,
    [data-theme="dark"] .insight-icon,
    [data-theme="dark"] .goal-percent,
    [data-theme="dark"] .glyph {
      background:#294638;
      color:#A0E4BE;
    }

    [data-theme="dark"] .pill.warn {
      background:#47391F;
      color:#F2C678;
    }

    [data-theme="dark"] .danger,
    [data-theme="dark"] .tiny-red,
    [data-theme="dark"] .pill.bad {
      background:#492C29;
      color:#FFA59A;
    }

    [data-theme="dark"] .line {
      border-color:var(--stroke);
    }

    [data-theme="dark"] .nav button {
      color:#B0C4B9;
    }

    [data-theme="dark"] .nav button.active,
    [data-theme="dark"] .finance-tab.selected {
      background:#294638;
      color:#A0E4BE;
    }

    [data-theme="dark"] .finance-tabs,
    [data-theme="dark"] .switcher button,
    [data-theme="dark"] .bar,
    [data-theme="dark"] .goal-progress,
    [data-theme="dark"] .category-track,
    [data-theme="dark"] .compare-track {
      background:#304339;
      color:var(--text);
    }

    [data-theme="dark"] .finance-tab {
      color:#B0C4B9;
    }

    [data-theme="dark"] .switcher button.selected,
    [data-theme="dark"] .filter-chip.active,
    [data-theme="dark"] .btn {
      background:#237B5C;
      color:white;
    }

    [data-theme="dark"] .tile-button:active {
      background:#294638;
    }

    [data-theme="dark"] #premium-card > div:first-of-type {
      color:#87DDB3 !important;
    }

    [data-theme="dark"] #language-selector {
      border-color:var(--stroke) !important;
    }
  `;

  document.head.appendChild(darkStyle);

  function applyTheme() {
    const dark = themeMode === 'dark' ||
      (themeMode === 'auto' &&
        systemTheme.matches);

    document.documentElement.dataset.theme =
      dark ? 'dark' : 'light';

    const meta = document.querySelector(
      'meta[name="color-scheme"]'
    );

    if (meta) {
      meta.content = dark ? 'dark' : 'light';
    }
  }

  const themeTexts = {
    es:['Aspecto','Modo claro','Modo oscuro','Automático'],
    en:['Appearance','Light mode','Dark mode','Automatic'],
    sq:['Pamja','Modaliteti i çelët','Modaliteti i errët','Automatik'],
    fr:['Apparence','Mode clair','Mode sombre','Automatique'],
    it:['Aspetto','Modalità chiara','Modalità scura','Automatico'],
    de:['Darstellung','Hellmodus','Dunkelmodus','Automatisch']
  };

  function renderThemeSettings() {
    if (tab !== 'ajustes') return;

    const t = themeTexts[lang] || themeTexts.es;

    const card = document.createElement('div');
    card.className = 'card';
    card.id = 'theme-card';

    const title = document.createElement('strong');
    title.textContent = t[0];

    const select = document.createElement('select');

    select.setAttribute('aria-label', t[0]);
    select.style.cssText =
      'width:100%;padding:12px;margin-top:12px;border:1px solid var(--stroke);border-radius:10px';

    ['light','dark','auto'].forEach((value,i) => {
      const option = document.createElement('option');

      option.value = value;
      option.textContent = t[i+1];
      option.selected = themeMode === value;
      select.appendChild(option);
    });

    select.addEventListener('change', () => {
      themeMode = select.value;

      try {
        localStorage.setItem(themeKey, themeMode);
      } catch (e) {}

      applyTheme();
    });

    card.append(title,select);

    const premium =
      document.getElementById('premium-card');

    if (premium) {
      premium.before(card);
    } else {
      document.getElementById('content')
        .prepend(card);
    }
  }

  const renderBeforeTheme = render;

  render = function() {
    renderBeforeTheme();
    applyTheme();
    renderThemeSettings();
  };

  if (systemTheme.addEventListener) {
    systemTheme.addEventListener(
      'change', applyTheme
    );
  } else if (systemTheme.addListener) {
    systemTheme.addListener(applyTheme);
  }

  applyTheme();
  render();
})();
