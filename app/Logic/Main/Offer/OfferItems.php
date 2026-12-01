<?php
namespace App\Logic\Main\Offer;

use App\Logic\Core\ContentTranslations;
use App\Logic\Media\Images;

use App\Types\Main\ContentTranslations as ContentTranslationsTypes;

use DB;

class OfferItems
{
    
     /**
     * Get query
     *
     * @access public           
     * @param  string $lang - language
     * @return object
    */
    public static function getQuery($lang, $offer_id) {
    //<editor-fold defaultstate="collapsed" desc="getQuery">
        $query = DB::connection('main')->table('offers as o')
            ->where('o.id', $offer_id)
            ->leftJoin('members as m', 'o.leader_id', '=', 'm.id');

        $columns = self::getColumns($lang);

        foreach ($columns as $column => $alias) {
            $query->addSelect(DB::raw("{$column} as {$alias}"));
        }

        $query->addSelect(
            DB::raw("CONCAT(m.name, ' ', m.surname) as full_name"),
            'm.phone_number',
            'm.email',
             'm.id',
        );
        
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
            'm.id' => 'member_id',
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
        
        $lang_data = [];
        if (!empty($item->lang_data)) {
            $lang_data = json_decode($item->lang_data, true);
        }
        
        $images = Images::getImageList('offers_images_administration', $item->id);
//        $images_member= Images::getImageList('members_item_gallery', $item->member_id);
        $images_member = Images::getImageList('members_item_gallery', $item->member_id);

        usort($images_member, function($a, $b) {
            return $a['id'] <=> $b['id'];
        });

        $image = !empty($images_member) ? $images_member[0] : null;
        return [
            'id' => $item->id,
            'images' => $images,
            'image' => $image,
            'offer_category_id' => $item->offer_category_id,
            'price' => $item->price,
            'start_date' => $item->start_date,
            'end_date' => $item->end_date,
            'location' => $item->location,
            'full_name' => $item->full_name,
            'phone_number' => $item->phone_number,
            'email' => $item->email,
            'lang_data' => $lang_data,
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
    public static function getAll($lang, $offer_id) {
    //<editor-fold defaultstate="collapsed" desc="getAll">
        $query = self::getQuery($lang, $offer_id);

        $items = $query->get();

        return $items->map(function($item) use ($lang) {
            return self::formatResponseData($item, $lang);
        })->all();   
    //</editor-fold>
    }

}