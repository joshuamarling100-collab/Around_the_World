import React, { useEffect, useRef } from "react";

const AirportMap = ({ airport, guess, onGuess }) => {
  const mapRef = useRef(null);
  const airportMarkerRef = useRef(null);
  const guessMarkerRef = useRef(null);
  const lineRef = useRef(null);
  const onGuessRef = useRef(onGuess);

  onGuessRef.current = onGuess;

  useEffect(() => {
    const L = window.L;
    const map = L.map("map").setView([0, 0], 0);
    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png").addTo(map);
    map.on("click", (event) => {
      onGuessRef.current({
        latitude: event.latlng.lat,
        longitude: event.latlng.lng,
      });
    });
    mapRef.current = map;

    return () => {
      map.off();
      map.remove();
      mapRef.current = null;
    };
  }, []);

  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    const L = window.L;

    if (airportMarkerRef.current) {
      airportMarkerRef.current.remove();
      airportMarkerRef.current = null;
    }
    if (guessMarkerRef.current) {
      guessMarkerRef.current.remove();
      guessMarkerRef.current = null;
    }
    if (lineRef.current) {
      lineRef.current.remove();
      lineRef.current = null;
    }

    if (!airport || !guess) return;

    const guessPosition = [guess.latitude, guess.longitude];
    const airportPosition = [airport.latitude_deg, airport.longitude_deg];

    airportMarkerRef.current = L.marker(airportPosition)
      .addTo(map)
      .bindPopup(airport.name)
      .openPopup();
    guessMarkerRef.current = L.marker(guessPosition).addTo(map);
    lineRef.current = L.polyline([guessPosition, airportPosition]).addTo(map);
    map.fitBounds([guessPosition, airportPosition], { padding: [40, 40] });
  }, [airport, guess]);

  return <div id="map" className="map" />;
};

export default AirportMap;
