<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Author extends Model
{
    private $authors = [
        [
            'id' => 1,
            'name' => 'J.K. Rowling',
            'foto' => 'jkrowling.jpg',
            'bio' => 'Penulis Harry Potter yang terkenal di dunia.'
        ],
        [
            'id' => 2,
            'name' => 'George Orwell',
            'foto' => 'orwell.jpg',
            'bio' => 'Penulis novel distopia seperti 1984.'
        ],
        [
            'id' => 3,
            'name' => 'Tere Liye',
            'foto' => 'tere-liye.jpg',
            'bio' => 'Penulis Indonesia dengan banyak novel populer.'
        ],
        [
            'id' => 4,
            'name' => 'Agatha Christie',
            'foto' => 'christie.jpg',
            'bio' => 'Ratu novel misteri dunia.'
        ],
        [
            'id' => 5,
            'name' => 'Stephen King',
            'foto' => 'stephen-king.jpg',
            'bio' => 'Penulis novel horor terkenal.'
        ],
    ];

    public function getAuthors()
    {
        return $this->authors;
    }
}
