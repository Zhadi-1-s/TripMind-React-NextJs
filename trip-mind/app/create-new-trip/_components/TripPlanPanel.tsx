"use client";

import { useMemo } from "react";
import { MapPin, Bed, Calendar, DollarSign, Users } from "lucide-react";

export type TripPlan = any;

export default function TripPlanPanel({ plan }: { plan: TripPlan | null }) {
  const tp = useMemo(() => (plan ? plan.trip_plan ?? plan : null), [plan]);

  return (
    <div className="h-[80vh] flex flex-col border rounded-2xl">
      {/* Sticky header */}
      <div className="px-6 py-4 border-b sticky top-0 bg-white z-10">
        <h2 className="text-xl font-semibold">Trip</h2>
        {!tp && (
          <div className="text-sm text-muted-foreground">
            Day-by-day itinerary
          </div>
        )}
      </div>

      {/* Scrollable content */}
      <div className="flex-1 overflow-y-auto p-6 space-y-6">
        {!tp ? (
          <div className="text-sm text-muted-foreground">
            Your itinerary will appear here once ready.
          </div>
        ) : (
          <>
            <Summary tp={tp} />
            <Hotels hotels={tp.hotels ?? []} />
            <Itinerary itinerary={tp.itinerary ?? []} />
          </>
        )}
      </div>
    </div>
  );
}

/* --- subcomponents --- */

function Summary({ tp }: { tp: any }) {
  const { origin, destination, duration_days, budget, group_size, interests } =
    tp;

  return (
    <>
      <div className="flex items-center justify-between">
        <span className="text-sm px-2 py-1 rounded-full bg-muted">
          {interests?.length ? interests.join(" • ") : "General"}
        </span>
      </div>

      <div className="grid grid-cols-2 gap-3 text-sm">
        <div className="flex items-center gap-2">
          <MapPin className="h-4 w-4" />
          <span className="font-medium">{origin}</span>
          <span className="text-muted-foreground">→</span>
          <span className="font-medium">{destination}</span>
        </div>
        <div className="flex items-center gap-2">
          <Calendar className="h-4 w-4" />
          <span>{duration_days} days</span>
        </div>
        <div className="flex items-center gap-2">
          <Users className="h-4 w-4" />
          <span>{group_size}</span>
        </div>
        <div className="flex items-center gap-2">
          <DollarSign className="h-4 w-4" />
          <span>{budget}</span>
        </div>
      </div>
    </>
  );
}

function Hotels({ hotels }: { hotels: any[] }) {
  if (!hotels?.length) return null;
  return (
    <div>
      <div className="font-medium mb-2 flex items-center gap-2">
        <Bed className="h-4 w-4" />
        Stays
      </div>
      <div className="space-y-2">
        {hotels.slice(0, 4).map((h, idx) => (
          <div key={idx} className="p-3 rounded-xl bg-muted/50 text-sm">
            <div className="font-medium">{h.hotel_name}</div>
            {h.hotel_address && (
              <div className="text-muted-foreground">{h.hotel_address}</div>
            )}
            <div className="flex flex-wrap gap-3 text-xs text-muted-foreground mt-1">
              {h.price_per_night && <span>{h.price_per_night}</span>}
              {typeof h.rating === "number" && <span>★ {h.rating}</span>}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function Itinerary({ itinerary }: { itinerary: any[] }) {
  return (
    <div>
      <div className="font-medium mb-2">Day-by-day itinerary</div>
      <div className="space-y-4">
        {itinerary.map((day) => (
          <div key={day.day} className="rounded-xl border p-4">
            <div className="flex items-start justify-between">
              <div className="font-semibold">Day {day.day}</div>
              {day.best_time_to_visit_day && (
                <div className="text-xs px-2 py-1 rounded-full bg-muted">
                  {day.best_time_to_visit_day}
                </div>
              )}
            </div>

            {day.day_plan && (
              <div className="text-sm mt-1 text-muted-foreground">
                {day.day_plan}
              </div>
            )}

            <div className="mt-3 space-y-3">
              {(day.activities ?? []).map((a: any, i: number) => (
                <div
                  key={i}
                  className="text-sm p-3 rounded-lg bg-muted/40 space-y-1"
                >
                  <div className="font-medium">{a.place_name}</div>
                  {a.place_address && (
                    <div className="text-muted-foreground">
                      {a.place_address}
                    </div>
                  )}
                  {a.place_details && (
                    <div className="text-muted-foreground">
                      {a.place_details}
                    </div>
                  )}
                  <div className="flex flex-wrap gap-3 text-xs text-muted-foreground">
                    {a.ticket_pricing && <span>{a.ticket_pricing}</span>}
                    {a.time_travel_each_location && (
                      <span>{a.time_travel_each_location}</span>
                    )}
                    {a.best_time_to_visit && (
                      <span>{a.best_time_to_visit}</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}

        {itinerary.length === 0 && (
          <div className="text-sm text-muted-foreground">
            No activities found.
          </div>
        )}
      </div>
    </div>
  );
}
