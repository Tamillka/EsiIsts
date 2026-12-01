<?php
namespace App\Config;

use Illuminate\Support\Arr;
use App\Helpers\Core\SearchHelper;

use App\Logic\CMS\CollectionItem;
use App\Models\CMS\Collection;

class Collections
{

            
    /**
     * Get CMS collections configuration
     *
     * @access public                
     * @return array
    */
    public static function get() {
    //<editor-fold defaultstate="collapsed" desc="get"> 
        $config = [];   
        /*
        |--------------------------------------------------------------------------
        |                             privacy_policy
        |--------------------------------------------------------------------------|
        */ 
        //<editor-fold defaultstate="collapsed" desc="privacy_policy"> 
        $config['privacy_policy'] = [  
            'langData' => function ($title, $content, $data) {               
                return [
                    'title' => $title,
                    'description' => Arr::get($data, 'description', ''),
                ];
            },
        ];
        //</editor-fold>
        return $config;
    //</editor-fold>
    }
    
}