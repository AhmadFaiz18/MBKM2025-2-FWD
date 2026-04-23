<?php

namespace App\Http\Controllers;

use App\Models\Author;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class AuthorController extends Controller
{
    //Read
    public function index()
    {
        $authors = Author::all();

        if ($authors->isEmpty()){
            return response()->json([
                "succes" => true,
                "message" => "Resource data not found!"
            ],200);
        }

        return response()->json([
            "success" => true,
            "message"=> "Get all resources",
            "data" => $authors
        ],200);
    }

    //Create
    public function store(Request $request){
        //1.Validasi data
        $validator = Validator::make($request->all(),[
            'name' => 'required|string|max:100',
            'foto' => 'required|image|mimes:jpeg,png,jpg|max:2048',
            'bio'=> 'required|string',
        ]);

        //2.Check Validasi Error
        if($validator->fails()){
            return response()->json([
                'success' => true,
                'message' => $validator->errors()
            ],422);
        };

        //3.Upload Image
        $image = $request->file('foto');
        $image->store('authors', 'public');

        //4.Insert data
        $author = Author::create([
            'name' => $request->name,
            'foto' => $image->hashName(),
            'bio' => $request->bio,
        ]);

        //5.Response
        return response()->json([
            'success' => true,
            'message' => 'Resource created successfully',
            'data' => $author
        ],201);
    }
}
