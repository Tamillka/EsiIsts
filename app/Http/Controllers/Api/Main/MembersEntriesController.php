<?php

namespace App\Http\Controllers\Api\Main;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;

use App\Logic\Core\Response;
use App\Logic\Core\DataSource;
use App\Logic\Main\Members;

class MembersEntriesController extends Controller
{
    /**
    * Constructor
    *
    * @return void
    */
    public function __construct()
    {


    }

    /**
    * Search
    *
    * @access public
    * @return json
    */
    public function search(Request $request) {
    //<editor-fold defaultstate="collapsed" desc="search">        
        $lang = app()->getLocale();
        
        $query = Members::getQuery($lang);
        
//        if ($request->has('category_id')) {
//            $query->where('offer_category_id', 'LIKE', '%' . $request->category_id . '%');
//        }
        
        $columns = Members::getColumns($lang);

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
                
        $options = [
            'results_per_page' => 999,
            'order' => [
                'm.created_at' => 'asc',
            ]
        ];        

        $params = DataSource::parseRequest($request);
        $response = DataSource::get($params, $query, $columns, $filters, $formatters, $options);

        foreach($response['rows'] as $index => $row) {
            $response['rows'][$index] = Members::formatResponseData((object)$row, $lang);
        }
        
        return Response::success($response);
    //</editor-fold>
    }

}