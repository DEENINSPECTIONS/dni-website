export const site = {
  name: "Deen Inspections Pvt. Ltd.",
  short: "DNI",
  url: "https://www.dni.world",
  email: "ceo@dni.world",
  phone: "+91 90618 39753",
  tel: "tel:+919061839753",
  whatsapp: `https://wa.me/919061839753?text=${encodeURIComponent("Hi, Enquiry From DNI website")}`,
  address: {
    street: "Room No. 566, D concepts Arcade, Kizhakkumuri P O, Peringottukara",
    city: "Thrissur",
    postal: "680571",
    region: "Kerala",
    country: "India",
  },
  map: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3923.7862563344693!2d76.12377261479786!3d10.438528992551321!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x9f1d786b1f178d23!2zMTDCsDI2JzE4LjciTiA3NsKwMDcnMzMuNSJF!5e0!3m2!1sen!2sin!4v1675058867899!5m2!1sen!2sin",
};

export const countries = [
  "India", "China", "Vietnam", "Indonesia", "South Korea", "Thailand", "Taiwan", "Japan",
  "Hong Kong", "Laos", "Cambodia", "Philippines", "Malaysia", "Sri Lanka", "Pakistan",
  "Bangladesh", "Turkey", "Egypt",
];

// Flag files in public/flags are named by country code.
export const flagCodes: Record<string, string> = {
  India: "in", China: "cn", Vietnam: "vn", Indonesia: "id", "South Korea": "kr", Thailand: "th", Taiwan: "tw",
  Japan: "jp", "Hong Kong": "hk", Laos: "la", Cambodia: "kh", Philippines: "ph", Malaysia: "my",
  "Sri Lanka": "lk", Pakistan: "pk", Bangladesh: "bd", Turkey: "tr", Egypt: "eg",
};
