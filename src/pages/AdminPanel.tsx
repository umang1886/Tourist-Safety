// src/pages/AdminPanel.tsx
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import { useSOSStore } from "../store/sosStore";

const AdminPanel = () => {
  const { sosList } = useSOSStore();

  const redIcon = new L.Icon({
    iconUrl: "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-red.png",
    shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.3.1/images/marker-shadow.png",
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowSize: [41, 41],
  });

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Admin Dashboard - SOS Alerts</h1>

      <div className="mb-8" style={{ height: "400px" }}>
        <MapContainer center={[40.7128, -74.006]} zoom={13} style={{ height: "100%" }}>
          <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
          {sosList.map((sos) => (
            <Marker key={sos.id} position={[sos.location.lat, sos.location.lng]} icon={redIcon}>
              <Popup>
                <div>
                  <strong>{sos.name}</strong>
                  <br />
                  Type: {sos.type}
                  <br />
                  Time: {new Date(sos.time).toLocaleString()}
                </div>
              </Popup>
            </Marker>
          ))}
        </MapContainer>
      </div>

      <h2 className="text-xl font-semibold mb-2">SOS Details</h2>
      <table className="w-full border-collapse border border-gray-300">
        <thead>
          <tr>
            <th className="border p-2">Name</th>
            <th className="border p-2">Type</th>
            <th className="border p-2">Latitude</th>
            <th className="border p-2">Longitude</th>
            <th className="border p-2">Time</th>
          </tr>
        </thead>
        <tbody>
          {sosList.map((sos) => (
            <tr key={sos.id}>
              <td className="border p-2">{sos.name}</td>
              <td className="border p-2">{sos.type}</td>
              <td className="border p-2">{sos.location.lat.toFixed(4)}</td>
              <td className="border p-2">{sos.location.lng.toFixed(4)}</td>
              <td className="border p-2">{new Date(sos.time).toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AdminPanel;
