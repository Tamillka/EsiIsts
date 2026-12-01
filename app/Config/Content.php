<?php
namespace App\Config;
use Arr;
class Content
{

            
    /**
     * Get CMS content configuration
     *
     * @access public                
     * @return array
    */
    public static function get() {
    //<editor-fold defaultstate="collapsed" desc="get"> 
        $config = [];
                
            /*
        |--------------------------------------------------------------------------
        |                             mainherocontent
        |--------------------------------------------------------------------------|
        */ 
        //<editor-fold defaultstate="collapsed" desc="mainherocontent"> 
        $config['mainherocontent'] = [  
            'langData' => function ($title, $content, $data) {               
                return [
                    'title' => $title,
                    'desc' => Arr::get($data, 'desc', ''),
                ];
            },
        ];

        //</editor-fold>
            
             /*
        |--------------------------------------------------------------------------
        |                             aboutcontent
        |--------------------------------------------------------------------------|
        */ 
        //<editor-fold defaultstate="collapsed" desc="aboutcontent"> 
        $config['aboutcontent'] = [  
            'langData' => function ($title, $content, $data) {               
                return [
                    'title' => $title,
                    'desc1' => Arr::get($data, 'desc1', ''),
                    'desc2' => Arr::get($data, 'desc2', ''),
                ];
            },
            'media' => [
                'images' => 1,
            ],  
        ];

        //</editor-fold>
            
            /*
|--------------------------------------------------------------------------
|                             factscontent
|--------------------------------------------------------------------------|
*/
//<editor-fold defaultstate="collapsed" desc="factscontent"> 
$config['factscontent'] = [
    'langData' => function ($title, $content, $data) {
        return [
            'title1' => Arr::get($data, 'title1', ''),
            'desc1' => Arr::get($data, 'desc1', ''),
            'title2' => Arr::get($data, 'title2', ''),
            'desc2' => Arr::get($data, 'desc2', ''),
            'title3' => Arr::get($data, 'title3', ''),
            'desc3' => Arr::get($data, 'desc3', ''),
            'title4' => Arr::get($data, 'title4', ''),
            'desc4' => Arr::get($data, 'desc4', ''),
        ];
    },
];

//</editor-fold>
    
      /*
        |--------------------------------------------------------------------------
        |                             offercontent
        |--------------------------------------------------------------------------|
        */ 
        //<editor-fold defaultstate="collapsed" desc="offercontent"> 
        $config['offercontent'] = [  
            'langData' => function ($title, $content, $data) {               
                return [
                    'title' => $title,
                    'desc' => Arr::get($data, 'desc', ''),
                ];
            },
        ];

        //</editor-fold>
            
             /*
        |--------------------------------------------------------------------------
        |                             commandcontent
        |--------------------------------------------------------------------------|
        */ 
        //<editor-fold defaultstate="collapsed" desc="commandcontent"> 
        $config['commandcontent'] = [  
            'langData' => function ($title, $content, $data) {               
                return [
                    'title' => $title,
                    'desc' => Arr::get($data, 'desc', ''),
                ];
            },
        ];

        //</editor-fold>
            
            
        /*
        |--------------------------------------------------------------------------
        |                             donationcontent
        |--------------------------------------------------------------------------|
        */ 
        //<editor-fold defaultstate="collapsed" desc="donationcontent"> 
        $config['donationcontent'] = [  
            'langData' => function ($title, $content, $data) {               
                return [
                    'title' => $title,
                    'desc1' => Arr::get($data, 'desc1', ''),
                    'desc2' => Arr::get($data, 'desc2', ''),
                ];
            },
        ];

        //</editor-fold>
            
              /*
        |--------------------------------------------------------------------------
        |                             contactcontent
        |--------------------------------------------------------------------------|
        */ 
        //<editor-fold defaultstate="collapsed" desc="contactcontent"> 
        $config['contactcontent'] = [  
            'langData' => function ($title, $content, $data) {               
                return [
                    'title1' => Arr::get($data, 'title1', ''),
                    'title2' => Arr::get($data, 'title2', ''),
                ];
            },
            'data' => function ($data) {
                return [
                    'address' => Arr::get($data, 'address', ''),
                    'email' => Arr::get($data, 'email', ''),
                    'phone' => Arr::get($data, 'phone', ''),
                ];
            },
        ];

        return $config;
    //</editor-fold>
    }
    
}