/**
 * Node Arithmetic Verification Script — Section 236CB Quote Engine
 * Verifies exact PKR baseline figures for both `"total"` and `"food"` modes.
 */
import assert from "node:assert/strict";

const BASELINE = {
  guestCount: 350,
  menuPricePerHead: 3350, // Signature Mutton
  generatorHours: 5,
  generatorRatePerHour: 8000,
  stagePrice: 85000, // Basic
  filerRate: 0.1,
  nonFilerRate: 0.2,
};

function compute(isFiler, appliesTo) {
  const foodSubtotal = BASELINE.guestCount * BASELINE.menuPricePerHead;
  const generatorSubtotal = BASELINE.generatorHours * BASELINE.generatorRatePerHour;
  const stageSubtotal = BASELINE.stagePrice;
  const preTaxTotal = foodSubtotal + generatorSubtotal + stageSubtotal;
  const taxBase = appliesTo === "food" ? foodSubtotal : preTaxTotal;
  const rate = isFiler ? BASELINE.filerRate : BASELINE.nonFilerRate;
  const taxAmount = Math.round(taxBase * rate);
  const grandTotal = preTaxTotal + taxAmount;
  return { foodSubtotal, generatorSubtotal, stageSubtotal, preTaxTotal, taxAmount, grandTotal };
}

// Also import and check actual TypeScript source regex/constants so drift is caught immediately
import fs from "node:fs";
const configText = fs.readFileSync(new URL("../src/config/venueConfig.ts", import.meta.url), "utf8");
assert.match(configText, /pricePerHead:\s*3350/, "Signature Mutton rate must be 3350");
assert.match(configText, /ratePerHour:\s*8000/, "Generator rate must be 8000");
assert.match(configText, /price:\s*85000/, "Basic stage price must be 85000");
assert.match(configText, /filerRate:\s*0\.1\b/, "Filer rate must be 0.10");
assert.match(configText, /nonFilerRate:\s*0\.2\b/, "Non-filer rate must be 0.20");
assert.match(configText, /defaultAppliesTo:\s*"(total|food)"/, "defaultAppliesTo must be total or food");

const totalFiler = compute(true, "total");
assert.equal(totalFiler.foodSubtotal, 1172500);
assert.equal(totalFiler.generatorSubtotal, 40000);
assert.equal(totalFiler.stageSubtotal, 85000);
assert.equal(totalFiler.preTaxTotal, 1297500);
assert.equal(totalFiler.taxAmount, 129750);
assert.equal(totalFiler.grandTotal, 1427250);

const totalNonFiler = compute(false, "total");
assert.equal(totalNonFiler.taxAmount, 259500);
assert.equal(totalNonFiler.grandTotal, 1557000);

const foodFiler = compute(true, "food");
assert.equal(foodFiler.taxAmount, 117250);
assert.equal(foodFiler.grandTotal, 1414750);

const foodNonFiler = compute(false, "food");
assert.equal(foodNonFiler.taxAmount, 234500);
assert.equal(foodNonFiler.grandTotal, 1532000);

console.log("PASS: Quote math verified for all 4 Section 236CB baselines:");
console.log("  Mode=total | Filer    :", totalFiler.grandTotal.toLocaleString("en-PK"), "PKR (Tax:", totalFiler.taxAmount.toLocaleString("en-PK"), ")");
console.log("  Mode=total | Non-Filer:", totalNonFiler.grandTotal.toLocaleString("en-PK"), "PKR (Tax:", totalNonFiler.taxAmount.toLocaleString("en-PK"), ")");
console.log("  Mode=food  | Filer    :", foodFiler.grandTotal.toLocaleString("en-PK"), "PKR (Tax:", foodFiler.taxAmount.toLocaleString("en-PK"), ")");
console.log("  Mode=food  | Non-Filer:", foodNonFiler.grandTotal.toLocaleString("en-PK"), "PKR (Tax:", foodNonFiler.taxAmount.toLocaleString("en-PK"), ")");
