import { useParams } from "react-router";
import { findEntry } from "~/previews";
import { All, Home, One } from "~/share/cards";

/** One picture for shared links, for `npm run share` to take. Only there while developing. */
export default function ShareCard() {
	const { id = "" } = useParams();
	const entry = findEntry(id);
	return <div id="card" className="@container fixed top-0 left-0 aspect-[1200/630] w-screen overflow-hidden bg-floor text-ink">{entry ? <One entry={entry} /> : id === "components" ? <All /> : <Home />}</div>;
}
