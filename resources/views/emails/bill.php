<?php
use App\Logic\Core\Translations;
use App\Helpers\Core\FormatHelper;
?>

<!DOCTYPE html>
<html>
<head>

    <?php
    $paymentFrequencyMap = [
        "one_time" => "Vienreizējs ziedojums",
        "monthly" => "Katra mēneša ziedojumi",
    ];
    $localizedPaymentFrequency =
        $paymentFrequencyMap[$order->payment_frequency] ??
        $order->payment_frequency;
    ?>

    <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
    <meta http-equiv="Content-Type" content="text/html; charset=UTF-8"/>
    <title><?= htmlspecialchars($title) ?> <?= $number ?></title>
    <style>
        body {
            margin: 0;
            padding: 0;
            background-color: #f4f4f7;
            font-family: Arial, 'Helvetica Neue', Helvetica, sans-serif;
            font-size: 14px;
            color: #333;
        }

        .email-wrapper {
            width: 100%;
            background-color: #f4f4f7;
            padding: 20px 0;
        }

        .email-content {
            max-width: 700px;
            margin: 0 auto;
            background-color: #ffffff;
            border: 1px solid #e0e0e0;
            border-radius: 6px;
            overflow: hidden;
        }

        .email-header {
            background-color: #ffffff;
            padding: 20px;
            text-align: center;
            border-bottom: 1px solid #e0e0e0;
        }

        .email-header img {
            max-width: 180px;
        }

        .email-body {
            padding: 30px;
            background-color: #ffffff;
        }

        h3 {
            margin-top: 0;
            color: #00b394;
            font-size: 18px;
            margin-bottom: 20px;
        }

        .divider {
            border-top: 1px solid #e0e0e0;
            margin: 20px 0;
        }

        table {
            width: 100%;
            border-collapse: collapse;
            margin-top: 10px;
        }

        th {
            background-color: #f9f9f9;
            color: #00b394;
            text-align: left;
            padding: 10px;
            border-bottom: 1px solid #e0e0e0;
        }

        td {
            padding: 10px;
            border-bottom: 1px solid #f0f0f0;
        }

        .total-section {
            text-align: right;
            margin-top: 20px;
            font-size: 16px;
            color: #333;
        }

        .total-section b {
            color: #00b394;
        }

        .footer {
            padding: 20px;
            font-size: 12px;
            text-align: center;
            color: #999999;
            background-color: #f9f9f9;
            border-top: 1px solid #e0e0e0;
        }
    </style>
</head>

<body>
<div class="email-wrapper">
    <div class="email-content">

        <div class="email-header">
            <img src="<?= asset("img/logo/logo.png") ?>" alt="Logo"/>
        </div>

        <div class="email-body">
            <h3><?= Translations::get($title) ?> <?= $number ?></h3>

            <div class="divider"></div>

            <table>
                <tr>
                    <th><?= Translations::get("Ziedojuma Veids") ?></th>
                    <th><?= Translations::get("Ziedojuma Apjoms") ?></th>
                </tr>
                <tr>
                    <td><?= htmlspecialchars($localizedPaymentFrequency) ?></td>
                    <td><?= FormatHelper::money($order->total) ?></td>
                </tr>
            </table>

            <div class="total-section">
                <b><?= Translations::get(
                    "Ziedojuma Apjoms"
                ) ?>:</b> <?= FormatHelper::money($order->total) ?>
            </div>

            <div class="divider"></div>

            <!-- Optional additional content -->

        </div>

        <div class="footer">
            &copy; <?= date("Y") ?> <?= htmlspecialchars(
     $company_requisites["company_name"]
 ) ?>. Visi tiesības aizsargātas.
        </div>

    </div>
</div>
</body>
</html>
