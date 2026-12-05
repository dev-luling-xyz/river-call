/**
 * river-call — pot-odds math from pot and bet.
 * UMD: browser global `RiverCall`, CommonJS export for Node and the Worker.
 */
(function (root) {
  "use strict";

  function compute(pot, bet) {
    pot = Number(pot);
    bet = Number(bet);
    if (!isFinite(pot) || !isFinite(bet) || pot < 0 || bet < 0) {
      return { status: "error", error: "pot and bet must be non-negative numbers" };
    }
    if (pot === 0 && bet === 0) {
      return { status: "error", error: "pot and bet cannot both be zero" };
    }
    var requiredEquity = bet / (pot + 2 * bet);
    var mdf = pot / (pot + bet);
    var alpha = bet / (pot + bet);
    return {
      status: "ok",
      pot: pot,
      bet: bet,
      betPctOfPot: pot === 0 ? null : bet / pot,
      requiredEquity: requiredEquity,
      requiredEquityPct: requiredEquity * 100,
      mdf: mdf,
      mdfPct: mdf * 100,
      alpha: alpha,
      alphaPct: alpha * 100,
      labels: {
        requiredEquity: "Equity needed to call (also bluff-catch break-even vs a pure bluff)",
        mdf: "Minimum defense frequency — how often the defender must continue",
        alpha: "Bluffer’s needed fold frequency (1 − MDF). NOT the call break-even."
      },
      formulas: {
        requiredEquity: "bet / (pot + 2·bet)",
        mdf: "pot / (pot + bet)",
        alpha: "bet / (pot + bet)"
      }
    };
  }

  var api = { compute: compute };
  root.RiverCall = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})(typeof globalThis !== "undefined" ? globalThis : this);