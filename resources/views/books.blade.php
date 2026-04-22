<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta http-equiv="X-UA-Compatible" content="ie=edge">
    <title>Selamat Datang</title>
</head>
<body>
    <h1>Book</h1>
    <p>Selamat Datang di toko Booksales!</p>

    @foreach ($books as $book)
     <ul>
        <li>Judul: {{ $book['title'] }}</li>
        <li>Description: {{ $book['description'] }}</li>
        <li>Price: {{ $book['price'] }}</li>
        <li>Stock: {{ $book['stock'] }}</li>
        <li>Cover Foto: {{ $book['cover_foto'] }}</li>
     </ul>
     <hr>
    @endforeach


</body>
</html>
