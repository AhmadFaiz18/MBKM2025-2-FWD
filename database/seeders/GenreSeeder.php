<?php

namespace Database\Seeders;

use App\Models\Genre;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class GenreSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        Genre::create([
            'name' => 'Fiction',
            'description' => 'Cerita fiksi yang tidak nyata. '
        ]);
        Genre::create([
            'name' => 'Romance',
            'description' => 'Cerita romantis yang tidak nyata. '
        ]);
        Genre::create([
            'name' => 'Action',
            'description' => 'Cerita aksi yang penuh dengan peristiwa dramatis. '
        ]);

    }
}
