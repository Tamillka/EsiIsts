<?php

namespace App\Models\Core;

use Illuminate\Database\Eloquent\Model;
use App\Logic\Core\Langs;
use App\Logic\Core\ContentTranslations;
use App\Types\Main\ContentTranslations as ContentTranslationsTypes;

use DB;

class OffersCategory extends Model
{
    /**
     * Database connection.
     *
     * @var string
     */
    protected $connection = 'main';

    /**
     * The table associated with the model.
     *
     * @var string
     */
    protected $table = 'offers_categories';
    
    /**
     * Indicates if the model should be timestamped.
     *
     * @var bool
     */
    public $timestamps = true;

    /**
     * The attributes that should be cast to native types.
     *
     * @var array
     */
    protected $casts = [
    ];
    
    /**
     * Get options
     *
     * @access public            
     * @return array
     */
    public static function getOptions() {
    //<editor-fold defaultstate="collapsed" desc="getOptions">
        $query = DB::connection('main')->table('offers_categories as oc');
        
        $columns = [
            'oc.id' => 'id',
            'offer_category_lv.title' => 'title',
        ];
        
        ContentTranslations::leftJoin($query, ['lv'], 'oc.id', ContentTranslationsTypes::offer_category->value, 'offer_category_');

        foreach ($columns as $column => $alias) {
            $query->addSelect(DB::raw("{$column} as {$alias}"));
        }
        
        return $query->orderBy('id', 'asc')->get()->map(function($item) {            
            return [
                'id' => $item->id,
                'title' => $item->title,
            ];
        })->all();
    //</editor-fold>
    }

}
