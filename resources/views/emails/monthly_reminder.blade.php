<!DOCTYPE html>
<html lang="lv">
<head>
    <meta charset="UTF-8">
    <title>Atgādinājums par ziedojumu</title>
</head>
<body style="margin: 0; padding: 0; background-color: #f7f7f7; font-family: 'Poppins', sans-serif; color: #1f2937;">

    <div style="max-width: 600px; margin: 40px auto; background-color: #ffffff; border-radius: 32px; padding: 40px; box-shadow: 0 2px 8px rgba(0,0,0,0.05);">

        <h1 style="font-size: 24px; font-weight: 600; margin-bottom: 20px; color: #1f2937;">
            Sveicināti, {{ $order->contact_data['name'] ?? 'draugs' }}!
        </h1>

        <p style="font-size: 16px; line-height: 1.6; margin-bottom: 20px;">
            Šis ir atgādinājums par Jūsu ziedojumu pasūtījumam
            <strong>Nr. {{ $order->order_number ?? $order->adv_number }}</strong>.
        </p>

        <p style="font-size: 16px; line-height: 1.6; margin-bottom: 30px;">
            Kopējā summa:
            <strong>{{ number_format($order->total, 2) }} €</strong>
        </p>

        <div style="text-align: center; margin-bottom: 40px;">
            <a href="https://esiists.dobinnovations.lv/ziedot"
               style="display: inline-block; background-color: #FF8166; color: #ffffff; padding: 15px 30px; border-radius: 50px; text-decoration: none; font-size: 16px; font-weight: 600;">
                Ziedot Tagad
            </a>
        </div>

        <p style="font-size: 14px; line-height: 1.5; color: #6b7280;">
            Paldies, ka atbalstāt mūsu organizāciju un palīdzat bērniem un jauniešiem uzlabot viņu veselību un nākotni.
        </p>

    </div>

</body>
</html>
