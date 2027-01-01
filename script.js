
document.getElementById("bookingForm").addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("customerName").value.trim();
    const phone = document.getElementById("customerPhone").value.trim();
    const pickup = document.getElementById("pickup").value.trim();
    const destination = document.getElementById("destination").value.trim();
    const date = document.getElementById("travelDate").value;
    const vehicle = document.getElementById("vehicle").value;
    const trip = document.getElementById("tripType").value;
    const message = document.getElementById("message").value.trim();

    if (!/^[0-9+\s()-]{7,18}$/.test(phone)) {
        alert("Please enter a valid contact number.");
        return;
    }

    const enquiry =
        "NEW BOOKING ENQUIRY - AV TOUR'S AND TRAVEL'S\n\n" +
        "Customer Name: " + name + "\n" +
        "Customer Phone: " + phone + "\n" +
        "Pickup Location: " + pickup + "\n" +
        "Destination: " + destination + "\n" +
        "Travel Date: " + date + "\n" +
        "Vehicle: " + vehicle + "\n" +
        "Trip Type: " + trip + "\n" +
        "Additional Requirements: " + (message || "None");

    const whatsappNumber = "918369121774";

    const whatsappLink =
        "https://wa.me/" + whatsappNumber +
        "?text=" + encodeURIComponent(enquiry);

    window.open(whatsappLink, "_blank", "noopener,noreferrer");

});
