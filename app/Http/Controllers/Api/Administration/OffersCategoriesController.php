<?php

namespace App\Http\Controllers\Api\Administration;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Validation\Rules\Enum;
use App\Logic\Core\Langs;
use App\Logic\Core\ContentTranslations;
use App\Types\Main\ContentTranslations as ContentTranslationsTypes;

use App\Logic\Core\Response;
use App\Logic\Core\DataSource;
use DB;
use App\Models\Core\OffersCategory;

class OffersCategoriesController extends Controller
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
     * Search for offers categories
     *
     * @access public
     * @return json
     */
    public function search(Request $request) {
        $query = DB::connection('main')->table('offers_categories as oc')
//            ->select(
//                'oc.id', 
//                'oc.created_at', 
//                'oc.updated_at',
//                'oc.value',
//            )
                ;

        $columns = [
            'oc.id' => 'id',
            'oc.created_at' => 'created_at', 
            'oc.updated_at' => 'updated_at',
            'offer_category_lv.title' => 'title',
        ];
        
        ContentTranslations::leftJoin($query, ['lv'], 'oc.id', ContentTranslationsTypes::offer_category->value, 'offer_category_');

        # ========================================================================#
        #
        #                           Filters
        #
        # ========================================================================#

        $filters = [];

        $filters['id'] = function($query, $value) {
            $query->where('oc.id', '=', $value);
        };

        $filters['date_from'] = function($query, $value) {
            $query->where('oc.created_at', '>=', $value . ' 00:00:00');
        };

        $filters['date_to'] = function($query, $value) {
            $query->where('oc.created_at', '<=', $value . ' 23:59:59');
        };

        $options = [
            'results_per_page' => 10,
            'order' => [
                'oc.id' => 'desc',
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
                    $offer_category = OffersCategory::find($request->id);

                    if (empty($offer_category)) {
                        return Response::error("Kategorija ar ID {$request->id} neeksistē!");
                    }
                    
                    $langs = Langs::getAll();
                    $translations = ContentTranslations::get($langs, ContentTranslationsTypes::offer_category, $offer_category->id);

//                    return Response::success(['offer_category' => $offer_category->toArray()]);
                    return Response::success([
                        'offer_category' => $offer_category,
                        'translations' => $translations,
                    ]);
                },
            ],

            // create
            'create' => [
                'rules' => [
//                    'category_name_lv' => 'required|string',
                ],
                'action' => function($request) {
                    $offer_category = new OffersCategory;
                    $offer_category->save();
                    
                    $langs = Langs::getAll();

                    foreach($langs as $lang) {
                        $content_translation = ContentTranslations::getContainer(ContentTranslationsTypes::offer_category, $offer_category->id, $lang);
                        $content_translation->title = $request[$lang.'_title'];
//                        $content_translation->data = [
//                            'content' => base64_decode($request[$lang.'_content']),
//                            'meta_title' => $request[$lang.'_meta_title'],
//                            'meta_description' => $request[$lang.'_meta_description'],
//                            'age_limit' => $request[$lang.'_age_limit'],
//                        ];
                        $content_translation->save();
                    }
                    
                    $translations = ContentTranslations::get($langs, ContentTranslationsTypes::offer_category, $offer_category->id);
                    
                    return Response::success([
                        'id' => $offer_category->id,
                        'msg' => "Kategorijas ieraksts veiksmīgi izveidots!",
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
                    $offer_category = OffersCategory::find($request->id);
                    if (empty($offer_category)) {
                        return Response::error("Kategorija ar ID {$request->id} neeksistē!");                        
                    }
                    $offer_category->save();
                    
                    $langs = Langs::getAll();

                    foreach($langs as $lang) {
                        $content_translation = ContentTranslations::getContainer(ContentTranslationsTypes::offer_category, $offer_category->id, $lang);
                        $content_translation->title = $request[$lang.'_title'];
//                        $content_translation->data = [
//                            'content' => base64_decode($request[$lang.'_content']),
//                            'meta_title' => $request[$lang.'_meta_title'],
//                            'meta_description' => $request[$lang.'_meta_description'],
//                            'age_limit' => $request[$lang.'_age_limit'],
//                        ];
                        $content_translation->save();
                    }
                    
                    $translations = ContentTranslations::get($langs, ContentTranslationsTypes::offer_category, $offer_category->id);
                    
                    return Response::success([
                        'msg' => "Kategorijas ieraksts veiksmīgi atjaunināts!",
                        'offer_category' => $offer_category->toArray(),
                        'translations' => $translations,
                    ]);
                //</editor-fold>     
                },
            ],

            // delete
            'delete' => [
                'action' => function($request) {
                    $offer_category = OffersCategory::find($request->id);

                    if (empty($offer_category)) {
                        return Response::error("Kategorija ar ID {$request->id} neeksistē!");
                    }

                    ContentTranslations::delete(ContentTranslationsTypes::offer_category, $offer_category->id);
                    $offer_category->delete();

                    return Response::success("Kategorijas ieraksts veiksmīgi dzēsts!");
                },
            ],
        ];

        return Response::parse($request, $actions);
    }
}