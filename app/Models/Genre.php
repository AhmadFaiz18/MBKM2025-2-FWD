<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Genre extends Model
{
      private $genres = [
        [
            'id' => 1,
            'name' => 'Fiction',
            'description' => 'Cerita fiksi yang tidak nyata'
        ],
        [
            'id' => 2,
            'name' => 'Non-Fiction',
            'description' => 'Cerita berdasarkan fakta'
        ],
        [
            'id' => 3,
            'name' => 'Fantasy',
            'description' => 'Cerita dunia imajinasi'
        ],
        [
            'id' => 4,
            'name' => 'Romance',
            'description' => 'Cerita percintaan'
        ],
        [
            'id' => 5,
            'name' => 'Horror',
            'description' => 'Cerita menegangkan dan menyeramkan'
        ],
    ];

    public function getGenres()
    {
        return $this->genres;
    }
}
