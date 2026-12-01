<?php

Route::group(['prefix' => 'users'], function (){

    Route::post('search', 'UsersController@search');
    Route::post('actions', 'UsersController@actions');

});

Route::group(['prefix' => 'meta_data'], function () {
    
    Route::post('search','MetaDataController@search');
    Route::post('actions','MetaDataController@actions');
    
});

Route::group(['prefix' => 'translations'], function () {
    
    Route::post('search','TranslationsController@search');
    Route::post('actions','TranslationsController@actions');
    
});

Route::group(['prefix' => 'settings'], function () {
    
    Route::post('actions','SettingsController@actions');
    
});

Route::group(['prefix' => 'members'], function (){

    Route::post('search', 'MembersController@search');
    Route::post('actions', 'MembersController@actions');

});

Route::group(['prefix' => 'blogs'], function (){

    Route::post('search', 'BlogsController@search');
    Route::post('actions', 'BlogsController@actions');

});

Route::group(['prefix' => 'newsletter'], function (){

    Route::post('search', 'NewsletterController@search');
}); 

Route::group(['namespace' => 'Orders', 'prefix' => 'orders'], function () {
 
    Route::post('search', 'OrdersController@search');
    Route::post('actions', 'OrdersController@actions');
    
});

Route::group(['prefix' => 'offers_categories'], function () {
    Route::post('search', 'OffersCategoriesController@search');
    Route::post('actions', 'OffersCategoriesController@actions');
});

Route::group(['prefix' => 'offers'], function () {
    Route::post('search', 'OffersController@search');
    Route::post('actions', 'OffersController@actions');
});

Route::group(['prefix' => 'submissions'], function () {
    Route::post('search', 'SubmissionsController@search');
});