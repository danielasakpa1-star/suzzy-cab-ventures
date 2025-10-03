document.getElementById("bookingForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const distance = parseFloat(document.getElementById("distance").value);
  const baseFare = 500; // base fare in Naira
  const perKmRate = 100; // rate per km

  if (isNaN(distance) || distance <= 0) {
    alert("Please enter a valid distance.");
    return;
  }

  const totalFare = baseFare + distance * perKmRate;
  document.getElementById("fareOutput").textContent = `Estimated Fare: ₦${totalFare.toFixed(2)}`;
});
