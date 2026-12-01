<?php namespace App\Mail;

use Illuminate\Bus\Queueable;
use Illuminate\Mail\Mailable;
use Illuminate\Queue\SerializesModels;
use App\Logic\Core\Settings;

class Bill extends Mailable
{
    use Queueable, SerializesModels;

    public $order;
    public $title;
    public $pdfPath;

    /**
     * Create a new message instance.
     *
     * @return void
     */
    public function __construct($order,$title,$pdfPath)
    {
        $this->order = $order;
        $this->title = $title;
        $this->pdfPath = $pdfPath;
    }

    /**
     * Build the message.
     *
     * @return $this
     */
   public function build()
    {
   

        $numeration = $this->title === 'adv_bill' ? $this->order->adv_number : $this->order->order_number;
        $company_requisites = Settings::get('company_requisites');
       
        
        $email = $this->view('emails.bill')
            ->subject(\App\Logic\Core\Translations::get($this->title . '_email') . ' ' . $numeration)
            ->with([
                'company_requisites' => $company_requisites,
                'number' => $numeration,
                'order' => $this->order,
                'title' => $this->title,
                'contact_data' => $this->order->contact_data
            ]);

            $email->attach($this->pdfPath, [
                'as' => 'invoice.pdf',
                'mime' => 'application/pdf',
            ]);

        return $email;
}
}