<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Genres & Authors</title>
</head>
<body>

    <h1>Ini adalah halaman Genre dari buku</h1>

    @foreach ($genres as $genre)
        <ul>
            <li>Nama: {{ $genre['name'] }}</li>
            <li>Description: {{ $genre['description'] }}</li>
        </ul>
        <hr>
    @endforeach

</body>
</html>
