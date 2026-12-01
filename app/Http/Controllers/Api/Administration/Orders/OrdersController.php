<?php

namespace App\Http\Controllers\Api\Administration\Orders;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;

use App\Logic\Core\Response;
use App\Logic\Core\DataSource;
use DB;
use App\Models\Main\Order;
use App\Logic\Core\Langs;
use Dompdf\Dompdf;
use File;
use App\Logic\Main\Orders;


class OrdersController extends Controller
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
     * Print order
     *
     * @access public           
     * @param  int $id - order id 
     * @return pdf
     */
    public function printOrder($id) {
    //<editor-fold defaultstate="collapsed" desc="printOrder">       
        $data = Order::find($id);
        
        if (empty($data)) {
            die('No order with id:'.$id);
        }

//        dd($data);
//        dd($data['contact_data']);
//        dd(Arr::get($data['contact_data'], 'name'));
        
                
        $html = view('pdf.admin_order', $data)->render();
        
        // instantiate and use the dompdf class
        $dompdf = new Dompdf();
        $dompdf->loadHtml($html);
        $dompdf->set_option('chroot', base_path());//to allow local files
        $dompdf->set_option('isRemoteEnabled', true);//show images


        // (Optional) Setup the paper size and orientation
        $dompdf->setPaper('A4', 'portrait');

        // Render the HTML as PDF
        $dompdf->render();
        
        header('Content-type:application/pdf');
        header('Cache-Control: no-cache');
        
        $dompdf->stream('order.pdf', ['Attachment' => false]);
    //</editor-fold>  
    }
    
    /**
    * Open order administration
    *
    * @access public
    * @param  int $id - order id 
    * @return pdf
    */
    public function viewOrder($id) {
    //<editor-fold defaultstate="collapsed" desc="viewOrder"> 
        $order = Order::find($id);
        
        if (empty($order)) {
            die('No order with id: '.$id);
        }
        
        
        $query_params = [];
        $query_params['order'] = RisonFunctions::risonEncode((object)[ 'id' => $order->id ]);
        
        return redirect("administration/orders".UrlHelper::build(['query_params' => $query_params]));         
    //</editor-fold>
    }
    
    /**
    * View pdf file
    *
    * @access public
    * @param  int $id - order id 
    * @return pdf
    */
    public function invoiceViewPDF($id) {
    //<editor-fold defaultstate="collapsed" desc="invoiceViewPDF">    
        header("Cache-Control: no-store, no-cache, must-revalidate, max-age=0");
        header("Cache-Control: post-check=0, pre-check=0", false);
        header("Pragma: no-cache");
        $order = Order::find($id); 
        if (empty($order)) {
            die('No order with id: '.$id);
        }
           
        $file = storage_path('invoices/'.$order->id.'.pdf');
        
        dd($file);
        
        if (!File::exists($file)) {
            die('PDF file doesn\'t exist!');
        }
        
       
        header('Content-type:application/pdf');
        $contents = File::get($file);
        
        echo $contents;        
    //</editor-fold>
    }
    
        /**
    * View pdf file
    *
    * @access public
    * @param  int $id - order id 
    * @return pdf
    */
    public function advanceViewPDF($id) {
    //<editor-fold defaultstate="collapsed" desc="viewPDF">    
        $order = Order::find($id);
        
        if (empty($order)) {
            die('No order with id: '.$id);
        }
                
        $file = storage_path('advance/'.$order->advance_invoice_number.'.pdf');
        
        if (!File::exists($file)) {
            die('PDF file doesn\'t exist!');
        }
        
        header('Content-type:application/pdf');
        $contents = File::get($file);
        
        echo $contents;        
    //</editor-fold>
    }

    /**
    * Search
    *
    * @access public
    * @return json
    */
    public function search(Request $request) {
    //<editor-fold defaultstate="collapsed" desc="search">
        $query = DB::connection('main')->table('orders as r');

        //columns
        $columns = [
            'r.id' => 'id',
            'r.created_at' => 'created_at',
            'r.updated_at' => 'updated_at',
            'r.order_status' => 'order_status',
            'r.contact_data' => 'contact_data',
            'r.payment_method' => 'payment_method',
            'r.order_number' => 'order_number',
//            'r.shipping' => 'shipping_cost',
            'r.total' => 'total',
        ];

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
            $query->where('r.id', '=', $value);
        };
        
        $langs = Langs::getAll();

        $options = [
            'results_per_page' => 10,
            'order' => [
                'r.id' => 'desc',
            ]
        ];

        $params = DataSource::parseRequest($request);
        $response = DataSource::get($params, $query, $columns, $filters, $formatters, $options);

        return Response::success($response);
    //</editor-fold>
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

            'get' => [
                'rules' => [
                    'id' => 'required|integer',
                ],
                'action' => function($request) {
                //<editor-fold defaultstate="collapsed" desc="get">
                    $item = Order::find($request->id);

                    if (empty($item)) {
                        return Response::error("Item with id {$request->id} doesn't exist!");
                    }
                    
                    return Response::success([
                        'item' => $item,
                    ]);
                //</editor-fold>
                },
            ],

            'update' => [
                'rules' => [
                    'id' => 'required|integer',
                    'order_status' => 'required|string',
                ],
                'action' => function($request) {
                //<editor-fold defaultstate="collapsed" desc="update">
                    $order = Order::find($request->id);

                    if (empty($order)) {
                        return Response::error("Order with id {$request->id} doesn't exist!");
                    }
                    
                    $last_status = $order->order_status;
                    $order->order_status = $request->order_status;
                    
                    if($order->order_status == 'paid'){
                        Orders::confirmOrder($order);
                    }
                    
                    $order->save();                   

                    return Response::success([
                        'msg' => 'Izmaiņas tiek saglabātas!',
                    ]);
                //</editor-fold>
                },
            ],

            'delete' => [
                'rules' => [
                    'id' => 'required|integer',
                ],
                'action' => function($request) {
                //<editor-fold defaultstate="collapsed" desc="delete">
                    $order = Order::find($request->id);

                    if (empty($order)) {
                        return Response::error("Order with id {$request->id} doesn't exist!");
                    }

                    Orders::delete($order);

                    return Response::success([
                        'msg' => 'Order is deleted!',
                    ]);
                //</editor-fold>
                },
            ],  

        ];

        return Response::parse($request, $actions);
    //</editor-fold>
    }  

}


