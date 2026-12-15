import { Loader } from "@googlemaps/js-api-loader";
import { useEffect, useState, type RefObject } from "react";
import { Map } from "../utils/map";
import { getInitialMapView } from "./geolocation";

export function useMap(containerRef: RefObject<HTMLDivElement | null>) {
  const [map, setMap] = useState<Map>();
  const [mapError, setMapError] = useState<string>();

  useEffect(() => {
    let disposed = false;

    (async () => {
      const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;
      if (!apiKey) throw new Error("Chave do Google Maps ausente");
      const loader = new Loader({
        apiKey,
        libraries: ["routes", "geometry", "marker"],
      });
      const [, , , view] = await Promise.all([
        loader.importLibrary("routes"),
        loader.importLibrary("geometry"),
        loader.importLibrary("marker"),
        getInitialMapView(),
      ]);
      const element = containerRef.current;
      if (disposed || !element) return;
      setMap(new Map(element, { mapId: "8e0a97af9386fef", ...view }));
    })().catch(() => {
      if (!disposed) setMapError("Não foi possível carregar o mapa.");
    });

    return () => {
      disposed = true;
    };
  }, [containerRef]);

  return { map, mapError };
}
