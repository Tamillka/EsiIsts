<?php

namespace App\Http\Controllers\Api\Main;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Main\Newsletter;

use App\Logic\Core\Response;

use Mail;

class ContactFormController extends Controller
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
    * Method name
    *
    * @access public          
    * @param  int $id - item id    
    * @return string json
    {
        "msg"=>"Method response",        
    }
    */
    public function send(Request $request) {
    //<editor-fold defaultstate="collapsed" desc="send">
        $auth_user = auth()->user();  

        //validation
        $rules = [
            'name' => 'required|string',
            'email' => 'required|email',
            'phone' => 'required|string',
            'message' => 'required|string',
        ];
        $validate = Response::validate($request->all(), $rules);
        if ($validate) return $validate;

        
        try {  
            Mail::send(
                'emails.contact_form',//view
                //view data
                [
                    'name' => $request->name,
                    'phone' => $request->phone,
                    'email' => $request->email,
                    '_message' => $request->message,//message keyword is reserved
                ], 
            function ($message) {

                $message->subject('Contact form');
                $message->from(env('MAIL_FROM_ADDRESS'), env('MAIL_FROM_NAME'));
                $message->to(env('MAIL_TO'));


    //            $message->replyTo($address, $name = null);            
    //            $message->priority($level);
    //            
    //            $message->attach($pathToFile, array $options = []);

            });
// 
            Newsletter::create([
                'name' => $request->name,
                'phone' => $request->phone,
                'email' => $request->email,
                'message' => $request->message,
            ]);
        } catch (\Exception $ex) {

        }    


        $response = [
            'msg' => 'Your message is sent!',              
        ];

        return Response::success($response);          
    //</editor-fold>
    }

}