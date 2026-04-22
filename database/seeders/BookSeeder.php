<?php

namespace Database\Seeders;

use App\Models\Book;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class BookSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        Book::create([
            'title' => 'The Great Gatsby',
            'description' => 'A novel about the American dream.',
            'price' => 10.99,
            'stock' => 100,
            'cover_foto' => 'great_gatsby.jpg'
        ]);
        Book::create([
            'title' => 'Pride and Prejudice',
            'description' => 'A classic romance novel.',
            'price' => 8.99,
            'stock' => 50,
            'cover_foto' => 'pride_and_prejudice.jpg'
        ]);
        Book::create([
            'title' => 'The Hobbit',
            'description' => 'A fantasy adventure novel.',
            'price' => 12.99,
            'stock' => 75,
            'cover_foto' => 'the_hobbit.jpg'
        ]);
        Book::create([
            'title' => 'To Kill a Mockingbird',
            'description' => 'A novel about racial injustice.',
            'price' => 9.99,
            'stock' => 80,
            'cover_foto' => 'to_kill_a_mockingbird.jpg'
        ]);
        Book::create([
            'title' => '1984',
            'description' => 'A dystopian novel about totalitarianism.',
            'price' => 11.99,
            'stock' => 60,
            'cover_foto' => '1984.jpg'
        ]);
    }
}
