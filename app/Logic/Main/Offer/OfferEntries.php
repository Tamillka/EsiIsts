<?php
namespace App\Logic\Main\Offer;

use App\Logic\Core\ContentTranslations;
use App\Logic\Main\Offer\OfferCategories;
use App\Logic\Media\Images;

use App\Types\Main\ContentTranslations as ContentTranslationsTypes;

use DB;
use Str;

class OfferEntries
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
        $query = DB::connection('main')->table('offers as o');
        $query->orderBy('offer_category_id', 'desc');
        
        $columns = self::getColumns($lang);
        
        foreach ($columns as $column => $alias) {
            $query->addSelect(DB::raw("{$column} as {$alias}"));
        }
        
        ContentTranslations::leftJoin($query, [$lang], 'o.id', ContentTranslationsTypes::offer->value, 'offer_');
        
        return $query;
    //</editor-fold>
    }
    
    /**
     * Get columns
     *
     * @access public           
     * @param  string $lang - language
     * @return array
    */
    public static function getColumns($lang) {
    //<editor-fold defaultstate="collapsed" desc="getColumns"> 
        $columns = [
            'o.id' => 'id',
            'o.offer_category_id' => 'offer_category_id',
            'o.price' => 'price',
            'o.start_date' => 'start_date',
            'o.end_date' => 'end_date',
            'o.location' => 'location',
            "offer_$lang.title" => 'title',
            "offer_$lang.data" => 'lang_data',
        ];
        
        return $columns;
    //</editor-fold>
    }
    
    /**
     * Format response data
     *
     * @access public           
     * @param  object $item - item
     * @param  string $lang - language
     * @return array
     */
    public static function formatResponseData($item, $lang) {
    //<editor-fold defaultstate="collapsed" desc="formatResponseData">
        $category_query = OfferCategories::get($lang);
        $category = collect($category_query)->firstWhere('id', intval($item->offer_category_id));
        
        $url = url($lang.'/offer/'.Str::slug($item->id.'-'.$item->title));
        
        $lang_data = [];
        
        if (!empty($item->lang_data)) {
            $lang_data = json_decode($item->lang_data, true);
        }
        
        $images = Images::getImageList('offers_images_administration', $item->id);

        usort($images, function($a, $b) {
            return $a['id'] <=> $b['id'];
        });

        $image = !empty($images) ? $images[0] : null;
        
        return [
            'id' => $item->id,
            'category' => $category,
            'url' => $url,
            'price' => $item->price,
            'start_date' => $item->start_date,
            'end_date' => $item->end_date,
            'location' => $item->location,
            'lang_data' => $lang_data,
            'image' => $image,
        ];
    //</editor-fold>
    }
    
     /**
     * Get all data
     *
     * @access public           
     * @param  string $lang - lang
     * @return array
     */
    public static function getAll($lang) {
    //<editor-fold defaultstate="collapsed" desc="getAll">
        $query = self::getQuery($lang);

        $items = $query->get();
        
        return $items->map(function($item) use ($lang) {
            return self::formatResponseData($item, $lang);
        })->all();
    //</editor-fold>
         
    }
    
    /**
     * Get others data
     *
     * @access public           
     * @param  string $lang - lang
     * @return array
     */
    public static function getOther($lang, $excludeId) {
        //<editor-fold defaultstate="collapsed" desc="getOther">
        $query = self::getQuery($lang);

        if ($excludeId !== null) {
            $query->where('o.id', '!=', $excludeId);
        }

        $items = $query->get();

        return $items->map(function($item) use ($lang) {
            return self::formatResponseData($item, $lang);
        })->all();
    }


}