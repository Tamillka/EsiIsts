<?php
namespace App\Types\Main;

enum ContentTranslations: string
{
    case cms_collection = 'cms_collection';
    case cms_content = 'cms_content';
    
    case meta_data = 'meta_data';
    case translations = 'translations';
    
    case offer = 'offer';
    case offer_category = 'offer_category'; 
}