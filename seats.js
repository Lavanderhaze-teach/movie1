

const params = new URLSearchParams(window.location.search);

const selectedMovie = params.get("movie") || "Movie";

document.getElementById("movieName").innerText = selectedMovie;

const seatContainer = document.getElementById("seatContainer");

let selectedSeats = [];

let bookedSeats = [5, 12, 21, 28];

const ticketPrice = 150;

for (let i = 1; i <= 40; i++) {

    let seat = document.createElement("button");

    seat.innerText = i;
    seat.classList.add("seat");

    if (bookedSeats.includes(i)) {
        seat.classList.add("booked");
        seat.disabled = true;
    }

    seat.onclick = function () {
        selectSeat(i, seat);
    };

    seatContainer.appendChild(seat);
}

function selectSeat(number, element) {

    if (bookedSeats.includes(number)) {
        return;
    }

    if (selectedSeats.includes(number)) {

        selectedSeats = selectedSeats.filter(
            seat => seat !== number
        );

        element.classList.remove("selected");

    } else {

        selectedSeats.push(number);

        element.classList.add("selected");
    }

    updateDetails();
}

function updateDetails() {

    document.getElementById("selectedSeats").innerText =
        "Selected Seats: " +
        (selectedSeats.length ? selectedSeats.join(", ") : "None");

    document.getElementById("ticketCount").innerText =
        "Tickets Selected: " + selectedSeats.length;

    document.getElementById("totalPrice").innerText =
        "Total: ₹" + (selectedSeats.length * ticketPrice);
}

function confirmBooking() {

    if (selectedSeats.length === 0) {
        alert("Please select your seats!");
        return;
    }

    let date = document.getElementById("bookingDate").value;

    let time = document.getElementById("showTime").value;

    if (date === "") {
        alert("Please select a date!");
        return;
    }

    alert(
        "Booking Successful!\n\n" +
        "Movie: " + selectedMovie + "\n" +
        "Date: " + date + "\n" +
        "Time: " + time + "\n" +
        "Seats: " + selectedSeats.join(", ") + "\n" +
        "Tickets: " + selectedSeats.length + "\n" +
        "Total: ₹" + (selectedSeats.length * ticketPrice)
    );
}
