<?php
namespace App\Logic\Main;

use App\Logic\Core\ContentTranslations;
use App\Logic\Media\Images;

use App\Types\Main\ContentTranslations as ContentTranslationsTypes;

use DB;
use Str;

class Members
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
        $query = DB::connection('main')->table('members as m');
        
        $columns = self::getColumns($lang);
        
        foreach ($columns as $column => $alias) {
            $query->addSelect(DB::raw("{$column} as {$alias}"));
        }
        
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
            'm.id' => 'id',
            'm.name' => 'name',
            'm.surname' => 'surname',
             "JSON_UNQUOTE(JSON_EXTRACT(m.value, '$.value.profession_{$lang}'))" => 'profession',
             "JSON_UNQUOTE(JSON_EXTRACT(m.value, '$.value.quote_{$lang}'))" => 'quote',
            'm.facebook_link' => 'facebook_link',
            'm.instagram_link' => 'instagram_link',
            'm.tiktok_link' => 'tiktok_link',
            'm.linkedin_link' => 'linkedin_link',
            
            //            'm.image_id' => 'image_id',
            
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
//        $url = url($lang.'/katalogs/'.Str::slug($item->id.'-'.$item->title));
        
        $lang_data = [];
        
        if (!empty($item->lang_data)) {
            $lang_data = json_decode($item->lang_data, true);
        }
        
//        $image = Images::getImageById($item->image_id);
        
        $images = Images::getImageList('members_item_gallery', $item->id);
        $image = !empty($images) ? $images[0] : null;
        
        
        return [
            'id' => $item->id,
            'name' => $item->name,
            'surname' => $item->surname,
            'profession' => $item->profession,
            'quote' => $item->quote,
            'facebook_link' => $item->facebook_link,
            'instagram_link' => $item->instagram_link,
            'tiktok_link' => $item->tiktok_link,
            'linkedin_link' => $item->linkedin_link,
            'image' => $image,
//            'url' => $url,
//            'title' => $item->title,
//            'lang_data' => $lang_data,
//            'image' => $image,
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
     * Get by id
     *
     * @access public           
     * @param  string $lang - lang
     * @return array
     */
    public static function getById($lang, $member_id) {
    //<editor-fold defaultstate="collapsed" desc="getById">
        if($member_id == 0 || $member_id == null) {
            return null;
        }
        $item = self::getQuery($lang)->where('m.id', $member_id)->first();

        return self::formatResponseData($item, $lang);  
    //</editor-fold>
    }

}