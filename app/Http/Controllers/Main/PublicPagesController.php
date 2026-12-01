<?php
namespace App\Http\Controllers\Main;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;

use App\Logic\Core\Langs;
use App\Logic\Main\Pages;

class PublicPagesController extends Controller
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
    * Main
    *
    * @access public       
    * @return \Illuminate\Http\Response 
    */
    public function main() {
    //<editor-fold defaultstate="collapsed" desc="main">  
        $lang = Langs::getDefault();
        
        return view('public.main', ['state' => Pages::home($lang)]);
    //</editor-fold>    
    }
    
    /**
    * Home
    *
    * @access public       
    * @return \Illuminate\Http\Response 
    */
    public function home($lang) {
    //<editor-fold defaultstate="collapsed" desc="home">                 
        return view('public.main', ['state' => Pages::home($lang)]);
    //</editor-fold>    
    }
    
       /**
    * about_us
    *
    * @access public       
    * @return \Illuminate\Http\Response 
    */
    public function aboutUs($lang) {
    //<editor-fold defaultstate="collapsed" desc="about_us">                 
        return view('public.main', ['state' => Pages::aboutUs($lang)]);
    //</editor-fold>    
    } 
 
    
           /**
    * have_done
    *
    * @access public       
    * @return \Illuminate\Http\Response 
    */
    public function haveDone($lang) {
    //<editor-fold defaultstate="collapsed" desc="offer">                 
        return view('public.main', ['state' => Pages::haveDone($lang)]);
    //</editor-fold>    
    } 
    
               /**
    * donation
    *
    * @access public       
    * @return \Illuminate\Http\Response 
    */
    public function donation($lang) {
    //<editor-fold defaultstate="collapsed" desc="donation">                 
        return view('public.main', ['state' => Pages::donation($lang)]);
    //</editor-fold>    
    } 
    
    /**
    * privacy_policy
    *
    * @access public       
    * @return \Illuminate\Http\Response 
    */
    public function privacyPolicy($lang) {
    //<editor-fold defaultstate="collapsed" desc="privacy_policy">                 
        return view('public.main', ['state' => Pages::privacyPolicy($lang)]);
    //</editor-fold>    
    } 
    
    public function blogEntry($lang, $blog_id) {
    //<editor-fold defaultstate="collapsed" desc="donation">  
        $state =  Pages::blogEntry($lang, $blog_id);
        if(empty($state)){
            abort(404);
        }
        return view('public.main', ['state' => $state]);
    //</editor-fold>    
    } 
    
    /**
    * offer
    *
    * @access public       
    * @return \Illuminate\Http\Response 
    */
    public function offer($lang) {
    //<editor-fold defaultstate="collapsed" desc="offer">                 
        return view('public.main', ['state' => Pages::offer($lang)]);
    //</editor-fold>    
    }
    
    /**
    * Offer Entry
    *
    * @access public       
    * @return \Illuminate\Http\Response 
    */
    public function offerEntry($lang, $offer_id) {
    //<editor-fold defaultstate="collapsed" desc="offerEntry">   
        $state = Pages::offerEntry($lang, $offer_id);
                
        if (empty($state)) {
            abort(404);
        }
     
        return view('public.main', ['state' => $state]);
    //</editor-fold>    
    }
    
}
