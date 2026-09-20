import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import markerIcon2x from "leaflet/dist/images/marker-icon-2x.png";
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";
import "./PropertyMap.css";

// CRA's bundler doesn't resolve Leaflet's default marker image paths
// correctly, so the default pin renders broken/invisible unless we
// point it at the bundled image URLs explicitly.
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: markerIcon2x,
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
});

// Optional by design: a listing without latitude/longitude simply doesn't
// render a map at all, rather than showing a broken or empty one.
const PropertyMap = ({ latitude, longitude, name }) => {
  if (latitude === undefined || latitude === null || longitude === undefined || longitude === null) {
    return null;
  }

  const position = [latitude, longitude];

  return (
    <div className="property-map-wrap">
      <MapContainer
        center={position}
        zoom={15}
        scrollWheelZoom={false}
        style={{ height: "260px", width: "100%", borderRadius: "12px" }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <Marker position={position}>
          {name && <Popup>{name}</Popup>}
        </Marker>
      </MapContainer>
    </div>
  );
};

export default PropertyMap;
