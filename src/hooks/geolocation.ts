import { validGps } from "../utils/route-socket-data.ts";

const neutralView = { center: { lat: 0, lng: 0 }, zoom: 3 };

export async function getInitialMapView() {
  try {
    const geolocation = globalThis.navigator?.geolocation;
    if (!geolocation) return neutralView;

    const position = await new Promise<GeolocationPosition>((resolve, reject) => {
      geolocation.getCurrentPosition(resolve, reject, {
        enableHighAccuracy: true,
        timeout: 5000,
      });
    });
    const { latitude, longitude } = position.coords;
    const center = { lat: latitude, lng: longitude };
    return validGps(center) ? { center, zoom: 15 } : neutralView;
  } catch {
    return neutralView;
  }
}
