'use strict';

window.tradeCalculator = {
  calculate({ cargo, otherCargo, solo, shared, producers, handling }) {
    if (![cargo, otherCargo, solo, shared, producers, handling].every(Number.isFinite) ||
        cargo <= 0 || otherCargo <= 0 || solo <= 0 || shared < 0 || handling < 0 ||
        !Number.isInteger(producers) || producers < 2) {
      return null;
    }

    const totalCargo = cargo + otherCargo * (producers - 1);
    const share = cargo / totalCargo;
    const roundMoney = value => Math.round((value + Number.EPSILON) * 100) / 100;
    const standalone = roundMoney(solo);
    const consolidated = roundMoney(shared * share + handling);
    const savings = roundMoney(standalone - consolidated);
    return { standalone, consolidated, savings, reduction: standalone ? savings / standalone : 0 };
  }
};