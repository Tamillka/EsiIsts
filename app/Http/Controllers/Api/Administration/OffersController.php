<?php

namespace App\Http\Controllers\Api\Administration;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Validation\Rules\Enum;
use App\Logic\Core\Langs;
use App\Logic\Core\ContentTranslations;

use App\Logic\Core\Response;
use App\Logic\Core\DataSource;
use DB;
use App\Models\Core\Offer;

use App\Types\Main\ContentTranslations as ContentTranslationsTypes;

class OffersController extends Controller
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
     * Search for offers
     *
     * @access public
     * @return json
     */
    public function search(Request $request) {
        $query = DB::connection('main')->table('offers as o')
            ->join('offers_categories as c', 'o.offer_category_id', '=', 'c.id')
            ->join('members as m', 'o.leader_id', '=', 'm.id')
            ->select(
                'o.id', 
                'o.offer_category_id',
                'o.price',
                'o.start_date',
                'o.end_date',
                'o.location',
                'o.created_at', 
                'o.updated_at',
                DB::raw("CONCAT(m.name, ' ', m.surname) as full_name")
            );

        $columns = [
            'o.id' => 'id',
            'o.offer_category_id' => 'offer_category_id',
            'o.price' => 'price',
            'o.start_date' => 'start_date',
            'o.end_date' => 'end_date',
            'o.location' => 'location',
            'o.created_at' => 'created_at', 
            'o.updated_at' => 'updated_at',
            'offer_lv.title' => 'title',
            'offer_category_lv.title' => 'category_title',
        ];
        
        ContentTranslations::leftJoin($query, ['lv'], 'o.id', ContentTranslationsTypes::offer->value, 'offer_');
        ContentTranslations::leftJoin($query, ['lv'], 'c.id', ContentTranslationsTypes::offer_category->value, 'offer_category_');

        # ========================================================================#
        #
        #                           Filters
        #
        # ========================================================================#

        $filters = [];

        $filters['id'] = function($query, $value) {
            $query->where('o.id', '=', $value);
        };

        $filters['date_from'] = function($query, $value) {
            $query->where('o.created_at', '>=', $value . ' 00:00:00');
        };

        $filters['date_to'] = function($query, $value) {
            $query->where('o.created_at', '<=', $value . ' 23:59:59');
        };

        $options = [
            'results_per_page' => 10,
            'order' => [
                'o.id' => 'desc',
            ]
        ];

        $params = DataSource::parseRequest($request);
        $response = DataSource::get($params, $query, $columns, $filters, [], $options);

        return Response::success($response);
    }

    /**
     * Actions for managing categories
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
                //<editor-fold defaultstate="collapsed" desc="get">
                    $item = Offer::find($request->id);

                    if (empty($item)) {
                        return Response::error("BlogEntry with id {$request->id} doesn't exist!");
                    }

                    $langs = Langs::getAll();
                    $translations = ContentTranslations::get($langs, ContentTranslationsTypes::offer, $item->id);

                    return Response::success([
                        'offer' => $item,
                        'translations' => $translations,
                    ]);
                //</editor-fold>
                },
            ],
                        
            // create
            'create' => [
                'rules' => [
                    'offer_category_id' => 'required|integer',
                    'leader_id' => 'required|integer',
                    'price' => 'nullable|string',
                    'start_date' => 'nullable|string',
                    'end_date' => 'nullable|string',
                    'location' => 'nullable|string',
                ],
                'action' => function($request) {
                    $offer = new Offer;
                    $offer->offer_category_id = $request->offer_category_id;
                    $offer->leader_id = $request->leader_id;
                    $offer->price = $request->price;
                    $offer->start_date = $request->start_date ?: null;
                    $offer->end_date = $request->end_date ?: null;
                    $offer->location = $request->location;
                    $offer->save();
                    
                    $langs = Langs::getAll();

                    foreach($langs as $lang) {
                        $content_translation = ContentTranslations::getContainer(ContentTranslationsTypes::offer, $offer->id, $lang);
                        $content_translation->title = $request[$lang.'_title'];
                        $content_translation->data = [
                            'content' => base64_decode($request[$lang.'_content']),
                            'meta_title' => $request[$lang.'_meta_title'],
                            'meta_description' => $request[$lang.'_meta_description'],
                            'age_limit' => $request[$lang.'_age_limit'],
                        ];
                        $content_translation->save();
                    }
                    
                    $translations = ContentTranslations::get($langs, ContentTranslationsTypes::offer, $offer->id);

                    return Response::success([
                        'id' => $offer->id,
                        'msg' => "Piedāvājuma ieraksts veiksmīgi izveidots!",
                        'translations' => $translations,
                    ]);
                },
            ],

            // update
            'update' => [
                'rules' => [
                    'id' => 'required|integer',
                ],
                'action' => function($request) {
                //<editor-fold defaultstate="collapsed" desc="update"> 
                    $offer = Offer::find($request->id);
                    if (empty($offer)) {
                        return Response::error("Piedāvājums ar ID {$request->id} neeksistē!");                        
                    }
                    
                    $offer->offer_category_id = $request->offer_category_id;
                    $offer->leader_id = $request->leader_id;
                    $offer->price = $request->price;
                    $offer->start_date = $request->start_date ?: null;
                    $offer->end_date = $request->end_date ?: null;
                    $offer->location = $request->location;
                    $offer->save();
                    
                    $langs = Langs::getAll();

                    foreach($langs as $lang) {
                        $content_translation = ContentTranslations::getContainer(ContentTranslationsTypes::offer, $offer->id, $lang);
                        $content_translation->title = $request[$lang.'_title'];
                        $content_translation->data = [
                            'content' => base64_decode($request[$lang.'_content']),
                            'meta_title' => $request[$lang.'_meta_title'],
                            'meta_description' => $request[$lang.'_meta_description'],
                            'age_limit' => $request[$lang.'_age_limit'],
                        ];
                        $content_translation->save();
                    }
                    
                    $translations = ContentTranslations::get($langs, ContentTranslationsTypes::offer, $offer->id);
                    
                    return Response::success([
                        'msg' => "Piedāvājuma ieraksts veiksmīgi atjaunināts!",
                        'offer' => $offer->toArray(),
                        'translations' => $translations,
                    ]);
                //</editor-fold>     
                },
            ],

            // delete
            'delete' => [
                'action' => function($request) {
                    $offer = Offer::find($request->id);

                    if (empty($offer)) {
                        return Response::error("Piedāvājums ar ID {$request->id} neeksistē!");
                    }
                    
                    ContentTranslations::delete(ContentTranslationsTypes::offer, $offer->id);
                    $offer->delete();

                    return Response::success("Piedāvājuma ieraksts veiksmīgi dzēsts!");
                },
            ],
        ];

        return Response::parse($request, $actions);
    }
}