<?php

namespace App\Http\Controllers;

use App\Models\Genre;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class GenreController extends Controller
{
    public function index()
    {
        //Read
        $genres = Genre::all();

         if ($genres->isEmpty()){
            return response()->json([
                "succes" => true,
                "message" => "Resource data not found!"
            ],200);
        }

        return response()->json([
            "success" => true,
            "message"=> "Get all resources",
            "data" => $genres
        ],200);
    }

    //Create
    public function store(Request $request){
        //1.Validasi data
        $validator = Validator::make($request->all(),[
            'name' => 'required|string|max:50',
            'description' => 'required|string'
        ]);

        //2.Check Validasi Error
        if($validator->fails()){
            return response()->json([
                'success' => false,
                'message' => $validator->errors()
            ],422);
        }

        //3.Insert data
        $genre = Genre::create([
            'name' => $request->name,
            'description' => $request->description
        ]);

        //4.Response
        return response()->json([
            'success' => true,
            'message' => 'Resource created successfully',
            'data' => $genre
        ],201);
    }
}
