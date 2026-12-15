"use client";

import { useEffect, useRef } from "react";
import { useMap } from "../../hooks/useMap";
import { DirectionsData } from "../../utils/models";

export type MapNewRouteProps = {
  directionsData: DirectionsData;
};

export function MapNewRoute(props: MapNewRouteProps) {
  const { directionsData } = props;
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const { map, mapError } = useMap(mapContainerRef);

  useEffect(() => {
    if (!map || !directionsData) {
      return;
    }

    map.removeAllRoutes();
    map.addRouteWithIcons({
      routeId: "1",
      startMarkerOptions: {
        position: directionsData.routes[0].legs[0].start_location,
      },
      endMarkerOptions: {
        position: directionsData.routes[0].legs[0].end_location,
      },
      carMarkerOptions: {
        position: directionsData.routes[0].legs[0].start_location,
      },
    });
  }, [map, directionsData]);

  if (mapError) return <p role="status" className="w-2/3 p-6 text-contrast">{mapError}</p>;
  return <div className="w-2/3 h-full" ref={mapContainerRef} />;
}
