export const clinicAddress = {
  street: "Avenida Othon Luiz Silveira, 260",
  room: "Sala 4 / Interfone 1",
  city: "Jardim Rosa de França, Guarulhos - SP",
};

const mapQuery = encodeURIComponent(
  clinicAddress.street + ", " + clinicAddress.city.replace(" - ", ", "),
);

export const clinicMapUrl =
  "https://www.google.com/maps/search/?api=1&query=" + mapQuery;
export const clinicMapEmbedUrl =
  "https://maps.google.com/maps?q=" + mapQuery + "&output=embed";
export const clinicInstagramUrl = "https://www.instagram.com/lumia_odonto/";
