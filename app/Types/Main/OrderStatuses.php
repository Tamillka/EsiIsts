<?php
namespace App\Types\Main;

enum OrderStatuses : string
{
    case created = 'created';
    case paid = 'paid';
    case declined = 'declined';
    case canceled = 'canceled';
    
}