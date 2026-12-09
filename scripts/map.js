const mapElement = document.getElementById("map");

if (mapElement) {
    // Coordenadas de tu local
    const lat = 0.227064;
    const lng = -78.262703;

    const map = L.map("map").setView([lat, lng], 15);

    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 19,
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
    }).addTo(map);

    L.marker([lat, lng])
        .addTo(map)
        .bindPopup("<strong>Barkline Online Store</strong><br>Otavalo, Ecuador")
        .openPopup();

    // Botón "Get Directions" dentro del mapa
    const DirectionsControl = L.Control.extend({
        options: { position: "bottomright" },

        onAdd: function () {
            const link = L.DomUtil.create("a", "directions-btn");
            link.href = `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`;
            link.target = "_blank";
            link.rel = "noopener";
            link.textContent = "Get Directions";

            // Evita que al hacer clic se mueva o haga zoom en el mapa
            L.DomEvent.disableClickPropagation(link);
            return link;
        }
    });

    map.addControl(new DirectionsControl());
}