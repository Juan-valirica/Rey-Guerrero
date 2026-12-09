<?php
/* ═══════════════════════════════════════════════════════════════════
   REY GUERRERO · api/_email-templates.php
   Templates HTML compartidas entre contact.php (envío real) y
   contact-preview.php (vista previa en browser).
═══════════════════════════════════════════════════════════════════ */

if (!function_exists('escape')) {
    function escape($v) {
        return htmlspecialchars(trim((string)$v), ENT_QUOTES, 'UTF-8');
    }
}


/* ═══════════════════════════════════════════════════════════════════
   CAMPOS del email — compartidos por la versión HTML y la de texto plano
   para que ninguna de las dos se quede sin los datos del formulario.
═══════════════════════════════════════════════════════════════════ */
function contact_core_fields($data) {
    return array_filter([
        'Nombre'       => $data['nombre'],
        'Email'        => $data['email'],
        'Teléfono'     => $data['telefono'],
        'Organización' => $data['organizacion'],
    ], fn($v) => $v !== '' && $v !== null);
}

function contact_extra_fields($data) {
    $extraFields = [];
    if ($data['asunto'] === 'reserva') {
        $extraFields = [
            'Fecha'    => $data['fecha'],
            'Hora'     => $data['hora'],
            'Personas' => $data['personas'],
            'Ocasión'  => $data['ocasion'],
        ];
    } elseif (in_array($data['asunto'], ['invitar-chef', 'invitar-investigador', 'catering'])) {
        $extraFields = [
            'Fecha del evento'     => $data['evento_fecha'],
            'Ciudad'               => $data['ciudad'],
            'Asistentes estimados' => $data['asistentes'],
            'Presupuesto'          => $data['presupuesto'],
        ];
    } elseif ($data['asunto'] === 'experiencia') {
        $extraFields = [
            'Tipo de experiencia' => $data['experiencia_tipo'] ?: $data['tipo'],
            'Fecha deseada'       => $data['experiencia_fecha'],
        ];
    } elseif ($data['asunto'] === 'prensa') {
        $extraFields = [
            'Tipo de cobertura' => $data['prensa_tipo'],
            'Deadline editorial'=> $data['prensa_deadline'],
        ];
    } elseif ($data['asunto'] === 'alianza') {
        $extraFields = [
            'Presupuesto referencial' => $data['presupuesto'],
        ];
    }
    return array_filter($extraFields, fn($v) => $v !== '' && $v !== null);
}


/* ═══════════════════════════════════════════════════════════════════
   HTML EMAIL TEMPLATE — operador
═══════════════════════════════════════════════════════════════════ */
function build_html_operator($data, $meta, $C) {
    $brandGold = '#C8601E';
    $brandFire = '#D9531E';
    $brandDark = '#0A0807';
    $textLight = '#F5F1EB';

    $coreFields  = contact_core_fields($data);
    $extraFields = contact_extra_fields($data);

    $html = '<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Nueva solicitud · ' . escape($meta['label']) . '</title>
<style>
  @media (max-width:620px){.wrap{width:100%!important}.pad{padding:24px!important}.h1{font-size:24px!important}}
</style>
</head>
<body style="margin:0;padding:0;background:#1a1612;font-family:-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,sans-serif;">

<div style="display:none;max-height:0;overflow:hidden;color:#1a1612;">' . escape($meta['label']) . ' de ' . escape($data['nombre']) . ' — respuesta en menos de 24h.</div>

<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#1a1612;padding:40px 16px;">
  <tr><td align="center">

    <table class="wrap" role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" style="background:' . $brandDark . ';border-radius:6px;overflow:hidden;max-width:600px;">

      <tr><td style="background:linear-gradient(90deg,' . $brandFire . ' 0%,' . $brandGold . ' 100%);padding:4px;"></td></tr>

      <tr><td class="pad" style="padding:40px 40px 24px;">
        <table role="presentation" width="100%"><tr>
          <td style="vertical-align:middle;">
            <span style="font-family:Georgia,serif;font-size:20px;color:' . $textLight . ';letter-spacing:0.5px;">Rey Guerrero</span>
          </td>
          <td align="right" style="vertical-align:middle;">
            <span style="display:inline-block;background:rgba(200,96,30,0.18);color:' . $brandGold . ';font-size:11px;text-transform:uppercase;letter-spacing:2px;padding:6px 12px;border-radius:999px;border:1px solid rgba(200,96,30,0.4);">' . escape($meta['label']) . '</span>
          </td>
        </tr></table>
      </td></tr>

      <tr><td class="pad" style="padding:0 40px 24px;">
        <h1 class="h1" style="margin:0;font-family:Georgia,serif;font-weight:500;font-size:30px;line-height:1.2;color:' . $textLight . ';letter-spacing:-0.5px;">
          Nueva solicitud<br><span style="color:' . $brandGold . ';font-style:italic;">de ' . escape($data['nombre']) . '</span>
        </h1>
      </td></tr>

      <tr><td class="pad" style="padding:0 40px 32px;">
        <table role="presentation" width="100%" style="background:rgba(255,255,255,0.03);border-left:3px solid ' . $brandGold . ';">
          <tr><td style="padding:22px 26px;">
            <div style="font-family:Georgia,serif;font-style:italic;font-size:16px;line-height:1.6;color:' . $textLight . ';opacity:0.92;">
              ' . nl2br(escape($data['mensaje'])) . '
            </div>
          </td></tr>
        </table>
      </td></tr>

      <tr><td class="pad" style="padding:0 40px 16px;">
        <p style="margin:0 0 14px;font-size:11px;text-transform:uppercase;letter-spacing:2.5px;color:' . $brandGold . ';font-weight:500;">Datos de contacto</p>
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;">';

    foreach ($coreFields as $label => $value) {
        $html .= '<tr>
          <td style="padding:10px 0;border-bottom:1px solid rgba(255,255,255,0.06);font-size:11px;text-transform:uppercase;letter-spacing:1.5px;color:rgba(245,241,235,0.45);width:38%;vertical-align:top;">' . escape($label) . '</td>
          <td style="padding:10px 0;border-bottom:1px solid rgba(255,255,255,0.06);font-size:14px;color:' . $textLight . ';">' . escape($value) . '</td>
        </tr>';
    }

    $html .= '</table>
      </td></tr>';

    if (!empty($extraFields)) {
        $html .= '<tr><td class="pad" style="padding:20px 40px 16px;">
          <p style="margin:0 0 14px;font-size:11px;text-transform:uppercase;letter-spacing:2.5px;color:' . $brandGold . ';font-weight:500;">Detalles específicos</p>
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;">';
        foreach ($extraFields as $label => $value) {
            $html .= '<tr>
              <td style="padding:10px 0;border-bottom:1px solid rgba(255,255,255,0.06);font-size:11px;text-transform:uppercase;letter-spacing:1.5px;color:rgba(245,241,235,0.45);width:38%;vertical-align:top;">' . escape($label) . '</td>
              <td style="padding:10px 0;border-bottom:1px solid rgba(255,255,255,0.06);font-size:14px;color:' . $textLight . ';">' . escape($value) . '</td>
            </tr>';
        }
        $html .= '</table>
        </td></tr>';
    }

    $replySubject = rawurlencode('Re: tu solicitud en reyguerrero.co');
    $html .= '<tr><td class="pad" style="padding:32px 40px;">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
          <tr>
            <td align="center" style="border-radius:4px;background:' . $brandGold . ';">
              <a href="mailto:' . escape($data['email']) . '?subject=' . $replySubject . '" style="display:inline-block;padding:14px 28px;font-family:Arial,sans-serif;font-size:13px;font-weight:600;text-transform:uppercase;letter-spacing:1.5px;color:' . $brandDark . ';text-decoration:none;">
                Responder directo a ' . escape($data['nombre']) . '
              </a>
            </td>
          </tr>
        </table>
      </td></tr>';

    $html .= '<tr><td class="pad" style="padding:0 40px 32px;">
        <table role="presentation" width="100%" style="background:rgba(255,255,255,0.02);border-radius:4px;">
          <tr><td style="padding:16px 20px;">
            <p style="margin:0;font-family:ui-monospace,Menlo,monospace;font-size:11px;line-height:1.7;color:rgba(245,241,235,0.4);">
              <strong style="color:rgba(245,241,235,0.6);">asunto:</strong> ' . escape($data['asunto']) . ($data['tipo'] ? ' · tipo: ' . escape($data['tipo']) : '') . '<br>
              <strong style="color:rgba(245,241,235,0.6);">enviado:</strong> ' . escape($data['submitted_at']) . '<br>
              <strong style="color:rgba(245,241,235,0.6);">desde:</strong> ' . escape($data['source_path'] ?: '—') . '<br>
              <strong style="color:rgba(245,241,235,0.6);">IP:</strong> ' . escape($data['ip']) . '
            </p>
          </td></tr>
        </table>
      </td></tr>

      <tr><td style="padding:24px 40px 32px;border-top:1px solid rgba(255,255,255,0.06);text-align:center;">
        <p style="margin:0;font-family:Georgia,serif;font-style:italic;font-size:13px;color:rgba(245,241,235,0.35);">
          Hecho con fuego y memoria. <span style="color:' . $brandGold . ';">✦</span>
        </p>
        <p style="margin:8px 0 0;font-size:11px;color:rgba(245,241,235,0.25);">
          <a href="' . escape($C['site_url']) . '" style="color:' . $brandGold . ';text-decoration:none;">reyguerrero.co</a>
        </p>
      </td></tr>

    </table>
  </td></tr>
</table>
</body>
</html>';

    return $html;
}


/* ═══════════════════════════════════════════════════════════════════
   HTML EMAIL TEMPLATE — confirmación al usuario (voz Rey)
═══════════════════════════════════════════════════════════════════ */
function build_html_user($data, $meta, $C) {
    $brandGold = '#C8601E';
    $brandFire = '#D9531E';
    $brandDark = '#0A0807';
    $textLight = '#F5F1EB';

    $greetings = [
        'reserva'              => '¡Listo! Tu solicitud de mesa está en proceso.',
        'invitar-chef'         => 'Tu invitación llegó. Rey la revisará personalmente.',
        'invitar-investigador' => 'Tu solicitud de conferencia está en revisión.',
        'experiencia'          => 'Estamos diseñando tu experiencia.',
        'catering'             => 'Recibimos tu solicitud de catering.',
        'prensa'               => 'Tu solicitud de prensa fue recibida.',
        'alianza'              => 'Tu propuesta de alianza nos llegó.',
        'libro'                => 'Tu pedido del libro está en camino.',
    ];
    $title = $greetings[$data['asunto']] ?? 'Recibimos tu mensaje.';

    $times = [
        'reserva'      => 'menos de 4 horas hábiles',
        'prensa'       => 'el mismo día hábil',
        'invitar-chef' => '24 a 48 horas hábiles',
        'catering'     => '24 a 48 horas hábiles',
        'libro'        => 'menos de 24 horas hábiles',
    ];
    $time = $times[$data['asunto']] ?? 'menos de 24 horas hábiles';

    $html = '<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Recibimos tu mensaje · Rey Guerrero</title>
<style>@media (max-width:620px){.wrap{width:100%!important}.pad{padding:28px!important}}</style>
</head>
<body style="margin:0;padding:0;background:#1a1612;font-family:-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,sans-serif;">
<div style="display:none;max-height:0;overflow:hidden;color:#1a1612;">Recibimos tu mensaje. Te respondemos en ' . escape($time) . '.</div>

<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#1a1612;padding:40px 16px;">
  <tr><td align="center">

    <table class="wrap" role="presentation" width="560" cellpadding="0" cellspacing="0" border="0" style="background:' . $brandDark . ';border-radius:6px;overflow:hidden;max-width:560px;">

      <tr><td style="background:linear-gradient(90deg,' . $brandFire . ' 0%,' . $brandGold . ' 100%);padding:4px;"></td></tr>

      <tr><td class="pad" style="padding:48px 40px 24px;text-align:center;">
        <div style="display:inline-block;width:52px;height:52px;border-radius:50%;background:rgba(237,162,59,0.12);line-height:52px;margin-bottom:24px;">
          <span style="font-size:24px;color:' . $brandGold . ';">✦</span>
        </div>
        <p style="margin:0 0 12px;font-size:11px;text-transform:uppercase;letter-spacing:3px;color:' . $brandGold . ';font-weight:500;">Mensaje recibido</p>
        <h1 style="margin:0;font-family:Georgia,serif;font-weight:500;font-size:26px;line-height:1.25;color:' . $textLight . ';letter-spacing:-0.5px;">
          ' . escape($title) . '
        </h1>
      </td></tr>

      <tr><td class="pad" style="padding:0 40px 32px;text-align:center;">
        <p style="margin:0;font-family:Georgia,serif;font-style:italic;font-size:16px;line-height:1.6;color:rgba(245,241,235,0.78);">
          Hola ' . escape($data['nombre']) . ', soy del equipo de Rey. <br>
          Te respondemos en <strong style="color:' . $brandGold . ';font-style:normal;">' . escape($time) . '</strong>. Si vas con afán, escribime directo por WhatsApp.
        </p>
      </td></tr>

      <tr><td class="pad" style="padding:0 40px 32px;">
        <p style="margin:0 0 10px;font-size:11px;text-transform:uppercase;letter-spacing:2px;color:rgba(245,241,235,0.4);">Lo que recibimos</p>
        <table role="presentation" width="100%" style="background:rgba(255,255,255,0.03);border-radius:4px;">
          <tr><td style="padding:18px 22px;font-family:Georgia,serif;font-style:italic;font-size:14px;line-height:1.6;color:rgba(245,241,235,0.85);">
            ' . nl2br(escape($data['mensaje'])) . '
          </td></tr>
        </table>
      </td></tr>

      <tr><td class="pad" style="padding:0 40px 40px;text-align:center;">
        <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin:0 auto;">
          <tr>
            <td style="border-radius:4px;background:transparent;border:1px solid rgba(200,96,30,0.5);">
              <a href="https://wa.me/573194815296" style="display:inline-block;padding:13px 26px;font-family:Arial,sans-serif;font-size:13px;font-weight:600;text-transform:uppercase;letter-spacing:1.2px;color:' . $brandGold . ';text-decoration:none;">
                WhatsApp directo
              </a>
            </td>
          </tr>
        </table>
      </td></tr>

      <tr><td style="padding:24px 40px 32px;border-top:1px solid rgba(255,255,255,0.06);text-align:center;">
        <p style="margin:0 0 6px;font-family:Georgia,serif;font-style:italic;font-size:13px;color:rgba(245,241,235,0.40);">
          Rey Guerrero · Calle 77 #14-24, Bogotá
        </p>
        <p style="margin:0;font-size:11px;color:rgba(245,241,235,0.25);">
          <a href="' . escape($C['site_url']) . '" style="color:' . $brandGold . ';text-decoration:none;">reyguerrero.co</a>
        </p>
      </td></tr>

    </table>
  </td></tr>
</table>
</body>
</html>';

    return $html;
}


/* ═══════════════════════════════════════════════════════════════════
   PLAIN TEXT fallback (operador)
═══════════════════════════════════════════════════════════════════ */
function build_plain_operator($data, $meta) {
    $lines = [
        '═══════════════════════════════════════════',
        'NUEVA SOLICITUD — ' . strtoupper($meta['label']),
        '═══════════════════════════════════════════',
        '',
        'De: ' . $data['nombre'] . ' <' . $data['email'] . '>',
        $data['telefono']     ? 'Tel: ' . $data['telefono'] : null,
        $data['organizacion'] ? 'Org: ' . $data['organizacion'] : null,
        '',
        '── Mensaje ──',
        $data['mensaje'],
        '',
    ];
    $extraFields = contact_extra_fields($data);
    if ($extraFields) {
        $lines[] = '── ' . $meta['label'] . ' ──';
        foreach ($extraFields as $label => $value) {
            $lines[] = $label . ': ' . $value;
        }
        $lines[] = '';
    }
    $lines[] = '── Meta ──';
    $lines[] = 'Asunto: ' . $data['asunto'] . ($data['tipo'] ? ' / ' . $data['tipo'] : '');
    $lines[] = 'Enviado: ' . $data['submitted_at'];
    $lines[] = 'Desde: ' . ($data['source_path'] ?: '—');
    $lines[] = 'IP: ' . $data['ip'];
    $lines[] = '';
    $lines[] = '— reyguerrero.co';

    return implode("\n", array_filter($lines, fn($l) => $l !== null));
}
