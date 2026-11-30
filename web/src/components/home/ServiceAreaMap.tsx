"use client";

import dynamic from "next/dynamic";

// Leaflet touches window, so it is loaded in the browser only
const LeafletMap = dynamic(() => import("./LeafletMap"), { ssr: false });

export default function ServiceAreaMap() {
  return <LeafletMap />;
}
