<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Form Nilai Ujian</title>
</head>
<body>

    <form method="post">
        <label>Nama</label><br>
        <input type="text" name="nama"><br>

        <label>Email</label><br>
        <input type="email" name="email"><br>

        <label>Nilai Ujian</label><br>
        <input type="number" name="nilai"><br><br>

        <input type="submit" name="proses" value="Kirim">
    </form>

    <?php 
    if (isset($_POST['proses'])) {

        $nama = htmlspecialchars($_POST['nama']);
        $email = htmlspecialchars($_POST['email']);
        $nilai = $_POST['nilai'];

        // struktur kendali
        if ($nilai > 70) {
            $keterangan = "Lulus";
        } else {
            $keterangan = "Remedial";
        }

        echo "<h3>Hasil:</h3>";
        echo "Nama: $nama <br>";
        echo "Email: $email <br>";
        echo "Nilai: $nilai <br>";
        echo "Keterangan: $keterangan";
    }
    ?>

</body>
</html>