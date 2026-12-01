<?php
namespace App\Logic\Main;

use Illuminate\Http\Request;

use App\Models\Main\Submission;

class Submissions
{

    /**
     * create
     *
     */
    public static function create(Request $request) : Submission {
    //<editor-fold defaultstate="collapsed" desc="create">

        $exists = Submission::where('email', $request->email)
            ->where('phone_number', $request->phone_number)
            ->where('offer_id', $request->offer_id)
            ->exists();

        if ($exists) {
            abort(422, 'Šāda pieteikuma kombinācija (e-pasts + tālrunis) jau eksistē.');
        }

        $submission = new Submission;
        $submission->full_name = $request->full_name;
        $submission->email = $request->email;
        $submission->phone_number = $request->phone_number;
        $submission->comment = $request->comment;
        $submission->offer_id = $request->offer_id;

        $submission->save();

        return $submission;
    //</editor-fold>
    }
    
    public static function delete(Submission $submission): bool {
    //<editor-fold defaultstate="collapsed" desc="delete">
        $user = auth()->user();
        if (!$user) {
            abort(403, 'Unauthorized');
        }

        $submission->delete();

        return true;
    //</editor-fold>
    }

} 