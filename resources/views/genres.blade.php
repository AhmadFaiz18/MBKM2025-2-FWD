<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Genres & Authors</title>
</head>
<body>

    <h1>GENRE</h1>

    @foreach ($genres as $genre)
        <ul>
            <li>Nama: {{ $genre['name'] }}</li>
            <li>Description: {{ $genre['description'] }}</li>
        </ul>
    @endforeach

    <h1>AUTHOR</h1>

    @foreach ($authors as $item)
        <ul>
            <li>Nama: {{ $item['name'] }}</li>
            <li>Bio: {{ $item['bio'] }}</li>
            <li>Foto: {{ $item['foto'] }}</li>
        </ul>
    @endforeach

</body>
</html>
