<?php  

$nama = 'Faiz';
$nilai = 2;

//ifelse multi kondisi
//nilai > 85 = A
//nilai > 75 = B
if($nilai >= 85 && $nilai <=100) $grade = "A";
else if($nilai >= 75 && $nilai < 85 )$grade = "B";
else if($nilai >= 60 && $nilai < 75)$grade = "C";
else if ($nilai >= 30 && $nilai <60)$grade = "D";
else if ($nilai >= 0 && $nilai <30)$grade = "E";
else$grade = "Tidak valid";


echo "Nama siswa: $nama";
echo "<br/>Nilai: $nilai";
echo "<br/>Grade: $grade";


?>


