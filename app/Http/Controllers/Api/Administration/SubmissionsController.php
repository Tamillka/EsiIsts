<?php

namespace App\Http\Controllers\Api\Administration;

use App\Models\Main\Submission;
use App\Logic\Main\Submissions;
use App\Http\Controllers\Controller;
use Illuminate\Http\Request;

use App\Logic\Core\Response;
use App\Logic\Core\DataSource;
use DB;
use App\Logic\Core\Langs;
use App\Logic\Core\ContentTranslations;
use App\Types\Main\ContentTranslations as ContentTranslationsTypes;

class SubmissionsController extends Controller
{
    
    public function search(Request $request) {
    //<editor-fold defaultstate="collapsed" desc="search">
        $query = DB::connection('main')->table('submissions as s')
            ->join('offers as o', 's.offer_id', '=', 'o.id');

        //columns
        $columns = [
            's.id' => 'id',
            's.created_at' => 'created_at',
            's.updated_at' => 'updated_at',
            's.full_name' => 'full_name',
            's.email' => 'email',
            's.phone_number' => 'phone_number',
            's.comment' => 'comment',
            'offer_lv.title' => 'title',
        ];
        
        ContentTranslations::leftJoin($query, ['lv'], 'o.id', ContentTranslationsTypes::offer->value, 'offer_');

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
    

}