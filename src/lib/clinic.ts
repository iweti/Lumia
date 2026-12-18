export const dentistProfile = {
  name: "Dra. Gabriele Baraldi",
  credentials: "Cirurgiã-dentista · CRO-SP 183133",
  // Adicione o PNG em public/ e informe o caminho, por exemplo "/dra-gabriele.png".
  portraitSrc: "",
  // Apresentação provisória até a aprovação da biografia pela doutora.
  biography:
    "A Dra. Gabriele Baraldi atende no Jardim Rosa de França, em Guarulhos. A primeira consulta é um momento para contar o que trouxe você ao consultório e conversar sobre sua saúde bucal.\n\nDurante a avaliação, você pode tirar dúvidas sobre os cuidados indicados para o seu caso e entender as etapas do tratamento antes de decidir como seguir.",
};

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
