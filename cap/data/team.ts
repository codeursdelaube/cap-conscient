export interface TeamMember {
  name: string;
  role: string;
  image: string;
}

export const team: TeamMember[] = [
  {
    name: "YOVO Komivi Mawudem",
    role: "Président",
    image: "/membres/president.png",
  },
  {
    name: "TOURE-PEGNOUGO Patricia",
    role: "Secrétaire Générale",
    image: "/membres/secretaire_generale.png",
  },
  {
    name: "LOGOSSOU Kossiwa Claire",
    role: "Trésorière",
    image: "/membres/tresoriere.jpeg",
  },
  {
    name: "KUAOVI Ohini",
    role: "Chargé de l'Organisation",
    image: "/membres/charge-organisation.jpeg",
  },
  {
    name: "TAKPA Komitse",
    role: "Chargé de Communication",
    image: "/membres/chargedecom.png",
  },
  {
    name: "AGBANAMA Nassi",
    role: "Conseillère spéciale",
    image: "/membres/agbanama-nassi.jpeg",
  },
  {
    name: "AGBOTO Rosaline",
    role: "Conseillère spéciale adjointe",
    image: "/membres/agboto-rosaline.jpeg",
  },
];
