const vehicleRates = {
  sedan: { perKm: 12, driver: 300 },
  suv: { perKm: 16, driver: 400 },
  traveller: { perKm: 22, driver: 500 }
};

const form = document.querySelector(".estimator-form");
const output = document.getElementById("estimate-output");

form?.addEventListener("submit", event => {
  event.preventDefault();

  const vehicle = document.getElementById("vehicle").value;
  const distance = Number(document.getElementById("distance").value);
  const toll = Number(document.getElementById("toll").value) || 0;
  const days = Number(document.getElementById("days").value);

  if (!vehicle || !distance || !days) {
    output.innerHTML = `<p>Please complete all required fields.</p>`;
    return;
  }

  const { perKm, driver } = vehicleRates[vehicle];
  const baseFare = perKm * distance;
  const driverAllowance = driver * days;
  const total = baseFare + driverAllowance + toll;

  const formatter = new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR"
  });

  output.innerHTML = `
    <h3>Estimated Trip Cost</h3>
    <p><strong>Base Fare (${distance} km × ₹${perKm}/km):</strong> ${formatter.format(
      baseFare
    )}</p>
    <p><strong>Driver Allowance (${days} day${days > 1 ? "s" : ""} × ₹${driver}/day):</strong> ${formatter.format(
      driverAllowance
    )}</p>
    <p><strong>Toll, Parking & Permits:</strong> ${formatter.format(toll)}</p>
    <hr />
    <p class="estimate-total"><strong>Total Payable:</strong> ${formatter.format(total)}</p>
    <small>Final invoice may vary based on actual usage and toll receipts.</small>
  `;
});
