<?php
namespace App\Logic\Main;

use Illuminate\Http\Request;

use App\Models\Main\Order;
use App\Models\Main\Numeration;
use App\Models\Main\CourseReview;
use App\Models\Core\User;
use App\Logic\Core\Settings;

use App\Logic\Main\Cart;
use App\Logic\Main\KlixPayments;
use App\Logic\Main\Users;
use App\Logic\Main\Klients;
use App\Logic\Main\Playlists;
use App\Logic\Media\Images;

use Dompdf\Dompdf;
use Illuminate\Support\Facades\Storage;


use App\Types\Main\NumerationTypes;
use App\Types\Main\OrderStatuses;
use App\Types\Main\PersonType;


use App\Mail\Bill;
use App\Mail\MonthlyReminder;

use Illuminate\Support\Str;
use Illuminate\Support\Facades\Mail;

class Orders
{

    /**
     * create
     *
     */
    public static function create(Request $request) : Order {
    //<editor-fold defaultstate="collapsed" desc="create">
        
        $numeration = Numeration::where('type', NumerationTypes::adv_bill)->first();
        
        $order = new Order;
        
        $order->adv_number = $numeration->getNumber();
      
        $order->order_status = OrderStatuses::created;
        
        $order->contact_data = self::handleContactData($request);
        $order->additional_info = $request->additional_info;
        
        $order->payment_method = $request->payment_method;
        $order->payment_frequency = $request->payment_frequency;

        $order->total = $request->amount;

        
        $order->save();
 
        return $order;
    //</editor-fold>    
    }
    
    public static function delete(Order $order): bool
{
    //<editor-fold defaultstate="collapsed" desc="delete">
        $user = auth()->user();
        if (!$user) {
            abort(403, 'Unauthorized');
        }

        $order = Order::find($order['id']);
        if (!$order) {
            abort(404, 'Order not found');
        }

        $order->delete();

        return true;
    //</editor-fold>
}


    /**
     * handleContactData
     *
     */
    private static function handleContactData(Request $request) : array {
    //<editor-fold defaultstate="collapsed" desc="handleContactData">
        $data = [];
            $data = [
                'name' => $request->name,
                'surname' => $request->surname,
                'email' => $request->email,
            ];
        
        
        return $data;
    //</editor-fold>    
    }

    /**
     * handlePayment
     *
     */
    public static function handlePayment(string $method, Order $order) : array {
    //<editor-fold defaultstate="collapsed" desc="handlePayment">
        $returnValue = ['success' => false,'msg' => \App\Logic\Core\Translations::get('generic_error_message')];
        
        switch($method){
            
            case 'bank':
                $returnValue = ['success' => true,'msg' => "Order created",'bill_number' => $order->adv_number];
                break;
            case 'klix':
                $order->save();
                $returnValue = KlixPayments::createOrderPurchase($order);
                break;
            case 'citadele':
                $order->save();
                $returnValue = KlixPayments::createOrderPurchase($order);
                break;
            case 'swedbank':
                $order->save();
                $returnValue = KlixPayments::createOrderPurchase($order);
                break;
             case 'seb':
                $order->save();
                $returnValue = KlixPayments::createOrderPurchase($order);
                break;
            
            default:
                \App\Logic\Core\Log::debug('invalid_payment_method',['method' => $method]);
        }
        
        return $returnValue;
    //</editor-fold>    
    }
    
  public static function createInvoicePDF(Order $order): string
    {
        // Проверяем, установлен ли order_number, иначе используем ID
        $invoiceFileName = 'invoices/invoice_' . ($order->order_number ?? $order->adv_number) . '.pdf';
        
        $company_requisites = Settings::get('company_requisites');
        $sent_email = Settings::get('sent_email');

        
        $html = view('pdf.invoice', ['order' => $order,'company_requisites' => $company_requisites,'sent_email' => $sent_email] )->render();

        $dompdf = new Dompdf();
        $dompdf->loadHtml($html);
        $dompdf->set_option('isRemoteEnabled', true);
        $dompdf->setPaper('A4', 'portrait');
        $dompdf->render();

        // Убеждаемся, что директория существует
        Storage::disk('local')->makeDirectory('invoices');

        // Генерируем путь через аксессор
        $pdfPath = storage_path('app/' . $invoiceFileName);

        
        // Сохраняем PDF через Storage
        Storage::disk('local')->put($invoiceFileName, $dompdf->output());

        return $pdfPath;
    }
    
    
    public static function confirmOrder($order) {
        
     
        $numeration = Numeration::where('type', NumerationTypes::bill)->first();

        
        if(!$numeration){
            Log::error('NUMERATION_NOT_FOUND_BILL',[]);
        }
        
        $order->order_number = $numeration->getNumber(true);
        $order->save();

        
        $pdfPath = self::createInvoicePDF($order);
  
        Mail::to($order->contact_data['email'])->send(new Bill($order,'paid_bill', $pdfPath));       
        
        session(
                ['checkout_reason' => 
                    ['reason' => 'success','data' => ['order_number' => $order->order_number]]
        ]);
    }
    
    public static function checkNotPaidOrders() {
        
    //<editor-fold defaultstate="collapsed" desc="checkNotPaidOrders">
        $orders = Order::where('order_status', OrderStatuses::created)->get();
        
        foreach ($orders as $order) {
            
            KlixPayments::checkOrderPayment($order);
        }
    //</editor-fold>  
    }

    
    public static function checkMonthlyOrders()
{   
    //<editor-fold defaultstate="collapsed" desc="checkMonthlyOrders">
    $foundOrders = false;

    Order::where('payment_frequency', 'monthly')->chunk(100, function ($orders) use (&$foundOrders) {
        foreach ($orders as $order) {
            $daysPassed = now()->diffInDays($order->created_at);

            if ($daysPassed >= 30) {
                $foundOrders = true;

                Mail::to($order->contact_data['email'])->send(new MonthlyReminder($order));

                \Log::info('Monthly reminder sent', ['order_id' => $order->id, 'email' => $order->contact_data['email']]);

  
                $order->payment_frequency = 'one_time';
                $order->save();
            }
        }
    });

    if (!$foundOrders) {
        \Log::info('No monthly orders found that require reminders.');
    }
    //</editor-fold>
}


}