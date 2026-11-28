

let selectedMovie = "";

function bookMovie(movieName) {

    function bookMovie(movieName) {
    window.location.href = "seats.html?movie=" + encodeURIComponent(movieName);
}
}

function confirmBooking() {

    if (selectedMovie === "") {
        alert("Please select a movie!");
        return;
    }

    let date = document.getElementById("bookingDate").value;
    let time = document.getElementById("showTime").value;
    let tickets = document.getElementById("ticketCount").value;
    let total = tickets * 150;

    if (date === "") {
        alert("Please select a date!");
        return;
    }

    alert(
        "Booking Successful!\n\n" +
        "Movie: " + selectedMovie + "\n" +
        "Date: " + date + "\n" +
        "Time: " + time + "\n" +
        "Tickets: " + tickets + "\n" +
        "Total: ₹" + total
    );
}
function calculatePrice() {

    let tickets = document.getElementById("ticketCount").value;

    let price = 150;

    let total = tickets * price;

    document.getElementById("totalPrice").innerText = "Total: ₹" + total;

}
 

function selectSeat(seatNumber, seatElement) {

    if (bookedSeats.includes(seatNumber)) {
        return;
    }

    if (selectedSeatsArray.includes(seatNumber)) {

        selectedSeatsArray = selectedSeatsArray.filter(
            seat => seat !== seatNumber
        );

        seatElement.classList.remove("selected");

    } else {

        selectedSeatsArray.push(seatNumber);

        seatElement.classList.add("selected");
    }

    updateSeatDetails();
}
function updateSeatDetails() {

    document.getElementById("selectedSeats").innerText =
        "Selected Seats: " + 
        (selectedSeatsArray.length > 0
            ? selectedSeatsArray.join(", ")
            : "None");

    let total = selectedSeatsArray.length * 150;

    document.getElementById("totalPrice").innerText =
        "Total: ₹" + total;
}
function bookTickets() {
    window.location.href = "seats.html";
}