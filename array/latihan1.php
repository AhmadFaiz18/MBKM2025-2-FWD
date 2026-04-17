<?php 

$fruits = ["banana", "apple", "grape", "orange"];

echo '---Cetak value dari array ---';
foreach ($fruits as $fruit){
    echo '<br>Nama buah: ' . $fruit;
}

echo '<br><br>';
echo '---Cetak value dari key ---';
foreach ($fruits as $id => $fruit){
    echo '<br>Key array buah: ' . $id;
}

echo '<br><br>';
echo '---Cetak key dan value dari array ---';
foreach ($fruits as $id => $fruit){
    echo '<br>buah dengan id: ' . $id . ' adalah buah ' . $fruit;
}


?>