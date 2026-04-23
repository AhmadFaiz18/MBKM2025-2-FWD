<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

use function Laravel\Prompts\title;

class Book extends Model
{
   protected $fillable = ['title', 'description', 'price', 'stock', 'cover_foto', 'genre_id', 'author_id'];

}
