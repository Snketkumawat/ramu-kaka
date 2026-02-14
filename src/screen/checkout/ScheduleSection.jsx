import { Box, Typography, TextField } from "@mui/material";

/*
  🔒 FUTURE OPTION — Disable same-day booking
  const tomorrow = new Date(
    Date.now() + 24 * 60 * 60 * 1000
  )
    .toISOString()
    .split("T")[0];
*/

const TIME_SLOTS = [
  { label: "9–11 AM", start: 9, end: 11 },
  { label: "11–1 PM", start: 11, end: 13 },
  { label: "2–4 PM", start: 14, end: 16 },
  { label: "4–6 PM", start: 16, end: 18 },
];

const BUFFER_MINUTES = 30;

const ScheduleSection = ({
  schedule,
  setSchedule,
  siteVisit,
  setSiteVisit,
}) => {
  const today = new Date().toISOString().split("T")[0];
  const maxDate = new Date(new Date().setFullYear(new Date().getFullYear() + 1))
    .toISOString()
    .split("T")[0];
  const currentYear = new Date().getFullYear();
  const MAX_YEAR = currentYear + 1;

  /* -------------------- DATE CHANGE GUARD -------------------- */
  const handleDateChange = (e) => {
    const selectedDate = e.target.value;
    if (!selectedDate) return;

    const selectedYear = Number(selectedDate.split("-")[0]);

    // year guard
    if (selectedYear > MAX_YEAR) return;
    if (selectedYear < currentYear) return;

    // date guard
    if (selectedDate < today) return;

    setSchedule({ ...schedule, date: selectedDate, slot: "" });
  };

  /* -------------------- SLOT DISABLE LOGIC -------------------- */
  const isSlotExpired = (slot, selectedDate) => {
    if (!selectedDate) return false;

    // Past date → disable
    if (selectedDate < today) return true;

    // Future date → allow all slots
    if (selectedDate > today) return false;

    // Selected date is TODAY → time-based logic
    const now = new Date();

    const slotStart = new Date();
    slotStart.setHours(slot.start, 0, 0, 0);

    const bufferTime = new Date(
      slotStart.getTime() - BUFFER_MINUTES * 60 * 1000,
    );

    // Disable if within buffer window or slot already started
    return now >= bufferTime;
  };

  return (
    <Box sx={{ borderRadius: 2, pt: 0, px: 3 }}>
      <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
        Schedule
      </Typography>

      <Box sx={{ display: "flex", flexDirection: "column", gap: 3, mt: 2 }}>
        {/* Service Date */}
        <TextField
          type="date"
          label="Service Date"
          InputLabelProps={{ shrink: true }}
          value={schedule.date}
          onChange={handleDateChange}
          slotProps={{ min: today, max: maxDate }}
          fullWidth
        />

        {/* Time Slots */}
        <Box>
          <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
            Select Time Slot
          </Typography>

          <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap" }}>
            {TIME_SLOTS.map((slot) => {
              const disabled = isSlotExpired(slot, schedule.date);
              const selected = schedule.slot === slot.label;

              return (
                <Box
                  key={slot.label}
                  onClick={() =>
                    !disabled && setSchedule({ ...schedule, slot: slot.label })
                  }
                  sx={{
                    px: 2.5,
                    py: 1,
                    borderRadius: 2,
                    border: "1px solid",
                    borderColor: selected ? "#2563eb" : "#e2e8f0",
                    backgroundColor: disabled
                      ? "#f1f5f9"
                      : selected
                        ? "#eff6ff"
                        : "#ffffff",
                    color: disabled ? "#94a3b8" : "#0f172a",
                    cursor: disabled ? "not-allowed" : "pointer",
                    fontWeight: 500,
                    opacity: disabled ? 0.6 : 1,
                    pointerEvents: disabled ? "none" : "auto",
                    transition: "all 0.2s ease",
                    "&:hover": !disabled && {
                      backgroundColor: selected ? "#eff6ff" : "#f8fafc",
                    },
                  }}>
                  {slot.label}
                </Box>
              );
            })}
          </Box>
        </Box>

        {/* Site Visit */}
        <Box sx={{ mb: 3 }}>
          <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
            Site Visit & Inspection
          </Typography>

          <Box sx={{ display: "flex", alignItems: "flex-start", gap: 2 }}>
            <input
              type="checkbox"
              checked={siteVisit}
              onChange={(e) => setSiteVisit(e.target.checked)}
              style={{ marginTop: 4 }}
            />
            <Typography fontWeight={500}>
              Require Site Visit / Inspection
            </Typography>
          </Box>

          <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
            A technician will visit your location for inspection before service.
            Additional charges may apply.
          </Typography>
        </Box>
      </Box>
    </Box>
  );
};

export default ScheduleSection;
