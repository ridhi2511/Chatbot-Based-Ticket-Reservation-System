<?php
include "config.php";

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $user_id = $_POST["user_id"];
    $train_name = $_POST["train_name"];
    $journey_date = $_POST["journey_date"];
    $source = $_POST["source"];
    $destination = $_POST["destination"];
    $seat_number = "S" . rand(1, 100); 

    $query = "INSERT INTO tickets (user_id, train_name, journey_date, source, destination, seat_number) 
              VALUES ('$user_id', '$train_name', '$journey_date', '$source', '$destination', '$seat_number')";

    if ($conn->query($query) === TRUE) {
        echo "Ticket booked successfully! Seat No: $seat_number";
    } else {
        echo "Error: " . $conn->error;
    }
}
?>
