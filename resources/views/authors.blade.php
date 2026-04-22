<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta http-equiv="X-UA-Compatible" content="ie=edge">
    <title>Authors</title>
</head>
<body>
    <h1>Authors</h1>
    <ul>
        <h1>Ini adalah Halaman Authors</h1>
        @foreach ($authors as $author)
            <ul>
                <li>Nama: {{ $author['name'] }}</li>
                <li>File:{{ $author['foto'] }}</li>
                <li>Bio: {{ $author['bio'] }}</li>
            </ul>
            <hr>
        @endforeach
    </ul>
</body>
</html>
