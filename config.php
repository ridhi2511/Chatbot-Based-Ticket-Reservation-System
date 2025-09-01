<?php
$host = "localhost";
$user = "root";  // Change if using an online server
$password = "";
$database = "railway_reservation";

$conn = new mysqli($host, $user, $password, $database);

if ($conn->connect_error) {
    die("Database connection failed: " . $conn->connect_error);
}
?>
