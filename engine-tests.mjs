import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
const html=fs.readFileSync(new URL('./index.html',import.meta.url),'utf8');
vm.runInThisContext(html.match(/<script id="demo-engine">([\s\S]*?)<\/script>/)[1]);
const run=function engineTests(E, assert) {
  const r = [], test = (n, f) => {
    f();
    r.push(n);
  };
  let s = E.initial();
  test("8 Auftr\xE4ge, 28 Produkte, 5 offene Aufma\xDFe", () => {
    assert.equal(s.orders.length, 8);
    assert.equal(s.orders.reduce((a, o) => a + o.qty, 0), 28);
    assert.equal(s.orders.filter((o) => !o.confirmed).length, 5);
    assert.ok(E.valid(s));
  });
  test("Vor \xDCbernahme weder Bedarf noch Termine", () => {
    assert.equal(E.tasks(s).length, 0);
    assert.equal(E.materials(s).reduce((a, m) => a + m.total, 0), 0);
  });
  test("Import nur einmal; zuerst Aufma\xDF, nicht Montage", () => {
    s = E.act(s, "import");
    assert.equal(E.tasks(s).length, 5);
    assert.ok(E.tasks(s).every((t) => t.kind === "Aufma\xDF"));
    assert.throws(() => E.act(s, "import"));
  });
  test("Fester und prognostischer Bedarf sauber getrennt", () => {
    const m = E.materials(s);
    assert.equal(m.find((x) => x.id === "MO-40").firm, 1);
    assert.equal(m.find((x) => x.id === "MO-40").prognosis, 4);
    assert.equal(m.find((x) => x.id === "ST-A").prognosis, 33.81);
  });
  test("Einkaufs-Packmengen und Kosten: 2572 EUR netto (Demo)", () => {
    const m = E.materials(s);
    assert.equal(m.find((x) => x.id === "ST-A").buy, 20);
    assert.equal(m.find((x) => x.id === "ST-B").buy, 30);
    assert.equal(m.reduce((a, x) => a + x.costTotal, 0), 2572);
  });
  test("Jeder Termin entweder einmal geplant oder einmal ungeplant", () => {
    const p = E.plan(s), ids = [...p.routes.flatMap((r) => r.stops.map((t) => t.id)), ...p.unplanned.map((t) => t.id)];
    assert.equal(ids.length, 5);
    assert.equal(new Set(ids).size, 5);
  });
  test("Touren halten Fenster, Schicht, Pause, Puffer und Ladung ein", () => {
    for (const r of E.plan(s).routes) {
      assert.ok(r.finish <= 990 && r.load <= 18);
      for (const t of r.stops) {
        assert.ok(t.begin >= t.start && t.finish <= t.end);
        assert.equal(t.finish - t.serviceEnd, s.buffer);
        assert.ok(!(t.begin < 750 && t.finish > 720));
        assert.ok(!(t.depart < 750 && t.arrival > 720));
      }
      assert.ok(!(r.backDepart < 750 && r.finish > 720));
    }
  });
  test("Unm\xF6gliches Fenster bleibt ungeplant", () => {
    const n = E.clone(s);
    n.orders[0].start = 480;
    n.orders[0].end = 490;
    assert.ok(E.plan(n).unplanned.some((t) => t.id === n.orders[0].id));
  });
  test("Unbekannte Adresse wird nicht erfunden", () => {
    const n = E.clone(s);
    n.orders[0].location = 999;
    assert.ok(E.plan(n).unplanned.some((t) => t.id === n.orders[0].id));
  });
  test("Keine Fertigung oder Beschaffung vor best\xE4tigten Ma\xDFen", () => {
    assert.throws(() => E.act(s, "produce"));
    assert.throws(() => E.act(s, "purchase"));
  });
  test("Aufma\xDF-Sprung wandelt Prognose um, setzt Datum fort", () => {
    s = E.act(s, "measure");
    assert.equal(s.day, "2026-10-15");
    assert.equal(E.tasks(s).length, 0);
    assert.equal(E.materials(s).reduce((a, m) => a + m.prognosis, 0), 0);
  });
  test("Unbekannte/negative Best\xE4nde sind Fehler, nicht null", () => {
    for (const v of [null, -1]) {
      const n = E.clone(s);
      n.stocks["ST-A"] = v;
      assert.ok(E.materials(n).find((x) => x.id === "ST-A").error);
      assert.equal(E.canProduce(n).ok, !1);
      assert.throws(() => E.act(n, "purchase"));
    }
  });
  test("\xDCberbuchte Reservierung und gebrochene St\xFCckmenge gesperrt", () => {
    for (const [id, v] of [["ST-A", 1], ["MO-40", 7.5]]) {
      const n = E.clone(s);
      n.stocks[id] = v;
      assert.ok(E.materials(n).find((x) => x.id === id).error);
    }
  });
  test("Offener Einkauf verhindert Doppelbestellung", () => {
    s = E.act(s, "purchase");
    assert.equal(E.materials(s).reduce((a, m) => a + m.buy, 0), 0);
    assert.throws(() => E.act(s, "purchase"));
  });
  test("Sp\xE4te Lieferung l\xF6st fr\xFChen Engpass und Fertigungssperre nicht", () => {
    assert.ok(E.materials(s).some((m) => m.incoming > 0 && m.timely === 0 && m.rest < 0));
    assert.equal(E.canProduce(s).ok, !1);
    assert.throws(() => E.act(s, "produce"));
  });
  test("Wareneingang erh\xF6ht Lager erst am Lieferdatum", () => {
    const before = s.stocks["ST-A"];
    s = E.act(s, "receive");
    assert.equal(s.stocks["ST-A"], before + 20);
    assert.equal(s.day, "2026-10-25");
    assert.ok(E.canProduce(s).ok);
    assert.throws(() => E.act(s, "receive"));
  });
  test("Fertigung verbraucht Material nur einmal, Fremdreservierung bleibt", () => {
    const b = s.stocks["ST-A"], need = E.materials(s).find((m) => m.id === "ST-A").firm;
    s = E.act(s, "produce");
    assert.equal(s.stocks["ST-A"], E.round(b - need));
    assert.equal(s.day, "2026-10-27");
    assert.ok(E.materials(s).every((m) => m.total === 0 && m.stock >= m.reserved));
    assert.throws(() => E.act(s, "produce"));
  });
  test("Nach Fertigung acht Montageaufgaben", () => {
    const p = E.plan(s);
    assert.equal(p.total, 8);
    assert.equal(p.scheduled + p.unplanned.length, 8);
    assert.ok(E.tasks(s).every((t) => t.kind === "Montage"));
  });
  test("Ung\xFCltige Eingabemengen, Ma\xDFe und Zeitfenster abgewiesen", () => {
    for (const [k, v] of [["qty", 0], ["qty", 1.5], ["width", 0], ["height", 800], ["end", 100]]) {
      const o = E.clone(s.orders[0]);
      o[k] = v;
      assert.ok(E.validate(o));
    }
  });
  test("32 Team-/Puffer-/Geschwindigkeitskombinationen ohne Grenzverletzung", () => {
    for (const teamCount of [1, 2])
      for (const buffer of [5, 10, 15, 20])
        for (const speed of [20, 25, 35, 45]) {
          const n = { ...s, teamCount, buffer, speed }, p = E.plan(n);
          assert.equal(p.scheduled + p.unplanned.length, 8);
          const ids = p.routes.flatMap((r) => r.stops.map((t) => t.id));
          assert.equal(new Set(ids).size, ids.length);
          for (const r of p.routes) {
            assert.ok(r.finish <= 990 && r.load <= 18);
            for (const t of r.stops) {
              assert.ok(t.begin >= t.start && t.finish <= t.end);
              assert.ok(!(t.begin < 750 && t.finish > 720));
              assert.ok(!(t.depart < 750 && t.arrival > 720));
            }
            assert.ok(!(r.backDepart < 750 && r.finish > 720));
          }
        }
  });
  test("Pause und Wochenendwechsel nachvollziehbar", () => {
    assert.equal(E.fit(710, 20), 750);
    assert.equal(E.fit(700, 20), 700);
    assert.equal(E.nextWork("2026-10-16"), "2026-10-19");
  });
  return r;
};
const results=run(globalThis.SW,assert);
console.log(results.length+' Tests bestanden.');
results.forEach(t=>console.log('PASS '+t));
