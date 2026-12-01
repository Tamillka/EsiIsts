<?php

namespace App\Http\Controllers\Api\Administration;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Validation\Rules\Enum;

use App\Logic\Core\Response;
use App\Logic\Core\DataSource;
use DB;
use App\Models\Core\Blog;

class BlogsController extends Controller
{
    /**
     * Constructor
     *
     * @return void
     */
    public function __construct()
    {
        // You can add middleware or other initializations here if needed
    }

    /**
     * Search for blogs
     *
     * @access public
     * @return json
     */
    public function search(Request $request) {
        $query = DB::connection('main')->table('blogs as b')
            ->select(
                'b.id', 
//                'b.name',
//                'b.description',
//                'b.period',
                'b.location',
                'b.created_at', 
                'b.updated_at', 
                'b.value',
            );

        $columns = [
            'b.id' => 'id',
//            'b.name' => 'name',
//            'b.description' => 'description',
//            'b.period' => 'period',
            'b.location' => 'location',
            'b.created_at' => 'created_at',
            'b.updated_at' => 'updated_at',
            'b.value' => 'value',
        ];

        # ========================================================================#
        #
        #                           Filters
        #
        # ========================================================================#

        $filters = [];

        $filters['id'] = function($query, $value) {
            $query->where('m.id', '=', $value);
        };

        $filters['date_from'] = function($query, $value) {
            $query->where('m.created_at', '>=', $value . ' 00:00:00');
        };

        $filters['date_to'] = function($query, $value) {
            $query->where('m.created_at', '<=', $value . ' 23:59:59');
        };

        $options = [
            'results_per_page' => 10,
            'order' => [
                'm.id' => 'desc',
            ]
        ];

        $params = DataSource::parseRequest($request);
        $response = DataSource::get($params, $query, $columns, $filters, [], $options);

        return Response::success($response);
    }

    /**
     * Actions for managing blogs
     *
     * @access public
     * @return json
     */
    public function actions(Request $request) {
        $actions = [
            'get' => [
                'rules' => [
                    'id' => 'required|integer',
                ],
                'action' => function($request) {
                    $blog = Blog::find($request->id);

                    if (empty($blog)) {
                        return Response::error("Blogs ar ID {$request->id} neeksistē!");
                    }

                    return Response::success(['blog' => $blog->toArray()]);
                },
            ],

            // create
            'create' => [
                'rules' => [
//                   'name' => 'nullable|string',
//                    'description' => 'nullable|string',
//                    'period' => 'nullable|string',
                    'location' => 'nullable|string',
                    
                ],
                'action' => function($request) {
                    $blog = new Blog;
//                    $blog->name = $request->name;
//                    $blog->description = $request->description;
//                    $blog->period = $request->period;
                    $blog->location = $request->location;
                    
                    $data = [];
                    foreach (['en', 'lv'] as $lang) {
                        $data["name_{$lang}"] = $request->{"name_{$lang}"};
                        $data["description_{$lang}"] = $request->{"description_{$lang}"};
                        $data["period_{$lang}"] = $request->{"period_{$lang}"};
                    }
                    $blog->value = ['value' => $data];
                    
                    $blog->save();

                    return Response::success([
                        'id' => $blog->id,
                        'msg' => "Bloga ieraksts veiksmīgi izveidots!"
                    ]);
                },
            ],

            // update
            'update' => [
                 'rules' => [
                   'id' => 'required|integer',
//                   'name' => 'nullable|string',
//                   'description' => 'nullable|string',
//                   'period' => 'nullable|string',
                   'location' => 'nullable|string',
                    
                ],
                'action' => function($request) {
                //<editor-fold defaultstate="collapsed" desc="update"> 
                    $blog = Blog::find($request->id);
                    if (empty($blog)) {
                        return Response::error("Blogs ar ID {$request->id} neeksistē!");                        
                    }
                    
//                    $blog->name = $request->name;
//                    $blog->description = $request->description;
//                    $blog->period = $request->period;
                    $blog->location = $request->location;
                    
                    $data = [];
                    foreach (['en', 'lv'] as $lang) {
                        $data["name_{$lang}"] = $request->{"name_{$lang}"};
                        $data["description_{$lang}"] = $request->{"description_{$lang}"};
                        $data["period_{$lang}"] = $request->{"period_{$lang}"};
                    }
                    $blog->value = ['value' => $data];
                    $blog->save();
                    
                    return Response::success([
                        'msg' => "Bloga ieraksts veiksmīgi atjaunināts!",
                        'blog' => $blog->toArray(),
                    ]);
                //</editor-fold>     
                },
            ],

            // delete
            'delete' => [
                'action' => function($request) {
                    $blog = Blog::find($request->id);

                    if (empty($blog)) {
                        return Response::error("Blogs ar ID {$request->id} neeksistē!");
                    }
                    
//                    \App\Logic\Media\Files::deleteFiles('works', $work->id);

                    $blog->delete();

                    return Response::success("Bloga ieraksts veiksmīgi dzēsts!");
                },
            ],
        ];

        return Response::parse($request, $actions);
    }
}