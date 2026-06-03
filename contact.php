<?php
// Database connection details
$host = "localhost";       // Usually localhost
$dbname = "contact_messages"; // Replace with your database name
$username = "root";   // Replace with your DB username
$password = "";   // Replace with your DB password

try {
    // Connect to the database
    $conn = new PDO("mysql:host=$host;dbname=$dbname;charset=utf8", $username, $password);
    $conn->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);

    // Check if form is submitted
    if ($_SERVER["REQUEST_METHOD"] == "POST") {
        // Get and sanitize form data
        $name = htmlspecialchars(trim($_POST['username']));
        $email = filter_var(trim($_POST['email']), FILTER_SANITIZE_EMAIL);
        $message = htmlspecialchars(trim($_POST['message']));

        // Prepare SQL statement
        $stmt = $conn->prepare("INSERT INTO contact_messages (username, email, message) VALUES (:username, :email, :message)");
        $stmt->bindParam(':username', $name);
        $stmt->bindParam(':email', $email);
        $stmt->bindParam(':message', $message);

        // Execute
        if ($stmt->execute()) {
            echo "Message sent successfully!";
        } else {
            echo "Something went wrong.";
        }
    }
} catch (PDOException $e) {
    echo "Database connection failed: " . $e->getMessage();
}
?>
