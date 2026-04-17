<?php 
$fruits = [
    ['name' => 'banana', 'color' => 'yellow', 'price' => 5000],
    ['name' => 'apple', 'color' => 'red', 'price' => 7000],
    ['name' => 'grape', 'color' => 'purple', 'price' => 6000],
    ['name' => 'orange', 'color' => 'orange', 'price' => 4000]
];

echo $fruits[0]['name'] . ':Warna: ' . $fruits[0]['color'] . ' Harga: ' . $fruits[0]['price'] . '<br>'; // Output: banana
echo $fruits[1]['name'] . ':Warna: ' . $fruits[1]['color'] . ' Harga: ' . $fruits[1]['price'] . '<br>'; // Output: apple
echo $fruits[2]['name'] . ':Warna: ' . $fruits[2]['color'] . ' Harga: ' . $fruits[2]['price'] . '<br>'; // Output: grape
echo $fruits[3]['name'] . ':Warna: ' . $fruits[3]['color'] . ' Harga: ' . $fruits[3]['price'] . '<br>'; // Output: orange


echo '<br><br>';

foreach ($fruits as $fruit){
    echo $fruit['name'] . 'Warna: ' . $fruit['color'] . ' Harga: ' . $fruit['price'] . '<br>';
}

?>