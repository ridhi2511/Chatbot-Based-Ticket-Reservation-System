<?php
session_start();

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $userMessage = trim($_POST["message"] ?? '');
    
    // Step 1: User wants to book ticket dynamically
    if (stripos($userMessage, "book") !== false && stripos($userMessage, "ticket") !== false) {
        if (preg_match('/book.*ticket.*from\s+(\w+)\s+to\s+(\w+)/i', $userMessage, $matches)) {
            $_SESSION['source'] = ucfirst(strtolower($matches[1]));
            $_SESSION['destination'] = ucfirst(strtolower($matches[2]));
            $_SESSION['booking_step'] = 'details';
            echo json_encode([
                'status' => 'booking',
                'message' => "Booking from <b>{$_SESSION['source']}</b> to <b>{$_SESSION['destination']}</b>.<br>Please provide your <b>name</b>, <b>age</b>, and <b>gender</b>."
            ]);
        } else {
            echo json_encode([
                'status' => 'error',
                'message' => "Please mention your source and destination like: <b>Book a ticket from Delhi to Jaipur</b>."
            ]);
        }
    }

    // Step 2: Get user details
    elseif (isset($_SESSION['booking_step']) && $_SESSION['booking_step'] === 'details' &&
            preg_match('/^[a-zA-Z]+,\s*\d{1,2},\s*[MFmf]$/', $userMessage)) {
        
        $pnr = rand(1000000000, 9999999999);
        $seat = "C" . rand(1, 10) . "/" . rand(1, 80);
        $from = $_SESSION['source'] ?? "Unknown";
        $to = $_SESSION['destination'] ?? "Unknown";

        unset($_SESSION['booking_step'], $_SESSION['source'], $_SESSION['destination']);

        echo json_encode([
            'status' => 'confirmed',
            'message' => "✅ Confirmed! Ticket from <b>$from</b> to <b>$to</b>.<br>PNR: <b>$pnr</b> | Seat: <b>$seat</b>"
        ]);
    }
    // Check status / cancel
    elseif (stripos($userMessage, "cancel ticket") !== false || stripos($userMessage, "check status") !== false) {
        echo "Okay! Please provide the <b>train name</b>, <b>date</b>, and <b>time</b>.";
    }

    // Fallback
    else {
        echo "Sorry, I didn't understand that. Try saying something";
    }
}
php?>
