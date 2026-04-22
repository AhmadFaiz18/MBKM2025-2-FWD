<?php

namespace Database\Seeders;

use App\Models\Author;
use Illuminate\Container\Attributes\Auth;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class AuthorSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
       Author::create([
            'name' => 'F. Scott Fitzgerald',
            'bio' => 'F. Scott Fitzgerald was an American novelist and short story writer, widely regarded as one of the greatest American writers of the 20th century.',
            'foto' => 'f_scott_fitzgerald.jpg'
        ]);
        Author::create([
            'name' => 'Jane Austen',
            'bio' => 'Jane Austen was an English novelist known primarily for her six major novels, which interpret, critique and comment upon the British landed gentry at the end of the 18th century.',
            'foto' => 'jane_austen.jpg'
        ]);
        Author::create([
            'name' => 'J.R.R. Tolkien',
            'bio' => 'J.R.R. Tolkien was an English writer, poet, philologist, and academic, best known for his high fantasy works The Hobbit and The Lord of the Rings.',
            'foto' => 'j_r_r_tolkien.jpg'
        ]);
        Author::create([
            'name' => 'Harper Lee',
            'bio' => 'Harper Lee was an American novelist best known for her 1960 novel To Kill a Mockingbird, which won the Pulitzer Prize and has become a classic of modern American literature.',
            'foto' => 'harper_lee.jpg'
        ]);
        Author::create([
            'name' => 'George Orwell',
            'bio' => 'George Orwell was an English novelist, essayist, journalist and critic, whose work is marked by lucid prose, biting social criticism, opposition to totalitarianism, and outspoken support of democratic socialism.',
            'foto' => 'george_orwell.jpg'
        ]);
    }
}
