<?php

namespace App\Models\Core;

use Illuminate\Database\Eloquent\Model;
use DB;

class Member extends Model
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
    protected $table = 'members';

    /**
     * Indicates if the model should be timestamped.
     *
     * @var bool
     */
    public $timestamps = true;

    /**
     * The attributes that aren't mass assignable.
     *
     * @var array
     */
    protected $guarded = [];

    /**
     * The attributes that should be cast to native types.
     *
     * @var array
     */
    protected $casts = [
        'value' => 'array',//json
    ];
    
    /**
     * Get options
     *
     * @access public            
     * @return array
     */
    public static function getOptions() {
    //<editor-fold defaultstate="collapsed" desc="getOptions">
    $query = DB::connection('main')->table('members as m');

    $columns = [
        'm.id' => 'id',
        DB::raw("CONCAT(m.name, ' ', m.surname) as full_name"),
    ];

    $query->select($columns);

    return $query->orderBy('m.id', 'asc')->get()->map(function($item) {
        return [
            'id' => $item->id,
            'full_name' => $item->full_name,
        ];
    })->all();
    //</editor-fold>
    }
}