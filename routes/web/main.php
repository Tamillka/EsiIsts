<?php

Route::get('/', 'PublicPagesController@main');  



Route::group(['middleware' => 'check_lang'], function () {
    Route::get('{lang}', 'PublicPagesController@home');
    //Auth pages
//    Route::group(['middleware' => 'guest'],function () {
//        Route::get('{lang}/login', 'AuthPagesController@login');
//        Route::get('{lang}/registration', 'AuthPagesController@registration');
//        Route::get('{lang}/email_confirmation/{code}', 'AuthPagesController@emailConfirmation');
//        Route::get('{lang}/resend_email_confirmation', 'AuthPagesController@resendEmailConfirmation');
//        Route::get('{lang}/forgot_password', 'AuthPagesController@forgotPassword');
//        Route::get('{lang}/password_reset/{token}', 'AuthPagesController@passwordReset');
//        Route::get('{lang}/account_merge', 'AuthPagesController@accountMerge');
//    });    
    
    
    Route::get('{lang}/home', 'PublicPagesController@home');
    Route::get('{lang}/par-mums', 'PublicPagesController@aboutUs');
    Route::get('{lang}/paveiktais', 'PublicPagesController@haveDone');
    Route::get('{lang}/mes-piedavajam', 'PublicPagesController@offer');
    Route::get('{lang}/ziedot', 'PublicPagesController@donation');
    Route::get('{lang}/privatumu-politika', 'PublicPagesController@privacyPolicy');
    Route::get('{lang}/paveiktais/{id}', 'PublicPagesController@blogEntry');
    Route::get('{lang}/offer', 'PublicPagesController@offer');
    Route::get('{lang}/offer/{id}', 'PublicPagesController@offerEntry');
}); 
 
//Route::group(['middleware' => ['check_lang', 'auth']],function () {
//    Route::get('{lang}/profile', 'InternalPagesController@profile');
//});
