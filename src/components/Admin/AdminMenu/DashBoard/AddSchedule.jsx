import React, { useEffect, useState } from "react";
import { authenticatedFetch } from "../../../../api";

const AddSchedule = ({ onCreated }) => {
  const [students, setStudents] = useState([]);
  const [instructors, setInstructors] = useState([]);
  const [form, setForm] = useState({
    student_id: "",
    instructor_id: "",
    date: "",
    aircraft: "",
    destination: "",
    duration: "",
    start_time: "",
    stop_time: "",
  });
  const [loadingPeople, setLoadingPeople] = useState(true);
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState("");
  const [formSuccess, setFormSuccess] = useState("");

  useEffect(() => {
    let active = true;
    Promise.all([
      authenticatedFetch("/students"),
      authenticatedFetch("/instructors"),
    ])
      .then(async ([studentResponse, instructorResponse]) => {
        if (!studentResponse.ok || !instructorResponse.ok) {
          throw new Error("Unable to load students and instructors.");
        }
        const [studentData, instructorData] = await Promise.all([
          studentResponse.json(),
          instructorResponse.json(),
        ]);
        if (active) {
          setStudents(Array.isArray(studentData) ? studentData : []);
          setInstructors(Array.isArray(instructorData) ? instructorData : []);
        }
      })
      .catch((error) => {
        console.error(error);
        if (active) setFormError("Could not load the student and instructor lists. Please refresh.");
      })
      .finally(() => {
        if (active) setLoadingPeople(false);
      });

    return () => { active = false; };
  }, []);

  const updateField = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setFormError("");
    setFormSuccess("");

    if (form.stop_time <= form.start_time) {
      setFormError("The end time must be later than the start time.");
      return;
    }

    setSaving(true);
    try {
      const response = await authenticatedFetch("/flights_schedules", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          time: form.start_time,
        }),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        throw new Error(data.message || data.error || `Request failed (${response.status})`);
      }

      setFormSuccess("Flight schedule created successfully.");
      if (onCreated) onCreated(data);
    } catch (error) {
      setFormError(error.message || "Unable to create this flight schedule.");
    } finally {
      setSaving(false);
    }
  };

  const fieldClass = "w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-800 outline-none transition focus:border-blue-700 focus:ring-2 focus:ring-blue-100";
  const labelClass = "mb-1.5 block text-sm font-semibold text-slate-700";

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <p className="text-sm text-slate-500">
        Assign a student and instructor, then enter the aircraft and training details.
      </p>

      {formError && <div role="alert" className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">{formError}</div>}
      {formSuccess && <div role="status" className="rounded-lg border border-green-200 bg-green-50 p-3 text-sm text-green-700">{formSuccess}</div>}

      {loadingPeople ? (
        <p className="py-4 text-sm text-slate-500">Loading students and instructors...</p>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className={labelClass} htmlFor="schedule-student">Student</label>
            <select id="schedule-student" name="student_id" className={fieldClass} value={form.student_id} onChange={updateField} required>
              <option value="">Select a student</option>
              {students.map((student) => (
                <option key={student.id} value={student.id}>
                  {[student.first_name, student.last_name].filter(Boolean).join(" ") || student.username}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className={labelClass} htmlFor="schedule-instructor">Instructor</label>
            <select id="schedule-instructor" name="instructor_id" className={fieldClass} value={form.instructor_id} onChange={updateField} required>
              <option value="">Select an instructor</option>
              {instructors.map((instructor) => (
                <option key={instructor.id} value={instructor.id}>
                  {[instructor.first_name, instructor.last_name].filter(Boolean).join(" ") || instructor.username}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className={labelClass} htmlFor="schedule-date">Flight date</label>
            <input id="schedule-date" name="date" type="date" className={fieldClass} value={form.date} onChange={updateField} required />
          </div>

          <div>
            <label className={labelClass} htmlFor="schedule-aircraft">Aircraft</label>
            <select id="schedule-aircraft" name="aircraft" className={fieldClass} value={form.aircraft} onChange={updateField} required>
              <option value="">Select aircraft</option>
              <option value="5Y-CCA">5Y-CCA</option>
              <option value="5Y-CCB">5Y-CCB</option>
              <option value="5Y-CCC">5Y-CCC</option>
              <option value="5Y-CCD">5Y-CCD</option>
            </select>
          </div>

          <div className="sm:col-span-2">
            <label className={labelClass} htmlFor="schedule-destination">Destination / training route</label>
            <input id="schedule-destination" name="destination" type="text" placeholder="e.g. Wilson Airport Training Circuit" className={fieldClass} value={form.destination} onChange={updateField} required />
          </div>

          <div>
            <label className={labelClass} htmlFor="schedule-duration">Duration</label>
            <select id="schedule-duration" name="duration" className={fieldClass} value={form.duration} onChange={updateField} required>
              <option value="">Select duration</option>
              <option value="1 hour">1 hour</option>
              <option value="90 minutes">90 minutes</option>
              <option value="2 hours">2 hours</option>
              <option value="3 hours">3 hours</option>
            </select>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className={labelClass} htmlFor="schedule-start">Start time</label>
              <input id="schedule-start" name="start_time" type="time" className={fieldClass} value={form.start_time} onChange={updateField} required />
            </div>
            <div>
              <label className={labelClass} htmlFor="schedule-stop">End time</label>
              <input id="schedule-stop" name="stop_time" type="time" className={fieldClass} value={form.stop_time} onChange={updateField} required />
            </div>
          </div>
        </div>
      )}

      <div className="flex justify-end border-t border-slate-100 pt-4">
        <button
          type="submit"
          disabled={saving || loadingPeople || students.length === 0 || instructors.length === 0}
          className="rounded-lg bg-blue-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {saving ? "Creating schedule..." : "Create flight schedule"}
        </button>
      </div>
    </form>
  );
};

export default AddSchedule;
