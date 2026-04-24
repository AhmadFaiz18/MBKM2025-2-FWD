<?php

namespace App\Http\Controllers;

use App\Models\Author;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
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

    //show by id
    public function show($id){
        $author = Author::find($id);

        if($author){
            return response()->json([
                'success' => true,
                'message' => 'Get resource by id',
                'data' => $author
            ],200);
        }
        return response()->json([
            'success' => false,
            'message' => 'Resource not found'
        ],404);
    }

    //Update
    public function update(Request $request, $id){
        //1.Mencari data
        $author = Author::find($id);
        if(!$author){
            return response()->json([
                'success' => false,
                'message' => 'Resource not found'
            ],404);
        }

        //2.Validasi data
        $validator = Validator::make($request->all(),[
            'name' => 'required|string|max:100',
            'foto' => 'nullable|image|mimes:jpeg,png,jpg|max:2048',
            'bio'=> 'required|string',
        ]);

        //3Siapkan datayg ingin di update
        $data = [
            'name' => $request->name,
            'bio' => $request->bio,
        ];

        //4.Handle image
        if($request->hasFile('foto')){
            $image = $request->file('foto');
            $image->store('authors', 'public');
            $data['foto'] = $image->hashName();

        if($author->foto){
                Storage::disk('public')->delete('authors/'.$author->foto);
            }
        }

        //5.Update data baru kedatabase
        $author->update($data);

        //6.Response
        return response()->json([
            'success' => true,
            'message' => 'Resource updated successfully',
            'data' => $author
        ],200);
    }

    //Delete
    public function destroy($id){
        //1.Mencari data
        $author = Author::find($id);

        if(!$author){
            return response()->json([
                'success' => false,
                'message' => 'Resource not found'
            ],404);
        }
        if($author->foto){
            Storage::disk('public')->delete('authors/'.$author->foto);
        }

        $author->delete();

        return response()->json([
            'success' => true,
            'message' => 'Resource deleted successfully'
        ],200);
    }
}
