import concert1 from "../assets/images/concert1.jpg";
import concert2 from "../assets/images/concert2.jpg";
import theatre from "../assets/images/theatre.jpg";
import sport from "../assets/images/sport.jpg";
import festival from "../assets/images/festival.jpg";
import comedy from "../assets/images/comedy.jpg";
import venue from "../assets/images/venue.jpg";

export function getEventImage(event) {
  const name = (event.name || "").toLowerCase();

  if (name.includes("imagine")) return concert1;
  if (name.includes("coldplay")) return concert2;
  if (name.includes("adele")) return concert1;
  if (name.includes("hamlet")) return theatre;
  if (name.includes("romeo")) return theatre;
  if (name.includes("qarabag")) return sport;
  if (name.includes("festival")) return festival;
  if (name.includes("stand")) return comedy;

  return venue;
}