<?php
namespace App\Schema;

class Main
{
    public static function get($schema){
        

    /*
    |--------------------------------------------------------------------------
    |                             profile
    |--------------------------------------------------------------------------|
    */ 
    //<editor-fold defaultstate="collapsed" desc="profile"> 
    $table = $schema->createTable('profile');
    $table->addOption('comment','User\'s profile');
    $table->addOption('collate','utf8_unicode_ci');//utf8mb4_unicode_ci
    $table->addOption('engine','InnoDB'); 
    $table->addOption('charset','utf8');//utf8mb4

    $table->addColumn('id', 'integer', ['unsigned' => true, 'notnull' => true, 'autoincrement' => true]);
    $table->addColumn('created_at', 'datetime', [ 'notnull' => false, 'default' => null, 'comment' => 'Created timestamp']);
    $table->addColumn('updated_at', 'datetime', [ 'notnull' => false, 'default' => null, 'comment' => 'Updated timestamp']);

       
    $table->addColumn('user_id', 'integer', ['unsigned' => true, 'notnull' => true, 'default' => 0, 'comment' => 'User\'s id']);
    $table->addColumn('avatar_image_id', 'integer', ['unsigned' => true, 'notnull' => true, 'default' => 0, 'comment' => 'User\'s avatar image']);

    $table->addColumn('name', 'string', ['length' => 255, 'notnull'=>false, 'default' => null, 'comment'=>'User\'s name']);
    $table->addColumn('surname', 'string', ['length' => 255, 'notnull'=>false, 'default' => null, 'comment'=>'User\'s surname']);
    $table->addColumn('contact_email', 'string', ['length' => 255, 'notnull' => false, 'default' => null, 'comment' => 'Contact email']);
    
    $table->addColumn('completed', 'boolean', ['notnull' => true, 'default' => 0, 'comment' => 'Is profile completed']);



    $table->setPrimaryKey(['id']);
    $table->addIndex(['user_id'],'idx_user_id');
    $table->addIndex(['avatar_image_id'], 'idx_avatar_image_id');
    //</editor-fold>        
        

    
    /*
    |--------------------------------------------------------------------------
    |                             members
    |--------------------------------------------------------------------------|
    */ 
    //<editor-fold defaultstate="collapsed" desc="members"> 
    $table = $schema->createTable('members');
    $table->addOption('comment','Members');
    $table->addOption('collate','utf8_unicode_ci');//utf8mb4_unicode_ci
    $table->addOption('engine','InnoDB'); 
    $table->addOption('charset','utf8');//utf8mb4

    $table->addColumn('id', 'integer', ['unsigned' => true, 'notnull' => true, 'autoincrement' => true]);
    $table->addColumn('created_at', 'datetime', [ 'notnull' => false, 'default' => 'CURRENT_TIMESTAMP', 'comment' => 'Created timestamp']);
    $table->addColumn('updated_at', 'datetime', [ 'notnull' => false, 'default' => 'CURRENT_TIMESTAMP', 'comment' => 'Updated timestamp']);

    $table->addColumn('name', 'string', ['length' => 255, 'notnull' => false, 'default' => null, 'comment' => 'Name']);
    $table->addColumn('surname', 'string', ['length' => 255, 'notnull' => false, 'default' => null, 'comment' => 'Surname']);
//    $table->addColumn('profession', 'string', ['length' => 255, 'notnull' => false, 'default' => null, 'comment' => 'Profession']);
//    $table->addColumn('quote', 'text', ['notnull' => false, 'default' => null, 'comment' => 'Quote']);
    $table->addColumn('facebook_link', 'text', ['notnull' => false, 'default' => null, 'comment' => 'Facebook link']);
    $table->addColumn('instagram_link', 'text', ['notnull' => false, 'default' => null, 'comment' => 'Instagram link']);
    $table->addColumn('tiktok_link', 'text', ['notnull' => false, 'default' => null, 'comment' => 'TikTok link']);
    $table->addColumn('linkedin_link', 'text', ['notnull' => false, 'default' => null, 'comment' => 'LinkedIn link']);
    $table->addColumn('value', 'text', ['notnull'=>false, 'default' => null, 'comment'=>'Profession and quote translations']);
    $table->addColumn('phone_number', 'string', ['length' => 255, 'notnull' => false, 'default' => null, 'comment' => 'Phone Number']);
    $table->addColumn('email', 'string', ['length' => 255, 'notnull' => false, 'default' => null, 'comment' => 'Email']);
    
    $table->setPrimaryKey(['id']);
    //</editor-fold>

    
    
     /*
    |--------------------------------------------------------------------------
    |                             blogs
    |--------------------------------------------------------------------------|
    */ 
    //<editor-fold defaultstate="collapsed" desc="blogs"> 
    $table = $schema->createTable('blogs');
    $table->addOption('comment', 'Blogs');
    $table->addOption('collate', 'utf8mb4_unicode_ci');//utf8_unicode_ci
    $table->addOption('engine', 'InnoDB'); 
    $table->addOption('row_format', 'DYNAMIC');
    $table->addOption('charset', 'utf8mb4');//utf8

    $table->addColumn('id', 'integer', ['unsigned' => true, 'notnull' => true, 'autoincrement' => true]);
    $table->addColumn('created_at', 'datetime', ['notnull' => false, 'default' => null, 'comment' => 'Created timestamp']);
    $table->addColumn('updated_at', 'datetime', ['notnull' => false, 'default' => null, 'comment' => 'Updated timestamp']);
//    
//    $table->addColumn('name', 'string', ['length' => 255, 'notnull' => false, 'default' => null, 'comment' => 'Name']);
//    $table->addColumn('description', 'text', ['notnull' => false, 'default' => null, 'comment' => 'Description']);
//    $table->addColumn('period', 'string', ['length' => 255, 'notnull' => false, 'default' => null, 'comment' => 'Period']);
    $table->addColumn('location', 'string', ['length' => 255, 'notnull' => false, 'default' => null, 'comment' => 'Location']);
     $table->addColumn('value', 'text', ['notnull'=>false, 'default' => null, 'comment'=>'Title, description and period translations']);
    
    $table->setPrimaryKey(['id']);
    //</editor-fold>
    
    
    
     /*
    |--------------------------------------------------------------------------
    |                             newsletter
    |--------------------------------------------------------------------------|
    */ 
    //<editor-fold defaultstate="collapsed" desc="newsletter"> 
    $table = $schema->createTable('newsletter');
    $table->addOption('comment', 'Newsletter');
    $table->addOption('collate', 'utf8mb4_unicode_ci');//utf8_unicode_ci
    $table->addOption('engine', 'InnoDB'); 
    $table->addOption('row_format', 'DYNAMIC');
    $table->addOption('charset', 'utf8mb4');//utf8

    $table->addColumn('id', 'integer', ['unsigned' => true, 'notnull' => true, 'autoincrement' => true]);
    $table->addColumn('created_at', 'datetime', ['notnull' => false, 'default' => null, 'comment' => 'Created timestamp']);
    $table->addColumn('updated_at', 'datetime', ['notnull' => false, 'default' => null, 'comment' => 'Updated timestamp']);
    
    $table->addColumn('name', 'string', ['length' => 255, 'notnull' => false, 'default' => null, 'comment' => 'Name']);
    $table->addColumn('phone', 'string', ['length' => 255, 'notnull' => false, 'default' => null, 'comment' => 'phone']);
    $table->addColumn('email', 'string', ['length' => 255, 'notnull' => false, 'default' => null, 'comment' => 'email']);
    $table->addColumn('message', 'text', [ 'notnull' => false, 'default' => null, 'comment' => 'message']);
    
    $table->setPrimaryKey(['id']);
    //</editor-fold>
    
    /*
    |--------------------------------------------------------------------------
    |                             orders
    |--------------------------------------------------------------------------|
    */ 
    //<editor-fold defaultstate="collapsed" desc="orders"> 
    $table = $schema->createTable('orders');
    $table->addOption('comment','orders');
    $table->addOption('collate','utf8_unicode_ci');//utf8mb4_unicode_ci
    $table->addOption('engine','InnoDB'); 
    $table->addOption('charset','utf8');//utf8mb4

    $table->addColumn('id', 'integer', ['unsigned' => true, 'notnull' => true, 'autoincrement' => true]);
    $table->addColumn('created_at', 'datetime', [ 'notnull' => false, 'default' => null, 'comment' => 'Created timestamp']);
    $table->addColumn('updated_at', 'datetime', [ 'notnull' => false, 'default' => null, 'comment' => 'Updated timestamp']);
    
    $table->addColumn('order_status', 'string', ['length' => 20, 'notnull' => false, 'default' => null, 'comment' => 'created|paid|canceled|declined']);  
    $table->addColumn('payment_method', 'string', ['length' => 9, 'notnull' => false, 'default' => null, 'comment' => 'klix|bank']);
    
    $table->addColumn('payment_frequency', 'string', ['length' => 9, 'notnull' => false, 'default' => null, 'comment' => 'one_time|monthly']);
    $table->addColumn('additional_info', 'text', ['length' => 9, 'notnull' => false, 'default' => null, 'comment' => 'info']);
    
    $table->addColumn('order_number', 'string', ['length' => 255, 'notnull' => false, 'default' => null, 'comment' => 'Order bill number']);
    $table->addColumn('adv_number', 'string', ['length' => 255, 'notnull' => false, 'default' => null, 'comment' => 'Advance bill number']);
    $table->addColumn('payment_reference_number', 'string', ['length' => 255, 'notnull' => false, 'default' => null, 'comment' => 'payment reference number']);

    
    $table->addColumn('contact_data', 'text', ['notnull' => false, 'default' => null, 'comment' => 'Contact data in JSON']);

    
   
    $table->addColumn('total', 'decimal', ['precision' => 10, 'scale' => 2, 'notnull' => true, 'default' => 0, 'comment' => 'Total sum']);
    
    $table->setPrimaryKey(['id']);
    
    $table->addIndex(['order_status'],'idx_status');
    $table->addIndex(['payment_method'],'idx_payment_method');
    
    
    
       /*
    |--------------------------------------------------------------------------
    |                             numerations
    |--------------------------------------------------------------------------|
    */ 
    //<editor-fold defaultstate="collapsed" desc="numerations"> 
    $table = $schema->createTable('numerations');
    $table->addOption('comment','Numerations');
    $table->addOption('collate','utf8_unicode_ci');
    $table->addOption('engine','InnoDB'); 
    $table->addOption('charset','utf8');//utf8mb4

    $table->addColumn('id', 'integer', ['unsigned' => true, 'notnull'=>true, 'autoincrement'=>true]);
    $table->addColumn('created_at', 'datetime', [ 'notnull'=>false, 'default' => null, 'comment'=>'Created timestamp']);
    $table->addColumn('updated_at', 'datetime', [ 'notnull'=>false, 'default' => null, 'comment'=>'Updated timestamp']);

    $table->addColumn('type', 'string', ['length' => 255, 'notnull'=>false, 'default' => null, 'comment' => 'order|adv_order']);
    $table->addColumn('name', 'string', ['length' => 255, 'notnull'=>false, 'default' => null, 'comment'=>'Numeration name']);
    $table->addColumn('size', 'integer', ['unsigned' => true, 'notnull'=>true, 'default' => 0, 'comment'=>'Minumum length of numeration string']);
    $table->addColumn('prefix', 'string', ['length' => 255, 'notnull'=>false, 'default' => null, 'comment'=>'Numeration prefix']);    
    $table->addColumn('current', 'integer', ['unsigned' => true, 'notnull'=>true, 'default' => 0, 'comment'=>'Current number']);
    
    $table->setPrimaryKey(['id']);
    $table->addIndex(['name'],'idx_name');
    //</editor-fold>
    
    /*
    |--------------------------------------------------------------------------
    |                             offers_categories
    |--------------------------------------------------------------------------|
    */ 
    //<editor-fold defaultstate="collapsed" desc="offers_categories"> 
    $table = $schema->createTable('offers_categories');
    $table->addOption('comment','Offers categories');
    $table->addOption('collate','utf8_unicode_ci');//utf8mb4_unicode_ci
    $table->addOption('engine','InnoDB'); 
    $table->addOption('charset','utf8');//utf8mb4
    
    $table->addColumn('id', 'integer', ['unsigned' => true, 'notnull' => true, 'autoincrement' => true]);
    $table->addColumn('created_at', 'datetime', [ 'notnull' => false, 'default' => 'CURRENT_TIMESTAMP', 'comment' => 'Created timestamp']);
    $table->addColumn('updated_at', 'datetime', [ 'notnull' => false, 'default' => 'CURRENT_TIMESTAMP', 'comment' => 'Updated timestamp']);

    $table->setPrimaryKey(['id']);
    //</editor-fold>
    
    
    /*
    |--------------------------------------------------------------------------
    |                             offers
    |--------------------------------------------------------------------------|
    */ 
    //<editor-fold defaultstate="collapsed" desc="offers"> 
    $table = $schema->createTable('offers');
    $table->addOption('comment','Offers');
    $table->addOption('collate','utf8_unicode_ci');//utf8mb4_unicode_ci
    $table->addOption('engine','InnoDB'); 
    $table->addOption('charset','utf8');//utf8mb4

    $table->addColumn('id', 'integer', ['unsigned' => true, 'notnull' => true, 'autoincrement' => true]);
    $table->addColumn('created_at', 'datetime', [ 'notnull' => false, 'default' => 'CURRENT_TIMESTAMP', 'comment' => 'Created timestamp']);
    $table->addColumn('updated_at', 'datetime', [ 'notnull' => false, 'default' => 'CURRENT_TIMESTAMP', 'comment' => 'Updated timestamp']);

    $table->addColumn('offer_category_id', 'integer', ['unsigned' => true, 'notnull' => true, 'comment' => 'Foreign key to offers_categories table']);
    $table->addColumn('leader_id', 'integer', ['unsigned' => true, 'notnull' => true, 'comment' => 'Foreign key to members table']);
    $table->addColumn('price', 'string', ['length' => 5, 'notnull' => false, 'default' => null, 'comment' => 'Price']);
    $table->addColumn('start_date', 'date', ['notnull' => false, 'default' => null, 'comment' => 'Offer start date']);
    $table->addColumn('end_date', 'date', ['notnull' => false, 'default' => null, 'comment' => 'Offer end date']);
    $table->addColumn('location', 'string', ['length' => 255, 'notnull' => false, 'default' => null, 'comment' => 'Offer location']);

    $table->setPrimaryKey(['id']);
    $table->addIndex(['offer_category_id'], 'idx_offer_category_id');
    $table->addIndex(['leader_id'], 'idx_leader_id');

    

$table->addForeignKeyConstraint(
        'offers_categories',
        ['offer_category_id'],
        ['id'],
        ['onDelete' => 'CASCADE', 'onUpdate' => 'CASCADE'],
        'fk_offers_offers_categories'
    );
    
    $table->addForeignKeyConstraint(
        'members',
        ['leader_id'],
        ['id'],
        ['onDelete' => 'CASCADE', 'onUpdate' => 'CASCADE'],
        'fk_offers_members'
    );
    
    //</editor-fold>
    
    
    /*
    |--------------------------------------------------------------------------
    |                             submissions
    |--------------------------------------------------------------------------|
    */ 
    //<editor-fold defaultstate="collapsed" desc="submissions"> 
    $table = $schema->createTable('submissions');
    $table->addOption('comment','submissions');
    $table->addOption('collate','utf8_unicode_ci');//utf8mb4_unicode_ci
    $table->addOption('engine','InnoDB'); 
    $table->addOption('charset','utf8');//utf8mb4

    $table->addColumn('id', 'integer', ['unsigned' => true, 'notnull' => true, 'autoincrement' => true]);
    $table->addColumn('created_at', 'datetime', [ 'notnull' => false, 'default' => 'CURRENT_TIMESTAMP', 'comment' => 'Created timestamp']);
    $table->addColumn('updated_at', 'datetime', [ 'notnull' => false, 'default' => 'CURRENT_TIMESTAMP', 'comment' => 'Updated timestamp']);

    $table->addColumn('full_name', 'string', ['length' => 255, 'notnull' => false, 'default' => null, 'comment' => 'Full Name']);
    $table->addColumn('email', 'string', ['length' => 255, 'notnull' => false, 'default' => null, 'comment' => 'Email']);
    $table->addColumn('phone_number', 'string', ['length' => 255, 'notnull' => false, 'default' => null, 'comment' => 'Phone Number']);
    $table->addColumn('comment', 'text', ['notnull' => false, 'default' => null, 'comment' => 'Comment']);
    $table->addColumn('offer_id', 'integer', ['unsigned' => true, 'notnull' => true, 'comment' => 'Foreign key to offers table']);
    
    $table->setPrimaryKey(['id']);
    $table->addIndex(['offer_id'], 'idx_offer_id');
    
    $table->addForeignKeyConstraint(
        'offers',
        ['offer_id'],
        ['id'],
        ['onDelete' => 'CASCADE', 'onUpdate' => 'CASCADE'],
        'fk_submissions_offers'
    );
    //</editor-fold>
    
        return $schema;
    }
}

    