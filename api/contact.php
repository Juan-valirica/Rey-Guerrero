<?php
/* ═══════════════════════════════════════════════════════════════════
   REY GUERRERO · api/contact.php
   Endpoint POST que recibe el formulario de /contacto/, envía email
   HTML al operador + confirmación al usuario, devuelve JSON al front.

   Requiere PHP 7.4+ y mail() habilitado (default en cPanel).

   Test rápido:
     curl -X POST https://reyguerrero.co/api/contact.php \
       -F "nombre=Test" -F "email=test@ejemplo.com" \
       -F "mensaje=Hola Rey, esto es una prueba con mensaje largo." \
       -F "asunto=reserva" -F "consent=1"
═══════════════════════════════════════════════════════════════════ */

/* ── CONFIG · producción reyguerrero.co ───────────────────────────── */
$CONFIG = [
    'recipient'    => 'gerencia@reyguerrero.co',    // destino del email operador
    // Única cuenta de correo del dominio: se usa también como remitente, así
    // mail() firma con -f desde una casilla que sí existe y el SPF valida.
    // En el aviso al operador el Reply-To apunta a quien escribió, y en la
    // confirmación al usuario las respuestas llegan directo a gerencia.
    'from_email'   => 'gerencia@reyguerrero.co',
    'from_name'    => 'Rey Guerrero · Web',
    'site_url'     => 'https://reyguerrero.co',
    'site_name'    => 'Rey Guerrero',
    'logo_url'     => 'https://reyguerrero.co/assets/logo/RG-_LOGO-LIGHT.svg',
    'reply_user'   => true,                          // enviar confirmación al usuario
];

/* Redirect a /gracias/ derivado de la ubicación real del endpoint
   (<base>/api/contact.php → <base>/gracias/). Así funciona igual servido
   desde la raíz del dominio que desde un subdirectorio de staging, y sirve
   tanto al formulario de /contacto/ como al de catering en la home. */
$CONFIG['redirect_base'] = rtrim(str_replace('\\', '/', dirname(dirname($_SERVER['SCRIPT_NAME'] ?? '/api/contact.php'))), '/') . '/gracias/';


/* ── Templates compartidas (vista preview las reusa) ──────────────── */
require __DIR__ . '/_email-templates.php';

/* ── Headers de respuesta + helpers ───────────────────────────────── */
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');

function respond($status, $payload) {
    http_response_code($status);
    echo json_encode($payload, JSON_UNESCAPED_UNICODE);
    exit;
}

function clean($v) {
    return trim((string)$v);
}
// escape() viene de _email-templates.php


/* ── Method check ─────────────────────────────────────────────────── */
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    respond(405, ['ok' => false, 'error' => 'method-not-allowed']);
}

/* ── Honeypot anti-spam silencioso ────────────────────────────────── */
if (!empty($_POST['website'] ?? '')) {
    respond(200, ['ok' => true, 'redirect' => $CONFIG['redirect_base']]);
}

/* ── Validación de campos requeridos ──────────────────────────────── */
$nombre  = clean($_POST['nombre']  ?? '');
$email   = clean($_POST['email']   ?? '');
$mensaje = clean($_POST['mensaje'] ?? '');
$consent = clean($_POST['consent'] ?? '');

if ($nombre === '')                              respond(422, ['ok' => false, 'error' => 'missing-nombre']);
if (!filter_var($email, FILTER_VALIDATE_EMAIL))  respond(422, ['ok' => false, 'error' => 'invalid-email']);
if ($consent === '')                             respond(422, ['ok' => false, 'error' => 'missing-consent']);

$asunto = clean($_POST['asunto'] ?? 'general');
if ($asunto !== 'reserva' && strlen($mensaje) < 20) {
    respond(422, ['ok' => false, 'error' => 'mensaje-too-short']);
}


/* ── Recolección de todos los campos ──────────────────────────────── */
$data = [
    'asunto'           => $asunto,
    'tipo'             => clean($_POST['tipo'] ?? ''),
    'nombre'           => $nombre,
    'email'            => $email,
    'telefono'         => clean($_POST['telefono'] ?? ''),
    'organizacion'     => clean($_POST['organizacion'] ?? ''),
    'mensaje'          => $mensaje !== '' ? $mensaje : '(sin mensaje adicional)',
    // Reserva
    'fecha'            => clean($_POST['fecha'] ?? ''),
    'hora'             => clean($_POST['hora'] ?? ''),
    'personas'         => clean($_POST['personas'] ?? ''),
    'ocasion'          => clean($_POST['ocasion'] ?? ''),
    // Invitar chef / investigador
    'evento_fecha'     => clean($_POST['evento_fecha'] ?? ''),
    'ciudad'           => clean($_POST['ciudad'] ?? ''),
    'asistentes'       => clean($_POST['asistentes'] ?? ''),
    'presupuesto'      => clean($_POST['presupuesto'] ?? ''),
    // Experiencia
    'experiencia_tipo' => clean($_POST['experiencia_tipo'] ?? ''),
    'experiencia_fecha'=> clean($_POST['experiencia_fecha'] ?? ''),
    // Prensa
    'prensa_tipo'      => clean($_POST['prensa_tipo'] ?? ''),
    'prensa_deadline'  => clean($_POST['prensa_deadline'] ?? ''),
    // Meta
    'source_path'      => clean($_POST['source_path'] ?? ''),
    'submitted_at'     => date('Y-m-d H:i:s'),
    'ip'               => $_SERVER['REMOTE_ADDR'] ?? '—',
    'user_agent'       => substr($_SERVER['HTTP_USER_AGENT'] ?? '—', 0, 200),
];

/* ── Mapa asunto → labels y subjects ──────────────────────────────── */
$ASUNTO_MAP = [
    'reserva'              => ['label' => 'Reserva',               'subject' => 'Nueva reserva'],
    'invitar-chef'         => ['label' => 'Invitar como chef',     'subject' => 'Invitación al chef'],
    'invitar-investigador' => ['label' => 'Solicitar conferencia', 'subject' => 'Solicitud de conferencia'],
    'experiencia'          => ['label' => 'Experiencia',           'subject' => 'Solicitud de experiencia'],
    'catering'             => ['label' => 'Catering & Eventos',    'subject' => 'Solicitud de catering'],
    'prensa'               => ['label' => 'Prensa',                'subject' => 'Solicitud de prensa'],
    'alianza'              => ['label' => 'Alianza',               'subject' => 'Propuesta de alianza'],
    'libro'                => ['label' => 'Compra del libro',      'subject' => 'Pedido del libro'],
    'general'              => ['label' => 'Contacto general',      'subject' => 'Nuevo mensaje'],
    'default'              => ['label' => 'Contacto general',      'subject' => 'Nuevo mensaje'],
];
$meta = $ASUNTO_MAP[$data['asunto']] ?? $ASUNTO_MAP['default'];


/* ═══════════════════════════════════════════════════════════════════
   ENVÍO de email multipart (html + plain)
═══════════════════════════════════════════════════════════════════ */
function send_email($to, $subject, $html, $plain, $C, $replyTo = null) {
    $boundary = 'bnd_' . md5(uniqid('', true));

    $headers  = "From: " . $C['from_name'] . " <" . $C['from_email'] . ">\r\n";
    if ($replyTo) {
        $headers .= "Reply-To: " . $replyTo . "\r\n";
    }
    $headers .= "MIME-Version: 1.0\r\n";
    $headers .= "Content-Type: multipart/alternative; boundary=\"$boundary\"\r\n";
    $headers .= "X-Mailer: ReyGuerrero/contact.php\r\n";

    $body  = "--$boundary\r\n";
    $body .= "Content-Type: text/plain; charset=UTF-8\r\n";
    $body .= "Content-Transfer-Encoding: 8bit\r\n\r\n";
    $body .= $plain . "\r\n\r\n";
    $body .= "--$boundary\r\n";
    $body .= "Content-Type: text/html; charset=UTF-8\r\n";
    $body .= "Content-Transfer-Encoding: 8bit\r\n\r\n";
    $body .= $html . "\r\n";
    $body .= "--$boundary--\r\n";

    // Subject MIME UTF-8 (para tildes y emojis)
    $subjectEncoded = '=?UTF-8?B?' . base64_encode($subject) . '?=';

    return @mail($to, $subjectEncoded, $body, $headers, '-f' . $C['from_email']);
}


/* ── Construir contenidos del email ───────────────────────────────── */
$htmlOp  = build_html_operator($data, $meta, $CONFIG);
$plainOp = build_plain_operator($data, $meta);
$subject = $meta['subject'] . ' · ' . $data['nombre'];

/* ── Enviar al operador (bloqueante) ─────────────────────────────── */
$okOp = send_email(
    $CONFIG['recipient'],
    $subject,
    $htmlOp,
    $plainOp,
    $CONFIG,
    "{$data['nombre']} <{$data['email']}>"
);

if (!$okOp) {
    respond(500, ['ok' => false, 'error' => 'mail-operator-failed']);
}

/* ── Confirmación al usuario (no bloqueante) ─────────────────────── */
if ($CONFIG['reply_user']) {
    $htmlUser  = build_html_user($data, $meta, $CONFIG);
    $plainUser = "Recibimos tu mensaje en reyguerrero.co — te respondemos pronto.\n\n— Rey Guerrero · " . $CONFIG['site_url'];
    @send_email(
        $data['email'],
        'Recibimos tu mensaje · Rey Guerrero',
        $htmlUser,
        $plainUser,
        $CONFIG
    );
}

/* ── Respuesta ────────────────────────────────────────────────────── */
respond(200, [
    'ok'       => true,
    'redirect' => $CONFIG['redirect_base'] . '?asunto=' . urlencode($data['asunto']),
]);
