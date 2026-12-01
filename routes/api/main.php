<?php

Route::group(['prefix' => 'contact_form'], function () {

    Route::post('send','ContactFormController@send');  
    
});

Route::post('search','SearchController@search');

Route::group(['prefix' => 'registration', 'middleware' => 'guest'], function () {
    
    Route::post('actions','RegistrationController@actions');
    
});

Route::group(['prefix' => 'users', 'middleware' => 'auth'], function () {
    
    Route::post('actions','UsersController@actions');
    
});

Route::group(['prefix' => 'cookies'], function () {
    
    Route::post('actions','CookiesController@actions');
    
});

Route::group(['prefix' => 'members'], function () {

    Route::post('search', 'MembersEntriesController@search');

});

Route::group(['prefix' => 'blogs'], function () {

    Route::post('search', 'BlogsEntriesController@search');

});

Route::group(['prefix' => 'checkout'], function (){

    Route::post('actions','CheckoutController@actions'); 
    Route::get('success','CheckoutController@success'); 
    Route::get('failure','CheckoutController@failure'); 

}); 

Route::group(['prefix' => 'offer'], function () {

    Route::post('search', 'OfferEntriesController@search');  
    
});

Route::group(['prefix' => 'submissions'], function () {

    Route::post('send','SubmissionsController@send'); 
    Route::post('search', 'SubmissionsController@search');
    Route::post('actions', 'SubmissionsController@actions');
    
});