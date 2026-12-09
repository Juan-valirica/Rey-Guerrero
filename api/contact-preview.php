<?php
/* ═══════════════════════════════════════════════════════════════════
   REY GUERRERO · api/contact-preview.php
   Vista previa del email HTML sin enviar — para iterar diseño.

   Uso:
     /api/contact-preview.php                  → operador, asunto general
     /api/contact-preview.php?view=user        → confirmación al usuario
     /api/contact-preview.php?asunto=reserva   → cambia el asunto
     /api/contact-preview.php?asunto=invitar-chef&view=user
═══════════════════════════════════════════════════════════════════ */

// Reusar las funciones del contact.php
require __DIR__ . '/_email-templates.php';

// Datos demo
$asunto = $_GET['asunto'] ?? 'reserva';
$view   = $_GET['view']   ?? 'operator';

$demoData = [
    'asunto'           => $asunto,
    'tipo'             => $_GET['tipo'] ?? '',
    'nombre'           => 'María Pérez',
    'email'            => 'maria.perez@ejemplo.com',
    'telefono'         => '+57 300 123 4567',
    'organizacion'     => 'Revista Sabor (medio cultural)',
    'mensaje'          => 'Hola Rey, soy periodista de la Revista Sabor. Quisiera hacerte una entrevista para nuestro especial de diciembre sobre chefs latinoamericanos que están redefiniendo la cocina afro. Mi deadline editorial es el 20 de diciembre. ¿Tendrías media hora la próxima semana?',
    'fecha'            => '2026-06-15',
    'hora'             => '20:30',
    'personas'         => '4',
    'ocasion'          => 'Aniversario',
    'evento_fecha'     => '2026-09-12',
    'ciudad'           => 'Cartagena',
    'asistentes'       => '120 personas',
    'presupuesto'      => 'USD 8.000 - 12.000',
    'experiencia_tipo' => 'cena-privada',
    'experiencia_fecha'=> '2026-07-20',
    'prensa_tipo'      => 'entrevista',
    'prensa_deadline'  => '2026-12-20',
    'source_path'      => '/contacto/?asunto=' . $asunto,
    'submitted_at'     => date('Y-m-d H:i:s'),
    'ip'               => '203.0.113.42',
    'user_agent'       => 'Mozilla/5.0 (Macintosh) Chrome/130.0',
];

$CONFIG = [
    'site_url'  => 'https://reyguerrero.co',
    'site_name' => 'Rey Guerrero',
    'logo_url'  => 'https://reyguerrero.co/assets/logo/RG-_LOGO-LIGHT.svg',
];

$ASUNTO_MAP = [
    'reserva'              => ['label' => 'Reserva',                 'subject' => 'Nueva reserva'],
    'invitar-chef'         => ['label' => 'Invitar como chef',       'subject' => 'Invitación al chef'],
    'invitar-investigador' => ['label' => 'Solicitar conferencia',   'subject' => 'Solicitud de conferencia'],
    'experiencia'          => ['label' => 'Experiencia',             'subject' => 'Solicitud de experiencia'],
    'catering'             => ['label' => 'Catering & Eventos',      'subject' => 'Solicitud de catering'],
    'prensa'               => ['label' => 'Prensa',                  'subject' => 'Solicitud de prensa'],
    'alianza'              => ['label' => 'Alianza',                 'subject' => 'Propuesta de alianza'],
    'libro'                => ['label' => 'Compra del libro',        'subject' => 'Pedido del libro'],
    'default'              => ['label' => 'Contacto general',        'subject' => 'Nuevo mensaje'],
];
$meta = $ASUNTO_MAP[$asunto] ?? $ASUNTO_MAP['default'];

header('Content-Type: text/html; charset=utf-8');

if ($view === 'user') {
    echo build_html_user($demoData, $meta, $CONFIG);
} else {
    echo build_html_operator($demoData, $meta, $CONFIG);
}
