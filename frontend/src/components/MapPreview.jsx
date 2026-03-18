function MapPreview({ lat, lng }) {
  // Using OpenStreetMap for static map preview
  const mapUrl = `https://www.openstreetmap.org/export/embed.html?bbox=${lng - 0.01},${lat - 0.01},${lng + 0.01},${lat + 0.01}&layer=mapnik&marker=${lat},${lng}`;
  
  return (
    <div className="mt-2">
      <iframe
        width="100%"
        height="200"
        frameBorder="0"
        scrolling="no"
        marginHeight="0"
        marginWidth="0"
        src={mapUrl}
        className="rounded-lg"
      />
      <p className="text-xs text-gray-500 mt-1">
        Coordinates: {lat.toFixed(4)}, {lng.toFixed(4)}
      </p>
    </div>
  )
}

export default MapPreview

