<?php
namespace App\Logic\Main;

use App\Helpers\Core\MetaHelper;

use App\Logic\Main\Offer\OfferEntries;
use App\Logic\Main\Offer\OfferItems;
use App\Logic\CMS\Data;
use App\Logic\Core\MetaData;
use App\Logic\Core\Store;

class Pages
{
    
    /**
     * Get common state for every page
     *
     * @access public
     * @param  string $lang - current lang            
     * @return void
     */
    public static function getCommonState($lang) {
    //<editor-fold defaultstate="collapsed" desc="getCommonState">
        return [
            'marketing_cookies' => session()->get('marketing_cookies','notVisted')
        ];
    //</editor-fold>  
    }

     /**
     * Get common content
     *
     * @access public           
     * @return array
    */
    public static function getCommonContent() {
    //<editor-fold defaultstate="collapsed" desc="getCommonContent"> 
        return [
                  
        ];
    //</editor-fold>
    }    
    
    /**
     * Get common content
     *
     * @access public           
     * @return array
    */
    public static function getCommonCollections() {
    //<editor-fold defaultstate="collapsed" desc="getCommonCCollections"> 
        return [
           
        ];
    //</editor-fold>
    }    
    
    /**
     * Home page
     *
     * @access public           
     * @param  string $lang - current lang 
     * @return array
    */
    public static function home($lang) {
    //<editor-fold defaultstate="collapsed" desc="home"> 

        $content = array_merge(self::getCommonContent(), [
           'mainherocontent',
            'aboutcontent',
            'factscontent',
            'offercontent',
            'commandcontent',
            'donationcontent',
            'contactcontent',
        ]);
        
        $collections = array_merge(self::getCommonCollections(), [
           
        ]);
      
        $state = self::getCommonState($lang);
        
        $data = Data::get($lang, [
            'content' => $content,
            'collections' => $collections
        ]);
        
        $state = array_merge($state, $data);
        $state['categories'] = Offer\OfferCategories::get($lang);
        $state['Menu'] = ['current' => 'home'];

        $state['Page'] = [];        
        $state['Page']['current'] = 'home';
        
        $meta_data = MetaData::get($lang, 'home');
        
        MetaHelper::setTitle($meta_data['title']);
        MetaHelper::setDescription($meta_data['description']);
        
        return Store::setState($lang, $state);
    //</editor-fold>
    }
    
     /**
     * about_us
     *
     * @access public           
     * @param  
     * @return array
    */
    public static function aboutUs($lang) {
    //<editor-fold defaultstate="collapsed" desc="about_us"> 

        $content = array_merge(self::getCommonContent(), [
            'commandcontent',
            'contactcontent',
        ]);
        
        $collections = array_merge(self::getCommonCollections(), [
            'about_us' => [
                'results_per_page' => 'all'
            ]
        ]);
      
        $state = self::getCommonState($lang);
        
        $data = Data::get($lang, [
            'content' => $content,
            'collections' => $collections
        ]);
        
        $state = array_merge($state, $data);
          
        $state['Menu'] = ['current' => 'about_us'];

        $state['Page'] = [];        
        $state['Page']['current'] = 'about_us';
        
        $meta_data = MetaData::get($lang, 'about_us');
        
        MetaHelper::setTitle($meta_data['title']);
        MetaHelper::setDescription($meta_data['description']);
        
        return Store::setState($lang, $state);
    //</editor-fold>
    }
    
         /**
     * have_done
     *
     * @access public           
     * @param  
     * @return array
    */
    public static function haveDone($lang) {
    //<editor-fold defaultstate="collapsed" desc="have_done"> 

        $content = array_merge(self::getCommonContent(), [
           
        ]);
        
        $collections = array_merge(self::getCommonCollections(), [
            'have_done' => [
                'results_per_page' => 'all'
            ]
        ]);
      
        $state = self::getCommonState($lang);
        
        $data = Data::get($lang, [
            'content' => $content,
            'collections' => $collections
        ]);
        
        $state = array_merge($state, $data);
          
        $state['Menu'] = ['current' => 'have_done'];

        $state['Page'] = [];        
        $state['Page']['current'] = 'have_done';
        
        $meta_data = MetaData::get($lang, 'have_done');
        
        MetaHelper::setTitle($meta_data['title']);
        MetaHelper::setDescription($meta_data['description']);
        
        return Store::setState($lang, $state);
    //</editor-fold>
    }
    
        /**
     * donation
     *
     * @access public           
     * @param  
     * @return array
    */
    public static function donation($lang) {
    //<editor-fold defaultstate="collapsed" desc="donation"> 

        $content = array_merge(self::getCommonContent(), [
           'contactcontent',
        ]);
        
        $collections = array_merge(self::getCommonCollections(), [
            'donation' => [
                'results_per_page' => 'all'
            ]
        ]);
      
        $state = self::getCommonState($lang);
        
        $data = Data::get($lang, [
            'content' => $content,
            'collections' => $collections
        ]);
        
        $state = array_merge($state, $data);
          
        $state['Menu'] = ['current' => 'donation'];

        $state['Page'] = [];        
        $state['Page']['current'] = 'donation';
        
        $meta_data = MetaData::get($lang, 'donation');
        
        MetaHelper::setTitle($meta_data['title']);
        MetaHelper::setDescription($meta_data['description']);
        
        return Store::setState($lang, $state);
    //</editor-fold>
    }
    
    /**
     * privacy_policy
     *
     * @access public           
     * @param  
     * @return array
    */
    public static function privacyPolicy($lang) {
    //<editor-fold defaultstate="collapsed" desc="privacy_policy"> 

        $content = array_merge(self::getCommonContent(), [
           
        ]);
        
        $collections = array_merge(self::getCommonCollections(), [
            'privacy_policy' => [
                'results_per_page' => 'all'
            ]
        ]);
      
        $state = self::getCommonState($lang);
        
        $data = Data::get($lang, [
            'content' => $content,
            'collections' => $collections
        ]);
        
        $state = array_merge($state, $data);
          
        $state['Menu'] = ['current' => 'privacy_policy'];

        $state['Page'] = [];        
        $state['Page']['current'] = 'privacy_policy';
        
        $meta_data = MetaData::get($lang, 'privacy_policy');
        
        MetaHelper::setTitle($meta_data['title']);
        MetaHelper::setDescription($meta_data['description']);
        
        return Store::setState($lang, $state);
    //</editor-fold>
    }
    
     public static function blogEntry($lang, $blog_id) {
    //<editor-fold defaultstate="collapsed" desc="blogEntry"> 
        $id = head(explode('-', $blog_id));
        $id = intval($id);
        $blog = Blogs::getById($lang, $id);
        $content = array_merge(self::getCommonContent(), [
           
        ]);
        
        $collections = array_merge(self::getCommonCollections(), [
        ]);
        
        $state = self::getCommonState($lang);
        
        $data = Data::get($lang, [
            'content' => $content,
            'collections' => $collections
        ]);
        
        $state = array_merge($state, $data);
          
        $state['Menu'] = ['current' => 'blog_entry'];

        $state['Page'] = [];        
        $state['Page']['current'] = 'blog_entry';
        $state['blog'] = $blog;
        
        $meta_data = MetaData::get($lang, 'blog_entry');
        
        MetaHelper::setTitle($meta_data['title']);
        MetaHelper::setDescription($meta_data['description']);
        
        return Store::setState($lang, $state);
    //</editor-fold>
    }
    
    
/**
     * offer
     *
     * @access public           
     * @param  
     * @return array
    */
    public static function offer($lang) {
    //<editor-fold defaultstate="collapsed" desc="offer"> 

        $content = array_merge(self::getCommonContent(), [
            'donationcontent',
        ]);
        
        $collections = array_merge(self::getCommonCollections(), [
            'offer' => [
                'results_per_page' => 'all'
            ]
        ]);
      
        $state = self::getCommonState($lang);
        
        $data = Data::get($lang, [
            'content' => $content,
            'collections' => $collections
        ]);
        
        $state = array_merge($state, $data);
        
        $state['categories'] = Offer\OfferCategories::get($lang);
        
        $state['Menu'] = ['current' => 'offer'];

        $state['Page'] = [];        
        $state['Page']['current'] = 'offer';
        
        $meta_data = MetaData::get($lang, 'offer');
        
        MetaHelper::setTitle($meta_data['title']);
        MetaHelper::setDescription($meta_data['description']);
        
        return Store::setState($lang, $state);
    //</editor-fold>
    }
    
    
        

/**
     * Offer entry page
     *
     * @access public           
     * @param  string $lang - current lang 
     * @return array
    */
    public static function offerEntry($lang, $offer_id) {
    //<editor-fold defaultstate="collapsed" desc="offerEntry"> 
        $id = head(explode('-', $offer_id));
        $id = intval($id);
        
        $offer = OfferEntries::getQuery($lang)->where('o.id', $id)->first();
        
        if (empty($offer)) {
            return null;
        }
        
        $offer = OfferEntries::formatResponseData($offer, $lang);
        
        $content = array_merge(self::getCommonContent(), [
        ]);
        
        $collections = array_merge(self::getCommonCollections(), [
        ]);
        
        $state = self::getCommonState($lang);
        
        $data = Data::get($lang, [
            'content' => $content,
            'collections' => $collections
        ]);
        $state = array_merge($state, $data);
        
        $state['offer'] = $offer;
        $state['offer_items'] = OfferItems::getAll($lang, $id);
        $state['other_offer'] = OfferEntries::getOther($lang, $id);
          
        $state['Menu'] = ['current' => 'offer_entry'];
       
        $state['Page']['current'] = 'offer_entry';
        
//        MetaHelper::setTitle(Arr::get($service, 'lang_data.meta_title')); //
//        MetaHelper::setDescription(Arr::get($service, 'lang_data.meta_description'));
        
        return Store::setState($lang, $state);
    //</editor-fold>
    }
    
}