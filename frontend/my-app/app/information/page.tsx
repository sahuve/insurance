"use client";

import { useState } from "react";

export default function InformationPage() {
  const [formData, setFormData] = useState({
    patientName: "",
    age: "",
    gender: "",
    insuranceProvider: "",
    policyNumber: "",
    hospital: "",
    physician: "",
    diagnosis: "",
    treatment: "",
    admissionDate: "",
    dischargeDate: "",
    daysStayed: "",
    reasonVisit: "",
    totalBill: "",
    insurancePaid: "",
    patientOwes: "",
    medications: "",
    notes: "",
  });

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  }

  return (
    <main className="min-h-screen px-6 py-16 text-white">
      <div className="max-w-5xl mx-auto">

        <h1 className="text-4xl font-bold mb-3">
          Patient Information
        </h1>

        <p className="text-white/60 mb-10">
          Enter as much information as possible to improve the accuracy of your
          AI financial analysis.
        </p>

        <div className="grid md:grid-cols-2 gap-6">

          <div>
            <label className="block mb-2 text-blue-300">
              Patient Name
            </label>

            <input
              name="patientName"
              value={formData.patientName}
              onChange={handleChange}
              className="w-full rounded-xl bg-white/5 border border-white/10 p-3"
            />
          </div>

          <div>
            <label className="block mb-2 text-blue-300">
              Age
            </label>

            <input
              name="age"
              value={formData.age}
              onChange={handleChange}
              className="w-full rounded-xl bg-white/5 border border-white/10 p-3"
            />
          </div>

          <div>
            <label className="block mb-2 text-blue-300">
              Gender
            </label>

            <input
              name="gender"
              value={formData.gender}
              onChange={handleChange}
              className="w-full rounded-xl bg-white/5 border border-white/10 p-3"
            />
          </div>

          <div>
            <label className="block mb-2 text-blue-300">
              Insurance Provider
            </label>

            <input
              name="insuranceProvider"
              value={formData.insuranceProvider}
              onChange={handleChange}
              className="w-full rounded-xl bg-white/5 border border-white/10 p-3"
            />
          </div>

          <div>
            <label className="block mb-2 text-blue-300">
              Insurance Policy Number
            </label>

            <input
              name="policyNumber"
              value={formData.policyNumber}
              onChange={handleChange}
              className="w-full rounded-xl bg-white/5 border border-white/10 p-3"
            />
          </div>

          <div>
            <label className="block mb-2 text-blue-300">
              Hospital
            </label>

            <input
              name="hospital"
              value={formData.hospital}
              onChange={handleChange}
              className="w-full rounded-xl bg-white/5 border border-white/10 p-3"
            />
          </div>

          <div>
            <label className="block mb-2 text-blue-300">
              Attending Physician
            </label>

            <input
              name="physician"
              value={formData.physician}
              onChange={handleChange}
              className="w-full rounded-xl bg-white/5 border border-white/10 p-3"
            />
          </div>

          <div>
            <label className="block mb-2 text-blue-300">
              Diagnosis
            </label>

            <input
              name="diagnosis"
              value={formData.diagnosis}
              onChange={handleChange}
              className="w-full rounded-xl bg-white/5 border border-white/10 p-3"
            />
          </div>

          <div>
            <label className="block mb-2 text-blue-300">
              Treatment Received
            </label>

            <input
              name="treatment"
              value={formData.treatment}
              onChange={handleChange}
              className="w-full rounded-xl bg-white/5 border border-white/10 p-3"
            />
          </div>

          <div>
            <label className="block mb-2 text-blue-300">
              Reason for Visit
            </label>

            <input
              name="reasonVisit"
              value={formData.reasonVisit}
              onChange={handleChange}
              className="w-full rounded-xl bg-white/5 border border-white/10 p-3"
            />
          </div>

          <div>
            <label className="block mb-2 text-blue-300">
              Admission Date
            </label>

            <input
              type="date"
              name="admissionDate"
              value={formData.admissionDate}
              onChange={handleChange}
              className="w-full rounded-xl bg-white/5 border border-white/10 p-3"
            />
          </div>

          <div>
            <label className="block mb-2 text-blue-300">
              Discharge Date
            </label>

            <input
              type="date"
              name="dischargeDate"
              value={formData.dischargeDate}
              onChange={handleChange}
              className="w-full rounded-xl bg-white/5 border border-white/10 p-3"
            />
          </div>

          <div>
            <label className="block mb-2 text-blue-300">
              Length of Stay (Days)
            </label>

            <input
              name="daysStayed"
              value={formData.daysStayed}
              onChange={handleChange}
              className="w-full rounded-xl bg-white/5 border border-white/10 p-3"
            />
          </div>

          <div>
            <label className="block mb-2 text-blue-300">
              Total Hospital Bill ($)
            </label>

            <input
              name="totalBill"
              value={formData.totalBill}
              onChange={handleChange}
              className="w-full rounded-xl bg-white/5 border border-white/10 p-3"
            />
          </div>

          <div>
            <label className="block mb-2 text-blue-300">
              Insurance Paid ($)
            </label>

            <input
              name="insurancePaid"
              value={formData.insurancePaid}
              onChange={handleChange}
              className="w-full rounded-xl bg-white/5 border border-white/10 p-3"
            />
          </div>

          <div>
            <label className="block mb-2 text-blue-300">
              Remaining Balance ($)
            </label>

            <input
              name="patientOwes"
              value={formData.patientOwes}
              onChange={handleChange}
              className="w-full rounded-xl bg-white/5 border border-white/10 p-3"
            />
          </div>

        </div>

        <div className="mt-8">

          <label className="block mb-2 text-blue-300">
            Medications
          </label>

          <textarea
            name="medications"
            value={formData.medications}
            onChange={handleChange}
            rows={4}
            className="w-full rounded-xl bg-white/5 border border-white/10 p-4"
          />

        </div>

        <div className="mt-8">

          <label className="block mb-2 text-blue-300">
            Additional Notes
          </label>

          <textarea
            name="notes"
            value={formData.notes}
            onChange={handleChange}
            rows={6}
            className="w-full rounded-xl bg-white/5 border border-white/10 p-4"
          />

        </div>

        <button
          className="mt-10 bg-blue-500 hover:bg-blue-600 px-8 py-3 rounded-xl font-semibold shadow-lg shadow-blue-500/20 transition"
        >
          Continue to AI Analysis
        </button>

      </div>
    </main>
  );
}