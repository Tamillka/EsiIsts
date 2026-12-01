<?php
namespace App\Logic\Main;

use App\Logic\Core\ContentTranslations;
use App\Logic\Media\Images;

use App\Types\Main\ContentTranslations as ContentTranslationsTypes;

use DB;
use Str;

class Blogs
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
        $query = DB::connection('main')->table('blogs as b');
        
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
            'b.id' => 'id',
            "JSON_UNQUOTE(JSON_EXTRACT(b.value, '$.value.name_{$lang}'))" => 'name',
            "JSON_UNQUOTE(JSON_EXTRACT(b.value, '$.value.description_{$lang}'))" => 'description',
            "JSON_UNQUOTE(JSON_EXTRACT(b.value, '$.value.period_{$lang}'))" => 'period',
            'b.location' => 'location',      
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
        $url = url($lang.'/paveiktais/'.Str::slug($item->id.'-'.$item->name));
        
        $lang_data = [];
        
        if (!empty($item->lang_data)) {
            $lang_data = json_decode($item->lang_data, true);
        }
        
//        $image = Images::getImageById($item->image_id);
        
        $images = Images::getImageList('blogs_images_administration', $item->id);
        $image = !empty($images) ? $images[0] : null;
        
        
        return [
            'id' => $item->id,
            'name' => $item->name,
            'description' => $item->description,
            'period' => $item->period,
            'location' => $item->location,
            'image' => $image,
            'images' => $images,
            'url' => $url,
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
    public static function getById($lang, $blog_id) {
    //<editor-fold defaultstate="collapsed" desc="getById">
        if($blog_id == 0 || $blog_id == null) {
            return null;
        }
        $item = self::getQuery($lang)->where('b.id', $blog_id)->first();

        return self::formatResponseData($item, $lang);  
    //</editor-fold>
    }

}