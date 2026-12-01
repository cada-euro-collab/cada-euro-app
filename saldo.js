// Cada Euro: arrastrar el saldo real de un mes al siguiente.
(() => {
  const statsOriginales = monthStats;
  const inicioOriginal = renderHome;

  monthStats = mes => {
    const s = statsOriginales(mes);
    let anterior = 0;
    for (const t of data.transactions) {
      if (t.date.slice(0, 7) < mes) {
        anterior += (t.type === 'income' ? 1 : -1) * Number(t.amount || 0);
      }
    }
    for (const [clave, pago] of Object.entries(data.occurrences)) {
      const fecha = clave.slice(clave.lastIndexOf('@') + 1);
      if (pago.status === 'paid' && fecha.slice(0, 7) < mes) {
        anterior -= Number(pago.amount || 0);
      }
    }
    return {
      ...s,
      current: Math.round((s.current + anterior) * 100) / 100,
      free: Math.round((s.free + anterior) * 100) / 100
    };
  };

  renderHome = () => inicioOriginal()
    .replace('Dinero libre después de pagos previstos', 'Dinero libre acumulado tras pagos previstos')
    .replace('Saldo del mes sin pendientes:', 'Saldo acumulado sin pendientes:');
  render();
})();
