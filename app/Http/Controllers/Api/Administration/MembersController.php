<?php

namespace App\Http\Controllers\Api\Administration;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Validation\Rules\Enum;

use App\Logic\Core\Response;
use App\Logic\Core\DataSource;
use DB;
use App\Models\Core\Member;

class MembersController extends Controller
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
        $query = DB::connection('main')->table('members as m')
            ->select(
                'm.id', 
                'm.name',
                'm.surname',
//                'm.profession',
//                'm.quote', 
                'm.facebook_link',
                'm.instagram_link',
                'm.tiktok_link',
                'm.linkedin_link',
                'm.created_at', 
                'm.updated_at', 
                'm.value',
            );

        $columns = [
            'm.id' => 'id',
            'm.name' => 'name',
            'm.surname' => 'surname',
//            'm.profession' => 'profession',
//            'm.quote' => 'quote',
            'm.facebook_link' => 'facebook_link',
            'm.instagram_link' => 'instagram_link',
            'm.tiktok_link' => 'tiktok_link',
            'm.linkedin_link' => 'linkedin_link',
            'm.created_at' => 'created_at',
            'm.updated_at' => 'updated_at',
            'm.value' => 'value',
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
    public function actions(Request $request) {
        $actions = [
            'get' => [
                'rules' => [
                    'id' => 'required|integer',
                ],
                'action' => function($request) {
                    $member = Member::find($request->id);

                    if (empty($member)) {
                        return Response::error("Lietotājs ar ID {$request->id} neeksistē!");
                    }

                    return Response::success(['member' => $member->toArray()]);
                },
            ],

            // create
            'create' => [
                'rules' => [
                   'name' => 'nullable|string',
                    'surname' => 'nullable|string',
//                    'profession' => 'nullable|string',
//                    'quote' => 'nullable|string',
                    'facebook_link' => 'nullable|string',
                    'instagram_link' => 'nullable|string',
                    'tiktok_link' => 'nullable|string',
                    'linkedin_link' => 'nullable|string',
                    'profession_en' => 'required|string',
                    'profession_lv' => 'required|string',
                    'quote_en' => 'required|string',
                    'quote_lv' => 'required|string',
                    
                ],
                'action' => function($request) {
                    $member = new Member;
                    $member->name = $request->name;
                    $member->surname = $request->surname;
//                    $member->profession = $request->profession;
//                    $member->quote = $request->quote;
                    $member->facebook_link = $request->facebook_link;
                    $member->instagram_link = $request->instagram_link;
                    $member->tiktok_link = $request->tiktok_link;
                    $member->linkedin_link = $request->linkedin_link;
                    
                   $data = [];
                    foreach (['en', 'lv'] as $lang) {
                        $data["profession_{$lang}"] = $request->{"profession_{$lang}"};
                        $data["quote_{$lang}"] = $request->{"quote_{$lang}"};
                    }
                    $member->value = ['value' => $data];
                    
                    $member->save();

                    return Response::success([
                        'id' => $member->id,
                        'msg' => "Komandas dalībnieka ieraksts veiksmīgi izveidots!"
                    ]);
                },
            ],

            // update
            'update' => [
                 'rules' => [
                   'id' => 'required|integer',
                   'name' => 'nullable|string',
                    'surname' => 'nullable|string',
//                    'profession' => 'nullable|string',
//                    'quote' => 'nullable|string',
                    'facebook_link' => 'nullable|string',
                    'instagram_link' => 'nullable|string',
                    'tiktok_link' => 'nullable|string',
                    'linkedin_link' => 'nullable|string',
                     'profession_en' => 'required|string',
                    'profession_lv' => 'required|string',
                    'quote_en' => 'required|string',
                    'quote_lv' => 'required|string',
                    
                ],
                'action' => function($request) {
                //<editor-fold defaultstate="collapsed" desc="update"> 
                    $member = Member::find($request->id);
                    if (empty($member)) {
                        return Response::error("Dalībnieks ar ID {$request->id} neeksistē!");                        
                    }
                    
                    $member->name = $request->name;
                    $member->surname = $request->surname;
//                    $member->profession = $request->profession;
//                    $member->quote = $request->quote;
                    $member->facebook_link = $request->facebook_link;
                    $member->instagram_link = $request->instagram_link;
                    $member->tiktok_link = $request->tiktok_link;
                    $member->linkedin_link = $request->linkedin_link;
                    
                     $data = [];
                    foreach (['en', 'lv'] as $lang) {
                        $data["profession_{$lang}"] = $request->{"profession_{$lang}"};
                        $data["quote_{$lang}"] = $request->{"quote_{$lang}"};
                    }
                    $member->value = ['value' => $data];
                    $member->save();
                    
                    return Response::success([
                        'msg' => "Dalībnieka ieraksts veiksmīgi atjaunināts!",
                        'member' => $member->toArray(),
                    ]);
                //</editor-fold>     
                },
            ],

            // delete
            'delete' => [
                'action' => function($request) {
                    $member = Member::find($request->id);

                    if (empty($member)) {
                        return Response::error("Dalībnieks ar ID {$request->id} neeksistē!");
                    }
                    
//                    \App\Logic\Media\Files::deleteFiles('works', $work->id);

                    $member->delete();

                    return Response::success("Dalībnieka ieraksts veiksmīgi dzēsts!");
                },
            ],
        ];

        return Response::parse($request, $actions);
    }
}