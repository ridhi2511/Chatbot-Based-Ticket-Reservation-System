const chatBox = document.getElementById("chat-box");
const userInput = document.getElementById("user-input");


const trainSchedule = {
    "rjd express": {
        trainName: "RJD Express",
        trainNumber: "12016",
        departure: "16:30",
        arrival: "06:45",
        duration: "14h 15m",
        class: "Sleeper"
    },
    "stbdi express": {
        trainName: "STBDI Express",
        trainNumber: "67890",
        departure: "18:45",
        arrival: "09:00",
        duration: "14h 15m",
        class: "AC 3-Tier"
    },
    "rajdhani express": {
        trainName: "Rajdhani Express",
        trainNumber: "12951",
        departure: "20:00",
        arrival: "06:00",
        duration: "10h 00m",
        class: "AC 1-Tier"
    },
    "shatabdi express": {
        trainName: "STBDI Express",
        trainNumber: "67890",
        departure: "18:45",
        arrival: "09:00",
        duration: "14h 15m",
        class: "AC 3-Tier"
    }
};

let bookingStep = null;
let cancelStep = null;
let statusStep = null;
let collectedTrainNumber = null;
let bookingData = {
    pnr: null,
    trainNumber: null,
    seatNumber: null
};

function appendMessage(sender, text) {
    const messageElem = document.createElement("p");
    messageElem.className = sender;
    messageElem.innerHTML = `<b>${sender === "user" ? "You" : "Bot"}:</b> ${text}`;
    chatBox.appendChild(messageElem);
    chatBox.scrollTop = chatBox.scrollHeight;
}

function sendMessage() {
    const message = userInput.value.trim();
    if (!message) return;

    appendMessage("user", message);
    userInput.value = "";

    const reply = getBotResponse(message);
    appendMessage("bot", reply);
}

function getBotResponse(message) {
    const lower = message.toLowerCase();

    // Step 1: Booking initiation
    if (lower.includes("book") && lower.includes("ticket")) {
        const bookingRegex = /book.*from\s+(\w+)\s+to\s+(\w+).*in\s+([\w\s]+)\s*/i;
        const match = message.match(bookingRegex);

        if (match) {
            const source = match[1].charAt(0).toUpperCase() + match[1].slice(1).toLowerCase();
            const destination = match[2].charAt(0).toUpperCase() + match[2].slice(1).toLowerCase();
            const trainKey = match[3].toLowerCase().trim();

            const train = trainSchedule[trainKey];

            if (train) {
                bookingStep = "details";
                sessionStorage.setItem("source", source);
                sessionStorage.setItem("destination", destination);
                sessionStorage.setItem("trainKey", trainKey);

                return `
                    <div style="line-height: 1.6;">
                        <b>Booking Details:</b><br>
                        From: <b>${source}</b><br>
                        To: <b>${destination}</b><br>
                        Train Name: <b>${train.trainName}</b><br>
                        Train Number: <b>${train.trainNumber}</b><br>
                        Departure: <b>${train.departure}</b><br>
                        Arrival: <b>${train.arrival}</b><br>
                        Duration: <b>${train.duration}</b><br>
                        Class: <b>${train.class}</b><br><br>
                        Please provide your <b>Name</b>, <b>Age</b>, and <b>Gender</b>.
                    </div>
                `;
            } else {
                return "❗ Sorry, I couldn't find that train in my database.";
            }
        }
    }

    // Step 2: Booking confirmation with details
    if (bookingStep === "details") {
        const detailPattern = /^[a-zA-Z]+,\s*\d{1,2},\s*[MFmf]$/;
        if (detailPattern.test(message)) {
            const source = sessionStorage.getItem("source") || "Unknown";
            const destination = sessionStorage.getItem("destination") || "Unknown";
            const pnr = Math.floor(Math.random() * 9000000000) + 1000000000;
            const seat = `C${Math.floor(Math.random() * 10 + 1)}/${Math.floor(Math.random() * 80 + 1)}`;
            bookingStep = null;
            return `✅ Confirmed! Ticket from <b>${source}</b> to <b>${destination}</b>.<br>PNR: <b>${pnr}</b> | Seat: <b>${seat}</b>`;
        } else {
            return "Please enter your details in the format: <b>Name, Age, Gender</b>";
        }
    }

    // Step 1: Cancel ticket
    if (lower.includes("cancel ticket")) {
        cancelStep = "awaitingPNR";
        return "Please provide your <b>PNR number</b> to cancel the ticket.";
    }

    // Step 2: Handle cancellation
    if (cancelStep === "awaitingPNR") {
        const pnrPattern = /^\d{10}$/;
        if (pnrPattern.test(message)) {
            cancelStep = null;
            return "❌ Ticket with PNR <b>" + message + "</b> has been <b>cancelled</b>!";
        } else {
            return "Invalid PNR. Please enter a valid 10-digit PNR number.";
        }
    }

    // Step 1: Start status check
if (lower.includes("check status")) {
    statusStep = "awaitingTrainNumber";
    return "Please provide the <b>train number</b> to check the status.";
}

// Step 2: Capture Train Number
if (statusStep === "awaitingTrainNumber") {
    const trainNumberPattern = /^\d{4,5}$/;
    if (trainNumberPattern.test(message)) {
        collectedTrainNumber = message;
        statusStep = "awaitingPNR";
        return "Thanks! Now, please enter your <b>PNR number</b>.";
    } else {
        return "Invalid train number. Please enter a 4 or 5-digit train number.";
    }
}

// Step 3: Capture PNR and respond with status
if (statusStep === "awaitingPNR") {
    const pnrPattern = /^\d{10}$/; // assuming 10-digit PNR
    if (pnrPattern.test(message)) {
        statusStep = null;
        return `✅ Seat confirmed!<br>
                🎟️ PNR: <b>${message}</b><br>
                🚆 Train No: <b>${collectedTrainNumber}</b><br>
                ⏱️ Status: <b>Train is on time</b>`;
    } else {
        return "Invalid PNR number.";
    }
}

// Fallback
return "Sorry, I didn't understand that.";
}

// Listen for Enter key
userInput.addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
        e.preventDefault();
        sendMessage();
    }
});
