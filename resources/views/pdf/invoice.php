<?php
use App\Helpers\Core\FormatHelper;
use App\Helpers\Core\DateHelper;
use Illuminate\Support\Arr;

// Correctly use the Arr class
?>

<!DOCTYPE html>
<html>

<head>
  <title><?= $order->order_number ?? "undefined number" ?></title>
  <meta charset="utf-8">
  <style>
    body {
      font-family: DejaVu Sans, sans-serif;
      font-size: 12px;
      margin: 0;
      padding: 20px;
      background: #f9f9f9;
    }

    .container {
      max-width: 700px;
      margin: auto;
      background: #ffffff;
      padding: 20px;
      border: 1px solid #ddd;
    }

    .header {
      text-align: center;
      padding-bottom: 20px;
      border-bottom: 2px solid #000;
    }

    .header img {
      max-width: 200px;
    }

    .top-line, .bill-number, .order-number {
      margin: 10px 0;
      font-weight: bold;
    }

    table {
      width: 100%;
      border-collapse: collapse;
      margin-bottom: 20px;
    }

    th, td {
      padding: 8px;
      border: 1px solid #000;
    }

    th {
      background: #f0f0f0;
      text-align: left;
    }

    .text-align-center {
      text-align: center;
    }

    .line {
      border-top: 1px solid #000;
      margin: 10px 0;
    }

    .summary-table td {
      border: none;
      padding: 5px 0;
    }

    .bank-details, .footer-note {
      font-size: 11px;
      color: #555;
    }

    .amount-words {
      font-style: italic;
    }

  </style>
</head>

<body>

  <div class="container">

    <div class="header">
      <img src="<?= asset("img/logo/logo.png") ?>" alt="Company Logo">
    </div>

    <div class="top-line"><?= $company_requisites["company_name"] ?></div>
    <div><?= $order->contact_data["name"] ?? "undefined name" ?> <?= $order
     ->contact_data["surname"] ?? "undefined surname" ?></div>

    <div class="bill-number">
      <?php if (!$order->order_number): ?>
        Pirmsrēķins Nr. <?= $order->adv_number ?>
      <?php else: ?>
        Rēķins Nr. <?= $order->order_number ?>
      <?php endif; ?>
    </div>

    <table>
      <tr>
        <th colspan="2">Pakalpojuma sniedzējs</th>
        <th colspan="2">Maksātājs</th>
      </tr>
      <tr>
        <td>Nosaukums</td>
        <td><?= $company_requisites["company_name"] ?></td>
        <td>Vārds</td>
        <td><?= $order->contact_data["name"] ?? "undefined name" ?></td>
      </tr>
      <tr>
        <td>Reģ. Nr.</td>
        <td><?= $company_requisites["registration_number"] ?></td>
        <td>Uzvārds</td>
        <td><?= $order->contact_data["surname"] ?? "undefined surname" ?></td>
      </tr>
      <tr>
        <td>Adrese</td>
        <td><?= $company_requisites["legal_address"] ?></td>
        <td>E-pasts</td>
        <td><?= $order->contact_data["email"] ?></td>
      </tr>
      <tr>
        <td>Tālrunis</td>
        <td><?= $company_requisites["phone"] ?></td>
        <td>Maksāšanas metode</td>
        <td><?= ucfirst($order["payment_method"]) ?></td>

      </tr>
      <tr>
        <td>E-pasts</td>
        <td><?= $company_requisites["email"] ?></td>
        <td colspan="2"></td>
      </tr>
    </table>

    <?php
    $paymentFrequencyMap = [
        "one_time" => "Vienreizējs ziedojums",
        "monthly" => "Katra mēneša ziedojumi",
    ];
    $localizedPaymentFrequency =
        $paymentFrequencyMap[$order->payment_frequency] ??
        $order->payment_frequency;
    ?>

    <table>
      <tr>
        <th>Nosaukums</th>
        <th>Cena</th>
      </tr>
      <tr>
        <td><?= htmlspecialchars($localizedPaymentFrequency) ?></td>
        <td class="text-align-center"><?= FormatHelper::money(
            $order->total
        ) ?></td>
      </tr>
    </table>

    <table class="summary-table">
      <tr>
        <?php if (!$order->order_number): ?>
          <td style="text-align:right;"><b>Summa apmaksai:</b></td>
        <?php else: ?>
          <td style="text-align:right;"><b>Summa apmaksāta:</b></td>
        <?php endif; ?>
        <td class="text-align-center"><b><?= FormatHelper::money(
            $order->total
        ) ?></b></td>
      </tr>
    </table>

    <div class="amount-words">
      <?php if (!$order->order_number): ?>
        <b>Summa apmaksai vārdiem:</b>
      <?php else: ?>
        <b>Summa apmaksāta vārdiem:</b>
      <?php endif; ?>
      <?= FormatHelper::moneyToWords($order->total) ?>
    </div>

    <div class="line"></div>

    <div class="bank-details">
      <?= $company_requisites["bank"] ?> <?= $company_requisites[
     "bank_account"
 ] ?> <?= $company_requisites["vat_number"] ?>
    </div>

    <div class="line"></div>

    <?php if ($order->order_number): ?>
      <div class="footer-note">
        <b><?= $sent_email["subject_lv"] ?></b>
        <div style="margin-top: 10px;"><?= $sent_email["message_lv"] ?></div>
      </div>
    <?php endif; ?>

    <div style="margin-top: 20px;">Ar cieņu,<br><?= $company_requisites[
        "company_name"
    ] ?></div>

  </div>

</body>
</html>
