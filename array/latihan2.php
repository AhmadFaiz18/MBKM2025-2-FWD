<?php 

//satu baris
$fruit = ['nama' => 'banana', 'warna' => 'kuning', 'price' => 5000];



//multi baris
$car = [
    'merk' => 'Toyota',
    'model' => 'Avanza',
    'tahun' => 2020
];

foreach ($fruit as $a => $b){
    echo "$a : $b <br>";
}
echo '<br><br>';

foreach ($car as $x => $y){
    echo "$x : $y <br>";
}



?>