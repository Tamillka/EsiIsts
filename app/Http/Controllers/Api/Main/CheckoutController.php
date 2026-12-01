<?php

namespace App\Http\Controllers\Api\Main;

use App\Http\Controllers\Controller;

use Illuminate\Http\Request;

use App\Logic\Core\Response;
use App\Logic\Main\Checkout;
use App\Logic\Main\Orders;
use App\Logic\Core\Log;
use App\Logic\Main\KlixPayments;

use App\Models\Main\Order;
use App\Models\Main\Numeration;

use App\Types\Main\OrderStatuses;
use App\Types\Main\NumerationTypes;

use Illuminate\Support\Facades\Mail;
use App\Mail\Bill;


use Symfony\Component\Mailer\Exception\TransportExceptionInterface;

class CheckoutController extends Controller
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
    * Success
    *
    * @access public
    * @return json 
    */
    public function success(Request $request) {
    //<editor-fold defaultstate="collapsed" desc="success">
  
        
        $lang = app()->getLocale();
        
        if (!$request->has('session_id')) {
            abort(404);
        }
        
        $order = Order::where('id',$request->session_id)->where('order_status', OrderStatuses::created->value)->first();
        
        
        if (!$order) {
            abort(404);
        }
        $status =  KlixPayments::checkOrderPayment($order);
        
        
        if($status === "paid"){
              return redirect($lang.'/ziedot?showSuccess=true');
        }
        
        
        
    //</editor-fold>             
    }    
    
    public function failure(Request $request) {
    //<editor-fold defaultstate="collapsed" desc="failure">
    $order = $order = Order::where('id', $request->session_id)
    ->whereIn('order_status', [
        OrderStatuses::created->value,
        OrderStatuses::declined->value
    ])
    ->first();
    
     $status =  KlixPayments::checkOrderPayment($order);
        
        $lang = app()->getLocale();
        
        if (!$request->has('session_id')) {
           return redirect($lang.'/ziedot?showSuccess=false');
        }
          
        if (!$order) {
return redirect($lang.'/ziedot?showSuccess=false');
        }
       
        if($status === "declined"){
              return redirect($lang.'/ziedot?showSuccess=false');
        }
        
        
        
    //</editor-fold>             
    }   
    public function actions(Request $request) {
    //<editor-fold defaultstate="collapsed" desc="actions">
//        $auth_user = auth()->user(); 
 $request->merge([
              'amount' => $request->input('amount', 5) ?: 5
          ]);
        $actions = [

            'create' => [        
                'rules' => [
                    'name' => 'required|string|max:150',
                    'surname' => 'required|string|max:150',
                    'email' => 'required|email|max:150',
                    'payment_method' => 'required|string|in:klix,citadele,swedbank,seb',
                    'payment_frequency' => 'required|string|in:monthly,one_time',  
                    'amount' => 'required|integer|min:1|max:10000',
                    'usage_rules' => 'required|bool',
                ],
                'action' => function($request) {
                //<editor-fold defaultstate="collapsed" desc="create"> 
                 
                
            
                    $order = Orders::create($request);
                    
                    $response = Orders::handlePayment($order->payment_method,$order);
//                     Orders::checkMonthlyOrders();
                    
      
                    return Response::success($response);
                //</editor-fold>     
                },
            ], 
            
        ];

        return Response::parse($request, $actions);  
    //</editor-fold>             
    }    

}