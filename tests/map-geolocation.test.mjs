import assert from "node:assert/strict";
import test from "node:test";
import { getInitialMapView } from "../src/hooks/geolocation.ts";

const neutralView = { center: { lat: 0, lng: 0 }, zoom: 3 };

test("NEXT-MAP-01: mapa usa a localização quando o navegador concede acesso", async (t) => {
  const getCurrentPosition = t.mock.fn((success) => {
    success({ coords: { latitude: -12.5, longitude: -38.5 } });
  });
  t.mock.getter(globalThis, "navigator", () => ({ geolocation: { getCurrentPosition } }));

  assert.deepEqual(await getInitialMapView(), {
    center: { lat: -12.5, lng: -38.5 },
    zoom: 15,
  });
  assert.equal(getCurrentPosition.mock.calls[0].arguments[2].timeout, 5000);
});

test("NEXT-MAP-02: permissão negada e timeout mantêm a inicialização do mapa", async (t) => {
  for (const code of [1, 3]) {
    await t.test(`código de geolocalização ${code}`, async (t) => {
      t.mock.getter(globalThis, "navigator", () => ({
        geolocation: { getCurrentPosition: (_, reject) => reject({ code }) },
      }));
      assert.deepEqual(await getInitialMapView(), neutralView);
    });
  }
});

test("NEXT-MAP-03: mapa pode iniciar sem API de geolocalização", async (t) => {
  t.mock.getter(globalThis, "navigator", () => ({}));
  assert.deepEqual(await getInitialMapView(), neutralView);
});
