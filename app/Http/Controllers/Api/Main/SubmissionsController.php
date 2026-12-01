<?php

namespace App\Http\Controllers\Api\Main;

use App\Models\Main\Submission;
use App\Logic\Main\Submissions;
use App\Http\Controllers\Controller;
use Illuminate\Http\Request;

use App\Logic\Core\Response;
use App\Logic\Core\DataSource;
use DB;
use App\Logic\Core\Langs;

class SubmissionsController extends Controller
{
    
    public function search(Request $request) {
    //<editor-fold defaultstate="collapsed" desc="search">
        $query = DB::connection('main')->table('submissions as s')
            ->join('offers as o', 'o.offer_id', '=', 'o.id');

        //columns
        $columns = [
            's.id' => 'id',
            's.created_at' => 'created_at',
            's.updated_at' => 'updated_at',
            's.full_name' => 'full_name',
            's.email' => 'email',
            's.phone_number' => 'phone_number',
            's.comment' => 'comment',
            'o.title' => 'title',
        ];

        # ========================================================================#
        #
        #                           Formatters
        #
        # ========================================================================#

        $formatters = [];


        # ========================================================================#
        #
        #                           Filters
        #
        # ========================================================================#

        $filters = [];

        $filters['id'] = function($query, $value) {
            $query->where('s.id', '=', $value);
        };
        
        $langs = Langs::getAll();

        $options = [
            'results_per_page' => 10,
            'order' => [
                's.id' => 'desc',
            ]
        ];

        $params = DataSource::parseRequest($request);
        $response = DataSource::get($params, $query, $columns, $filters, $formatters, $options);

        return Response::success($response);
    //</editor-fold>
    }
    /**
     * Display a listing of the resource.
     */
  
    public function actions(Request $request) {
    //<editor-fold defaultstate="collapsed" desc="actions">

        $actions = [

            'get' => [
                'rules' => [
                    'id' => 'required|integer',
                ],
                'action' => function($request) {
                //<editor-fold defaultstate="collapsed" desc="get">
                    $item = Submission::find($request->id);

                    if (empty($item)) {
                        return Response::error("Submission with id {$request->id} doesn't exist!");
                    }
                    
                    return Response::success([
                        'item' => $item,
                    ]);
                //</editor-fold>
                },
            ],

            'update' => [
                'rules' => [
                    'id' => 'required|integer',
                    'full_name' => 'required|string',
                ],
                'action' => function($request) {
                //<editor-fold defaultstate="collapsed" desc="update">
                    $submission = Submission::find($request->id);

                    if (empty($submission)) {
                        return Response::error("Submission with id {$request->id} doesn't exist!");
                    }
                   
                    $submission->full_name = $request->full_name;
                    $submission->email = $request->email;
                    $submission->phone_number = $request->phone_number;
                    $submission->comment = $request->comment;
                    $submission->offer_id = $request->offer_id;
                    
                    $submission->save();                   

                    return Response::success([
                        'msg' => 'Izmaiņas tiek saglabātas!',
                    ]);
                //</editor-fold>
                },
            ],
                        
               'create' => [
                'rules' => [
                    'full_name' => 'required|string',
                    'email' => 'required|string',
                    'phone_number' => 'required|string',
                    'comment' => 'string',
                    'offer_id' => 'required|integer',
                ],
                'action' => function($request) {
                //<editor-fold defaultstate="collapsed" desc="update">
                 
                   $submission = Submissions::create($request);             

                    return Response::success([
                        'msg' => 'Paldies, pieteikums nosūtīts!',
                    ]);
                //</editor-fold>
                },
            ],

            'delete' => [
                'rules' => [
                    'id' => 'required|integer',
                ],
                'action' => function($request) {
                //<editor-fold defaultstate="collapsed" desc="delete">
                    $submission = Submission::find($request->id);

                    if (empty($submission)) {
                        return Response::error("Submission with id {$request->id} doesn't exist!");
                    }

                    Submissions::delete($submission);

                    return Response::success([
                        'msg' => 'Klient is deleted!',
                    ]);
                //</editor-fold>
                },
            ],  

        ];

        return Response::parse($request, $actions);
    //</editor-fold>
        
        
    }  
    

}