<?php  
    //variabel 
    $nama = 'Faiz';
    $totalBelanja = 90000;
    $keterangan = '';

    // ifelse

    if ($totalBelanja > 100000){
        $keterangan = "Selamat $nama Anda mendapatkan hadiah"; 
    }else {
        $keterangan = "Terimakasih $nama, sudah berbelanja";
    }

    echo "Nama Pelanggan: $nama";
    echo "<br/>Total Belanja: Rp. $totalBelanja";
    echo "<br/>$keterangan";    

?>