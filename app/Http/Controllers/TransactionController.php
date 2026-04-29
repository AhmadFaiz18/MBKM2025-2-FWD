<?php

namespace App\Http\Controllers;

use App\Models\Book;
use App\Models\Transaction;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class TransactionController extends Controller
{
    //index
    public function index()
    {
        $transactions = Transaction::with('user','book')->get();

        if ($transactions->isEmpty()){
            return response()->json([
                "succes" => false,
                "message" => "Resource data not found!"
            ],200);
        }

        return response()->json([
            "success" => true,
            "message"=> "Get all resources",
            "data" => $transactions
        ],200);

    }

    //store
    public function store(Request $request)
    {
        //1. Validasi & cek validator\
        $validator = Validator::make($request->all(),[
            'book_id' => 'required|exists:books,id',
            'quantity' => 'required|integer|min:1'
        ]);

        if ($validator->fails()){
            return response()->json([
                'success' => false,
                'message' => 'Validation error',
                'data' => $validator->errors()

            ],422);
        }

        //2. generate ordernumber -> unique | ORD-0003
        $uniqueCode = "ORD-" . strtoupper(uniqid());

        //3. ambil user yang sedang login & check login
        $user = auth('api')->user();

        if (!$user){
            return response()->json([
                'success' => false,
                'message' => 'Unauthorized'
            ],401);
        }

        //4. mencari data buku dari request
        $book = Book::find($request->book_id);

        //5. Cek stok buku
        if ($book->stock < $request->quantity){
            return response()->json([
                'success' => false,
                'message' => ' stock barang tidak cukup!'
            ],400);
        }

        //6. hitung total harga
        $totalAmount = $book->price  * $request->quantity;

        //7. kurangi stok buku
        $book->stock -= $request->quantity;
        $book->save();

        //8. simpan data transaksi
        $transactions = Transaction::create([
            'order_number' => $uniqueCode,
            'customer_id' => $user->id,
            'book_id' => $request->book_id,
            'total_amount' => $totalAmount
        ]);

        return response()->json([
            'success' => true,
            'message' => 'Transaksi berhasil',
            'data' => $transactions
        ],201);
    }

    //show
    public function show($id)
    {
        $transaction = Transaction::with('user','book')->find($id);

        if (!$transaction){
            return response()->json([
                'success' => false,
                'message' => 'Resource data not found!'
            ],404);
        }

        return response()->json([
            'success' => true,
            'message' => 'Get resource',
            'data' => $transaction
        ],200);
    }

    //update
    public function update(Request $request, $id){
        $transaction = Transaction::find($id);

        if (!$transaction){
            return response()->json([
                'success' => false,
                'message' => 'Resource data not found!'
            ],404);
        }

        $validator = Validator::make($request->all(),[
            'book_id' => 'required|exists:books,id',
            'quantity' => 'required|integer|min:1'
        ]);

        if ($validator->fails()){
            return response()->json([
                'success' => false,
                'message' => 'Validation error',
                'data' => $validator->errors()

            ],422);
        }

        $book = Book::find($request->book_id);

        if ($book->stock < $request->quantity){
            return response()->json([
                'success' => false,
                'message' => 'Stock barang tidak cukup!'
            ],400);
        }

        $totalAmount = $book->price * $request->quantity;

        $book->stock -= $request->quantity;
        $book->save();

        $transaction->update([
            'book_id' => $request->book_id,
            'total_amount' => $totalAmount
        ]);

        return response()->json([
            'success' => true,
            'message' => 'Transaksi berhasil diperbarui',
            'data' => $transaction
        ],200);
    }

    //destroy
    public function destroy($id){
        $transaction = Transaction::find($id);

        if (!$transaction){
            return response()->json([
                'success' => false,
                'message' => 'Resource data not found!'
            ],404);
        }

        $transaction->delete();

        return response()->json([
            'success' => true,
            'message' => 'Transaksi berhasil dihapus'
        ],200);
    }
}
