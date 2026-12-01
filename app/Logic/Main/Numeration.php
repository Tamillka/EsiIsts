``<?php

namespace App\Models\Main;

use Illuminate\Database\Eloquent\Model;

class Numeration extends Model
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
    protected $table = 'numerations';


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
     * The attributes that should be hidden for arrays.
     *
     * @var array
     */
    protected $hidden = [];


    /**
     * The attributes that should be casted to native types.
     *
     * @var array
     */
    protected $casts = [          
        
    ];    
    
    /**
     * Show numeration number
     *
     * @access public            
     * @param integer $current - current number            
     * @param integer $size - numeration size           
     * @param $prefix $string - numeration prefix           
     * @return array
     */
    public static function showNumber($current, $size, $prefix = '') {
    //<editor-fold defaultstate="collapsed" desc="showNumber">
        $current = (string) $current;
        $current = str_pad($current, $size, '0', STR_PAD_LEFT);
        
        return $prefix.$current;
    //</editor-fold>  
    }
    
    /**
     * Check if numeration available
     *
     * @access public           
     * @return number
     */
    public function isNextNumberAvailable() {
    //<editor-fold defaultstate="collapsed" desc="isNextNumberAvailable">
        if ($this->current + 1 > $this->end && $this->end !== 0) {
            return false;
        }
        
        return true;
    //</editor-fold>  
    }
    
    /**
     * Get number
     *
     * @access public           
     * @param  bool $increase - increase number
     * @return number
     */
    public function getNumber($increase = true) {
    //<editor-fold defaultstate="collapsed" desc="getNumber">
        
//        if ($this->current + 1 > $this->end && $this->end !== 0) {
//            throw new \Exception('Numerācija ir beigusies!');
//        }
        
        $number = '';
        
        $current = $this->current + 1;
        
        $number = self::showNumber($current, $this->size, $this->prefix); 
        
        if ($increase) { 
            $this->increment('current');
        }       
        
        return $number;
    //</editor-fold>  
    }

}