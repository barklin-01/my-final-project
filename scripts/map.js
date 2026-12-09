const mapElement = document.getElementById("map");

if (mapElement) {
    // Coordenadas de Otavalo (cámbialas por tu ubicación exacta)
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
}