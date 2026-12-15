const neutralView = { center: { lat: 0, lng: 0 }, zoom: 3 };

export async function getInitialMapView() {
  const geolocation = globalThis.navigator?.geolocation;
  if (!geolocation) return neutralView;

  try {
    const position = await new Promise<GeolocationPosition>((resolve, reject) => {
      geolocation.getCurrentPosition(resolve, reject, {
        enableHighAccuracy: true,
        timeout: 5000,
      });
    });
    const { latitude, longitude } = position.coords;
    return { center: { lat: latitude, lng: longitude }, zoom: 15 };
  } catch {
    return neutralView;
  }
}
