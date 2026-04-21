<?php

namespace App\Http\Controllers;

use App\Models\Author;
use App\Models\Genre;
use Illuminate\Http\Request;

class GenreController extends Controller
{
    public function index()
    {
        $genreModel = new Genre();
        $genres = $genreModel->getGenres();

        $authorModel = new Author();
        $authors = $authorModel->getAuthors();

        return view('genres', compact('genres', 'authors'));
    }
}
