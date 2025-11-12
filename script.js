const fareForm = document.getElementById("fare-form");
const fareResult = document.getElementById("fare-result");
const yearSpan = document.getElementById("year");

const VEHICLE_RATES = {
  sedan: { label: "Sedan", rate: 12 },
  suv: { label: "SUV", rate: 16 },
  traveller: { label: "Tempo Traveller", rate: 22 }
};

const DRIVER_ALLOWANCE_PER_DAY = 500;
const MIN_KM_PER_DAY = 250;

if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
}

fareForm?.addEventListener("submit", (event) => {
  event.preventDefault();

  const vehicleType = document.getElementById("vehicle").value;
  const distanceInput = document.getElementById("distance");
  const daysInput = document.getElementById("days");
  const tollInput = document.getElementById("toll");

  const rawDistance = Number(distanceInput.value);
  const rawDays = Number(daysInput.value);
  const tollCharges = Number(tollInput.value) || 0;

  if (!vehicleType || !rawDistance || !rawDays) {
    fareResult.textContent = "Please fill in vehicle type, distance, and days.";
    return;
  }

  const { label, rate } = VEHICLE_RATES[vehicleType];
  const minimumBillableKm = rawDays * MIN_KM_PER_DAY;
  const billableKm = Math.max(rawDistance, minimumBillableKm);
  const kmCharge = billableKm * rate;
  const driverAllowance = rawDays * DRIVER_ALLOWANCE_PER_DAY;
  const grandTotal = kmCharge + driverAllowance + tollCharges;

  fareResult.innerHTML = `
    <div class="fare-summary">
      <h3>${label} Fare Estimate</h3>
      <p><strong>Billable Distance:</strong> ${billableKm.toLocaleString()} km (₹${rate}/km)</p>
      <p><strong>Per km Charges:</strong> ₹${kmCharge.toLocaleString()}</p>
      <p><strong>Driver Allowance:</strong> ₹${driverAllowance.toLocaleString()} (₹${DRIVER_ALLOWANCE_PER_DAY}/day)</p>
      <p><strong>Toll & Parking:</strong> ₹${tollCharges.toLocaleString()}</p>
      <hr />
      <p class="fare-total"><strong>Total Estimate:</strong> ₹${grandTotal.toLocaleString()}</p>
      <p class="fare-note">Final billing will adjust against actual tolls, parking, and interstate permits.</p>
    </div>
  `;
});
