<?php
namespace App\Console\Commands;

use Illuminate\Console\Command;

use App\Logic\Main\Orders;
use Illuminate\Support\Facades\DB;


class CheckMonthlyOrders extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'CheckMonthlyOrders:check';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'CheckMonthlyOrders';

    /**
     * Create a new command instance.
     *
     * @return void
     */
    public function __construct()
    {
        parent::__construct();
    }

    /**
     * Execute the console command.
     *
     * @return mixed
     */
   
    public function handle()
    {

            Orders::checkMonthlyOrders();

    }
    
    
}