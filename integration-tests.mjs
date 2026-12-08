import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
import {parseHTML} from 'linkedom';
const run=function integrationTests(html, assert, parseHTML, vm) {
  const passed = [], test = (n, f) => {
    f();
    passed.push(n);
  }, { window } = parseHTML(html), storage = new Map;
  globalThis.window = window;
  globalThis.document = window.document;
  globalThis.localStorage = { getItem: (k) => storage.get(k) ?? null, setItem: (k, v) => storage.set(k, v) };
  window.confirm = () => !0;
  window.print = () => {};
  const scripts = [...html.matchAll(/<script id="[^"]+">([\s\S]*?)<\/script>/g)].map((m) => m[1]);
  for (const code of scripts)
    vm.runInThisContext(code);
  const app = window.SchattenwerkDemo, { SW: E, SWTransfer: T } = globalThis;
  test("Alle acht Ansichten rendern ohne JavaScript-Fehler", () => {
    for (const t of ["overview", "orders", "tours", "material", "chat", "method", "transfer", "handover"]) {
      app.navigate(t);
      assert.equal(document.querySelectorAll("#view h1").length, 1);
      assert.ok(document.querySelector("#view").innerHTML.length > 1000);
    }
  });
  test("Pr\xE4sentationsbezug unterscheidet P01/P02/P03/P05 und P04 als Unterst\xFCtzung", () => {
    app.navigate("transfer");
    const text = document.querySelector("#view").textContent;
    for (const s of ["P01", "P02", "P03", "P05", "P04", "unter 5 %", "kein Einsparversprechen"])
      assert.ok(text.includes(s));
  });
  test("Neuer Navigationsbutton und Zielverantwortung vorhanden", () => {
    document.querySelector('[data-tab="handover"]').click();
    assert.ok(document.querySelector("#handoverForm"));
    assert.match(document.querySelector(".owner-strip").textContent, /Finanzen/);
  });
  test("Urspr\xFCngliche Import-/Bestands-/Tourenlogik weiterhin bedienbar", () => {
    app.action("import");
    assert.equal(app.state().orders.length, 8);
    assert.equal(E.plan(app.state()).scheduled, 5);
    assert.equal(E.materials(app.state()).reduce((a, m) => a + m.costTotal, 0), 2572);
  });
  let s = app.state();
  const complete = { orderId: s.orders[0].id, date: E.plan(s).date, performed: !0, scope: "Vollst\xE4ndig montiert (synthetisch)", complete: "ja", acceptance: "abgenommen", reference: "DEMO-BELEG-1", defects: "keine", extras: "keine", notes: "Abrechnung pr\xFCft" };
  test("Vollst\xE4ndiger \xDCbergabetext gibt ungefertigten Auftrag nicht frei", () => {
    assert.equal(T.evaluate(s, complete).status, "KLAERUNG_ERFORDERLICH");
  });
  for (const a of ["measure", "purchase", "receive", "produce"])
    app.action(a);
  s = app.state();
  complete.date = E.plan(s).date;
  test("Bestands- und Datumswechsel bleiben korrekt; 7 von 8 Montagebesuchen", () => {
    assert.equal(s.day, "2026-10-27");
    assert.equal(E.plan(s).scheduled, 7);
  });
  test("Vollst\xE4ndiger Demofall wird nur zur menschlichen Pr\xFCfung bereit", () => {
    assert.equal(T.evaluate(s, complete).status, "ZUR_MENSCHLICHEN_PRUEFUNG_BEREIT");
  });
  test("Fehlende Belegreferenz bleibt unvollst\xE4ndig", () => {
    assert.equal(T.evaluate(s, { ...complete, reference: "" }).status, "UNVOLLSTAENDIG");
  });
  test("Vorbehalt/Mangel/offene Extras verhindern positiven Status", () => {
    for (const [k, v] of [["acceptance", "vorbehalt"], ["defects", "vorhanden"], ["extras", "offen"], ["complete", "nein"]])
      assert.equal(T.evaluate(s, { ...complete, [k]: v }).status, "KLAERUNG_ERFORDERLICH");
  });
  test("Keine pauschale Freigabe ohne simuliert durchgef\xFChrte Montage", () => {
    assert.equal(T.evaluate(s, { ...complete, performed: !1 }).ready, !1);
  });
  test("Ung\xFCltiges oder altes Datum wird nicht akzeptiert", () => {
    assert.equal(T.evaluate(s, { ...complete, date: "2026-02-30" }).ready, !1);
    assert.equal(T.evaluate(s, { ...complete, date: "2025-01-01" }).status, "KLAERUNG_ERFORDERLICH");
  });
  test("Kein unbekannter Auftrag im \xDCbergabeentwurf", () => {
    assert.equal(T.evaluate(s, { ...complete, orderId: "UNKNOWN" }).ready, !1);
  });
  test("Beispieldaten-Button f\xFCllt einen vollst\xE4ndigen fiktiven Fall", () => {
    app.navigate("handover");
    document.querySelector('[data-action="handover-fill"]').click();
    assert.equal(document.querySelector('[name="reference"]').value, "DEMO-AB-DEMO-1001");
  });
  test("Echte Submit-Logik speichert \xDCbergabe lokal, ohne Routen zu ver\xE4ndern", () => {
    const before = JSON.stringify(E.plan(app.state())), f = document.querySelector("#handoverForm");
    for (const [k, v] of Object.entries(complete)) {
      const el = f.querySelector('[name="' + k + '"]');
      if (k === "performed")
        el.checked = !0;
      else
        Object.defineProperty(el, "value", { value: String(v), writable: !0, configurable: !0 });
    }
    f.dispatchEvent(new window.Event("submit", { bubbles: !0, cancelable: !0 }));
    assert.equal(app.state().handoverDrafts.length, 1);
    assert.ok(app.state().handoverDrafts[0].result.ready);
    assert.equal(JSON.stringify(E.plan(app.state())), before);
    assert.match(document.querySelector("#view").textContent, /Nichts versendet/);
  });
  test("\xC4nderung desselben Entwurfs ersetzt statt verdoppelt", () => {
    app.action("handover-fill");
    const f = document.querySelector("#handoverForm");
    for (const [k, v] of Object.entries({ ...complete, acceptance: "vorbehalt" })) {
      const el = f.querySelector('[name="' + k + '"]');
      if (k === "performed")
        el.checked = !0;
      else
        Object.defineProperty(el, "value", { value: String(v), writable: !0, configurable: !0 });
    }
    f.dispatchEvent(new window.Event("submit", { bubbles: !0, cancelable: !0 }));
    assert.equal(app.state().handoverDrafts.length, 1);
    assert.equal(app.state().handoverDrafts[0].result.ready, !1);
  });
  test("Keine individuellen Archetypen oder Gehaltslisten im \xF6ffentlichen HTML", () => {
    assert.ok(!/Blockierer \(1\)|Opportunisten \(2\)|Brutto-Monatsverdienst/.test(html));
  });
  test("Keine externen Ressourcen, Netzverbindungen weiterhin gesperrt", () => {
    assert.ok(!/<script[^>]+src=/.test(html));
    assert.ok(!/<link[^>]+href=/.test(html));
    assert.ok(html.includes("connect-src 'none'"));
  });
  test("Reset entfernt gespeicherte \xDCbergabeentw\xFCrfe und Demo\xE4nderungen", () => {
    app.action("reset");
    assert.equal(app.state().handoverDrafts, void 0);
    assert.equal(app.state().imported, !1);
  });
  return passed;
};
const results=run(fs.readFileSync(new URL('./index.html',import.meta.url),'utf8'),assert,parseHTML,vm);
console.log(results.length+' Integrationstests bestanden.');
results.forEach(x=>console.log('PASS '+x));
