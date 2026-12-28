import { useEffect, useState } from "react";

import { toast } from "sonner";

import { Button } from "@/components/ui/button";

import { useUpdateOperatingHours } from "../hooks/useVendorProfile";

import type { OperatingHour, DayOfWeek } from "../types/vendor.types";

const DAYS: DayOfWeek[] = [
  "MONDAY",

  "TUESDAY",

  "WEDNESDAY",

  "THURSDAY",

  "FRIDAY",

  "SATURDAY",

  "SUNDAY",
];

function getInitialHours(hours: OperatingHour[]): OperatingHour[] {
  return DAYS.map(
    (day) =>
      hours.find((hour) => hour.day === day) ?? {
        day,

        openTime: "09:00",

        closeTime: "21:00",

        isClosed: day === "SUNDAY",
      },
  );
}

interface Props {
  operatingHours: OperatingHour[];
}

export default function OperatingHoursForm({ operatingHours }: Props) {
  const [hours, setHours] = useState(() => getInitialHours(operatingHours));

  const [isDirty, setIsDirty] = useState(false);

  const mutation = useUpdateOperatingHours();

  useEffect(() => {
    if (!isDirty) {
      setHours(getInitialHours(operatingHours));
    }
  }, [operatingHours, isDirty]);

  function updateHour(
    day: DayOfWeek,

    changes: Partial<OperatingHour>,
  ) {
    setHours((previous) =>
      previous.map((hour) =>
        hour.day === day ? { ...hour, ...changes } : hour,
      ),
    );

    setIsDirty(true);
  }

  async function handleSave() {
    const invalid = hours.some(
      (hour) =>
        !hour.isClosed &&
        (!hour.openTime || !hour.closeTime || hour.openTime >= hour.closeTime),
    );

    if (invalid) {
      toast.error("Closing time must be after opening time");

      return;
    }

    try {
      const vendor = await mutation.mutateAsync(hours);

      setHours(getInitialHours(vendor.operatingHours));

      setIsDirty(false);
    } catch {
      // Error handled by mutation hook.
    }
  }

  return (
    <div className="space-y-5 rounded-xl border bg-white p-6">
      <div>
        <h2 className="font-semibold">Operating Hours</h2>

        <p className="mt-1 text-sm text-gray-500">
          Set your weekly business schedule.
        </p>
      </div>

      {hours.map((hour) => (
        <div
          key={hour.day}
          className="flex flex-wrap items-center gap-4 border-b pb-4"
        >
          <span className="w-28 text-sm font-medium capitalize">
            {hour.day.toLowerCase()}
          </span>

          <label className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={!hour.isClosed}
              disabled={mutation.isPending}
              onChange={(event) =>
                updateHour(hour.day, {
                  isClosed: !event.target.checked,
                })
              }
            />
            Open
          </label>

          {!hour.isClosed ? (
            <div className="flex items-center gap-2">
              <input
                type="time"
                aria-label={`${hour.day} opening time`}
                value={hour.openTime}
                disabled={mutation.isPending}
                onChange={(event) =>
                  updateHour(hour.day, {
                    openTime: event.target.value,
                  })
                }
                className="rounded-lg border p-2"
              />

              <span className="text-sm">to</span>

              <input
                type="time"
                aria-label={`${hour.day} closing time`}
                value={hour.closeTime}
                disabled={mutation.isPending}
                onChange={(event) =>
                  updateHour(hour.day, {
                    closeTime: event.target.value,
                  })
                }
                className="rounded-lg border p-2"
              />
            </div>
          ) : (
            <span className="text-sm text-gray-500">Closed</span>
          )}
        </div>
      ))}

      <div className="flex justify-end">
        <Button
          disabled={
            mutation.isPending || (!isDirty && operatingHours.length === 7)
          }
          onClick={handleSave}
        >
          {mutation.isPending ? "Saving..." : "Save Operating Hours"}
        </Button>
      </div>
    </div>
  );
}
