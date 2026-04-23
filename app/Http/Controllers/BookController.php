<?php

namespace App\Http\Controllers;

use App\Models\Book;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class BookController extends Controller
{
    //Read
    public function index()
    {
        $books = Book::all();

        if ($books->isEmpty()){
            return response()->json([
                "succes" => true,
                "message" => "Resource data not found!"
            ],200);
        }

        return response()->json([
            "success" => true,
            "message"=> "Get all resources",
            "data" => $books
        ],200);
    }

    //Create
    public function store(Request $request){
        //1.Validasi data
        $validator = Validator::make($request->all(),[
            'title' => 'required|string|max:100',
            'description'=> 'required|string',
            'price' => 'required|numeric',
            'stock' => 'required|integer',
            'cover_foto' => 'required|image|mimes:jpeg,png,jpg|max:2048',
            'genre_id' => 'required|exists:genres,id',
            'author_id'=> 'required|exists:authors,id'
        ]);

        //2.Check Validasi Error
        if($validator->fails()){
            return response()->json([
                'success' => true,
                'message' => $validator->errors()
            ],422);
        };

        //3.Upload Image
        $image = $request->file('cover_foto');
        $image->store('books', 'public');

        //4.Insert data
        $book = Book::create([
            'title' => $request->title,
            'description' => $request->description,
            'price' => $request->price,
            'stock' => $request->stock,
            'cover_foto' => $image->hashName(),
            'genre_id' => $request->genre_id,
            'author_id' => $request->author_id

        ]);

        //5.Response
        return response()->json([
            'success' => true,
            'message' => "Resource is successfully created",
            'data' => $book
        ],201);
    }
}
