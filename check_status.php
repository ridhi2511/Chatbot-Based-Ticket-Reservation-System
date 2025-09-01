<?php
include "config.php";

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $user_id = $_POST["user_id"];

    $query = "SELECT * FROM tickets WHERE user_id = '$user_id'";
    $result = $conn->query($query);

    if ($result->num_rows > 0) {
        while ($row = $result->fetch_assoc()) {
            echo "Train: " . $row["train_name"] . ", Date: " . $row["journey_date"] . 
                 ", Seat: " . $row["seat_number"] . ", Status: " . $row["status"] . "<br>";
        }
    } else {
        echo "No tickets found!";
    }
}
?>
