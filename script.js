function bookHotel(hotelName) {
    alert(
        "Welcome to BookMyStay!\n\n" +
        "You selected: " + hotelName +
        "\n\nYour booking request has been received!"
    );
}

function searchHotels(event) {
    event.preventDefault();

    const destination = document
        .getElementById("destination")
        .value.trim().toLowerCase();

    const checkin = document.getElementById("checkin").value;
    const checkout = document.getElementById("checkout").value;

    const guests = document.getElementById("guests").value;

    if (!destination || !checkin || !checkout) {
        alert("Please complete all search fields.");
        return;
    }

    const startDate = new Date(checkin);
    const endDate = new Date(checkout);

    if (endDate <= startDate) {
        alert("Check-out date must be after check-in date.");
        return;
    }

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (startDate < today) {
        alert("Check-in date cannot be in the past.");
        return;
    }

    const hotels = document.querySelectorAll(".hotel");

    let found = 0;

    hotels.forEach(hotel => {
        const city = hotel.dataset.city.toLowerCase();

        if (city.includes(destination)) {
            hotel.style.display = "block";
            found++;
        } else {
            hotel.style.display = "none";
        }
    });

    if (found > 0) {
        alert(
            found + " hotel(s) found for " +
            destination + "\nGuests: " + guests
        );
    } else {
        alert("Sorry! No hotels found in " + destination);
    }

    document.getElementById("hotels").scrollIntoView({
        behavior: "smooth"
    });
}
let selectedHotelName = "";

function bookHotel(hotelName) {
    selectedHotelName = hotelName;

    document.getElementById("selectedHotel").textContent =
        "Selected Hotel: " + hotelName;

    document.getElementById("booking-section").style.display =
        "block";

    document.getElementById("confirmation").style.display =
        "none";

    document.getElementById("bookingForm").style.display =
        "flex";

    document.getElementById("booking-section").scrollIntoView({
        behavior: "smooth"
    });
}

function confirmBooking(event) {
    event.preventDefault();

    const name = document.getElementById("customerName").value.trim();
    const email = document.getElementById("customerEmail").value.trim();
    const rooms = document.getElementById("rooms").value;

    if (!name || !email || !rooms) {
        alert("Please complete all fields.");
        return;
    }

    const bookingId = "BMS" + Date.now();

    document.getElementById("bookingDetails").textContent =
        "Booking ID: " + bookingId +
        " | Hotel: " + selectedHotelName +
        " | Name: " + name +
        " | Email: " + email +
        " | Rooms: " + rooms;

    document.getElementById("bookingForm").style.display =
        "none";

    document.getElementById("confirmation").style.display =
        "block";
}
