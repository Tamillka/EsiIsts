<?php

namespace App\Http\Controllers\Api\Administration;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Validation\Rules\Enum;

use App\Logic\Core\Response;
use App\Logic\Core\DataSource;
use DB;
use App\Models\Main\Newsletter;

class NewsletterController extends Controller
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
     * Search for members
     *
     * @access public
     * @return json
     */
    public function search(Request $request) {
        $query = DB::connection('main')->table('newsletter as n')
            ->select(
                'n.id', 
                'n.name',
                'n.phone',
                'n.email',
                'n.message',
                'n.created_at', 
                'n.updated_at', 
            );

        $columns = [
            'n.id' => 'id',
            'n.name' => 'name',
            'n.phone' => 'phone',
            'n.email' => 'email',
            'n.message' => 'message',
            'n.created_at' => 'created_at',
            'n.updated_at' => 'updated_at',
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
     * Actions for managing works
     *
     * @access public
     * @return json
     */

}