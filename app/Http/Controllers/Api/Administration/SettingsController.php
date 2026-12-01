<?php

namespace App\Http\Controllers\Api\Administration;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;

use App\Logic\Core\Response;
use App\Logic\Core\Settings;
use App\Logic\Core\Langs;
use App\Models\Core\Lang;

class SettingsController extends Controller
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
    * Actions
    *
    * @access public
    * @return json 
    */
    public function actions(Request $request) {
    //<editor-fold defaultstate="collapsed" desc="actions"> 
        
        $actions = [
                        
            //get_footer_js
            'get_footer_js' => [        
                'rules' => [
                    
                ],
                'action' => function($request)  {
                //<editor-fold defaultstate="collapsed" desc="get_footer_js"> 
                    return Response::success([
                        'footer_js' => Settings::getFooterJs(),
                    ]);  
                //</editor-fold>     
                },
            ],  
                        
            //set_footer_js
            'set_footer_js' => [        
                'rules' => [
                    'footer_js' => 'present|string'
                ],
                'action' => function($request) {
                //<editor-fold defaultstate="collapsed" desc="set_footer_js"> 
                    Settings::set('footer_js', base64_decode($request->footer_js));

                    return Response::success([
                        'msg' => 'Footer js updated!',
                    ]);
                //</editor-fold>     
                },
            ],
                              
                        
              'set_company_requisites' => [        
                'rules' => [
                    'company_name' => 'present|string',
                    'legal_address' => 'present|string',
                    'physical_address' => 'present|string',                        
                    'phone' => 'present|string',
                    'email' => 'present|string',
                    'registration_number' => 'present|string',
                    'vat_number' => 'present|string',
                    'bank_account' => 'present|string',
                    'bank' => 'present|string',
                   
                ],
                'action' => function($request) {
                //<editor-fold defaultstate="collapsed" desc="set_company_requisites"> 
                    Settings::set('company_requisites', 
                    [
                        'company_name' => $request->company_name,
                        'legal_address' => $request->legal_address,                        
                        'physical_address' => $request->physical_address,
                        'phone' => $request->phone,
                        'email' => $request->email,
                        'registration_number' => $request->registration_number,
                        'vat_number' => $request->vat_number,
                        'bank_account' => $request->bank_account,                        
                        'bank' => $request->bank,                        
                    ]);

                    return Response::success([
                        'msg' => 'Izmaiņas ir saglabātas!',
                        'requisites' => Settings::get('company_requisites'),
                    ]);
                //</editor-fold>     
                },
            ],
                        
              //get_company_requisites'
            'get_company_requisites' => [        
                'rules' => [
                    
                ],
                'action' => function($request)  {
                //<editor-fold defaultstate="collapsed" desc="get_sent_email"> 
                    
                    return Response::success([
                        'company_requisites' => Settings::get('company_requisites'),
                    ]);  
                //</editor-fold>     
                },
            ],
            
                        
            //get_sent_email
            'get_sent_email' => [        
                'rules' => [
                    
                ],
                'action' => function($request)  {
                //<editor-fold defaultstate="collapsed" desc="get_sent_email"> 
                    
                    return Response::success([    
                        'sent_email' => Settings::get('sent_email'),
                    ]);  
                //</editor-fold>     
                },
            ],
            
            //set_sent_email
            'set_sent_email' => [        
                'rules' => [
                    'subject_en' => 'required|string',
                    'subject_lv' => 'required|string',
                    'message_en' => 'required|string',
                    'message_lv' => 'required|string',
                ],
                'action' => function($request) {
                //<editor-fold defaultstate="collapsed" desc="set_sent_email"> 
                    
                    $data = [];                    
                    foreach (['en', 'lv'] as $lang) {
                        $data["subject_{$lang}"] = $request->{"subject_{$lang}"};
                        $data["message_{$lang}"] = base64_decode($request->{"message_{$lang}"});
                    }
                    
                    Settings::set('sent_email', $data);
           
                    return Response::success([
                        'msg' => 'Izmaiņas tiek saglabātas!',
                    ]);
                //</editor-fold>     
                },
            ], 

        ];

        return Response::parse($request, $actions);  
    //</editor-fold>             
    }
}