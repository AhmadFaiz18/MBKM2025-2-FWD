<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

use function Laravel\Prompts\title;

class Book extends Model
{
    private $books = [
        [
            'title' => 'The Great Gatsby',
            'description' => 'A novel about the American dream and the decadence of the 1920s.',
            'price' => 10.99,
            'stock' => 5,
            'cover_foto' => 'great-gatsby.jpg',
            'genre_id' => 1,
            'author_id' => 1

        ],
        [
            'title' => 'To Kill a Mockingbird',
            'description' => 'A novel about racial injustice in the Deep South.',
            'price' => 12.99,
            'stock' => 3,
            'cover_foto' => 'to-kill-a-mockingbird.jpg',
            'genre_id' => 2,
            'author_id' => 2
        ],
        [
            'title' => '1984',
            'description' => 'A dystopian novel about a totalitarian regime.',
            'price' => 9.99,
            'stock' => 7,
            'cover_foto' => '1984.jpg',
            'genre_id' => 3,
            'author_id' => 3
        ]
    ];

    public function getBooks()
    {
        return $this->books;
    }
}
