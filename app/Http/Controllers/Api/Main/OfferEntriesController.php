<?php

namespace App\Http\Controllers\Api\Main;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;

use App\Logic\Core\Response;
use App\Logic\Core\DataSource;
use App\Logic\Main\Offer\OfferEntries;

class OfferEntriesController extends Controller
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
        
        $query = OfferEntries::getQuery($lang);
        
        if ($request->has('category_id')) {
            $query->where('offer_category_id', 'LIKE', '%' . $request->category_id . '%');
        }
        
        $columns = OfferEntries::getColumns($lang);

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
                'o.created_at' => 'desc',
            ]
        ];        

        $params = DataSource::parseRequest($request);
        $response = DataSource::get($params, $query, $columns, $filters, $formatters, $options);

        foreach($response['rows'] as $index => $row) {
            $response['rows'][$index] = OfferEntries::formatResponseData((object)$row, $lang);
        }
        
        return Response::success($response);
    //</editor-fold>
    }

}