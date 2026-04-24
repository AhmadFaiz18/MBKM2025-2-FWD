<?php

namespace App\Http\Controllers;

use App\Models\Book;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Facades\Validator;

class BookController extends Controller
{
    //Read
    public function index()
    {
        $books = Book::all();

        if ($books->isEmpty()){
            return response()->json([
                "succes" => false,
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

    //show by id
    public function show(string $id){
        $book = Book::find($id);

        if (!$book){
            return response()->json([
                'success' => false,
                'message' => "Resource data not found!"
            ],404);
        }

        return response()->json([
            'success' => true,
            'message'=> "Get resource data by id",
            'data' => $book
        ],200);
    }

    //update
    public function update(string $id, Request $request){
        //1.Mencari data
        $book = Book::find($id);

        if (!$book){
            return response()->json([
                'success' => false,
                'message' => "Resource data not found!"
            ],404);
        }

        //2.Validasi data
        $validator = Validator::make($request->all(),[
            'title' => 'required|string|max:100',
            'description'=> 'required|string',
            'price' => 'required|numeric',
            'stock' => 'required|integer',
            'cover_foto' => 'nullable|image|mimes:jpeg,png,jpg|max:2048',
            'genre_id' => 'required|exists:genres,id',
            'author_id'=> 'required|exists:authors,id'
        ]);

        if($validator->fails()){
            return response()->json([
                'success' => false,
                'message' => $validator->errors()
            ],422);
        };

        //3.Siapkan data yg ingin di update
        $data = [
            'title' => $request->title,
            'description' => $request->description,
            'price' => $request->price,
            'stock' => $request->stock,
            'genre_id' => $request->genre_id,
            'author_id' => $request->author_id
        ];

        //4.handle image(upload & delete image)
        if ($request->hasFile('cover_foto')){
        $image = $request->file('cover_foto');
        $image->store('books', 'public');

        if ($book->cover_foto){
            Storage::disk('public')->delete('books/'.$book->cover_foto);
        }

        $data['cover_foto'] = $image->hashName();
        }

        //5.Update data baru kedatabase
        $book->update($data);


        //6.Response
        return response()->json([
            'success' => true,
            'message' => "Resource update successfully",
            'data' => $book
        ],200);

    }

    //Delete
    public function destroy(string $id){
        $book = Book::find($id);

          if (!$book){
            return response()->json([
                'success' => false,
                'message' => "Resource data not found!"
            ],404);
        }

        if ($book->cover_foto){
            Storage::disk('public')->delete('books/'.$book->cover_foto);
        }

        $book->delete();

        return response()->json([
            'success' => true,
            'message' => "Resource is successfully deleted"
        ],200);
    }
}


