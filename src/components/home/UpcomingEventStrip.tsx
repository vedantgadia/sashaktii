import { Link } from "react-router-dom";
import { ArrowRight, Calendar } from "lucide-react";
import { getUpcomingEvents, formatEventShortDate, formatEventTime } from "@/data/events";

// A slim "next event" strip on the home page. It hides itself when no event is coming up.
export default function UpcomingEventStrip() {
  const [next] = getUpcomingEvents();
  if (!next) return null;

  return (
    <section className="bg-secondary text-secondary-foreground px-4 py-4">
      <Link
        to={`/events#${next.slug}`}
        className="container mx-auto max-w-5xl flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-4 text-center group"
      >
        <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-widest uppercase opacity-90">
          <Calendar className="h-4 w-4" />
          Upcoming event
        </span>
        <span className="font-heading text-lg md:text-xl font-semibold">
          {next.title} · {formatEventShortDate(next)}, {formatEventTime(next)} · {next.venue.area}
        </span>
        <span className="inline-flex items-center gap-1 text-sm font-medium underline-offset-4 group-hover:underline">
          See details <ArrowRight className="h-4 w-4" />
        </span>
      </Link>
    </section>
  );
}
