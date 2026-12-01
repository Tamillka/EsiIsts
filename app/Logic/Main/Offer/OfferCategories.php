<?php
namespace App\Logic\Main\Offer;

use DB;
use App\Logic\Core\ContentTranslations;
use App\Types\Main\ContentTranslations as ContentTranslationsTypes;

class OfferCategories
{
    
     /**
     * Get query
     *
     * @access public           
     * @param  string $lang - language
     * @return object
    */
    public static function getQuery($lang) {
    //<editor-fold defaultstate="collapsed" desc="getQuery"> 
        $query = DB::connection('main')->table('offers_categories as oc');
        
        $columns = [
            'oc.id' => 'id',
            "$lang.title" => 'category_name',
        ];
        
        foreach ($columns as $column => $alias) {
            $query->addSelect(DB::raw("{$column} as {$alias}"));
        }
        
        ContentTranslations::leftJoin($query, [$lang], 'oc.id', ContentTranslationsTypes::offer_category->value);
        
        return $query;
    //</editor-fold>
    }
    
    /**
     * Format response data
     *
     * @access public           
     * @param  object $item - item
     * @return array
     */
    public static function formatResponseData($item) {

    //<editor-fold defaultstate="collapsed" desc="formatResponseData">
        return [
            'id' => $item->id,
            'category_name' => $item->category_name,
        ];
    //</editor-fold>
    }
    
     /**
     * Get data
     *
     * @access public           
     * @param  object $item - item
     * @param  string $lang - lang
     * @return array
     */
    public static function get($lang) {
    //<editor-fold defaultstate="collapsed" desc="get">
        $query = self::getQuery($lang);
        $query->orderBy('oc.created_at', 'asc');
        
        $items = $query->get();
                
        return $items->map(function($item) {
            return self::formatResponseData($item);
        })->all();   
    //</editor-fold>
    }
}