<?php
// Receives the JSON from the site's lead form and e-mails its contents to the owner.
// Runs on any PHP hosting (PHP 7.4+). No database, no third-party service.

const TO_EMAIL    = 'arseniieranosian@gmail.com';
const FROM_EMAIL  = 'no-reply@seo-eranosian.com'; // must be an address on the site's own domain (SPF)
const SITE_HOSTS  = ['seo-eranosian.com', 'www.seo-eranosian.com'];
const MAX_PER_HOUR = 5;                           // per IP
const MIN_FILL_MS  = 2500;                        // faster than this = bot

$SERVICES = [
    'audit' => 'Бесплатный SEO-аудит', 'consulting' => 'Консультация', 'start' => 'Старт на 3 месяца',
    'fullSeo' => 'Full SEO на год', 'maps' => 'Карты (Google + Seznam)', 'geo' => 'SEO + GEO', 'other' => 'Другое',
];
$LANGS = ['cs' => 'чешский', 'en' => 'английский', 'ru' => 'русский', 'uk' => 'украинский'];

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');


// Optional SMTP settings live in send-config.php (created on the server, NOT in git, so the
// password never leaves the hosting). Without it the script falls back to PHP mail().
// send-config.php example:
//   <?php return ['host' => 'websmtp.cesky-hosting.cz', 'port' => 25, 'secure' => 'tls', 'user' => 'seo-eranosian.com', 'pass' => '...', 'from' => 'no-reply@seo-eranosian.com'];
//   Optional Cloudflare Turnstile: add 'turnstile_secret' => '0x...' to the same array (the public site key is TURNSTILE_SITEKEY in src/data/anti-bot.ts).
// 'secure': '' (none), 'tls' (STARTTLS) or 'ssl' (implicit TLS). 'user'/'pass' only if the server requires login.
$CFG = is_file(__DIR__ . '/send-config.php') ? (array) (include __DIR__ . '/send-config.php') : [];

function log_error(string $msg): void {
    $line = date('c') . ' ' . $msg . "\n";
    // Try a place outside the web root first; fall back to the PHP error log.
    if (@file_put_contents(__DIR__ . '/../send-errors.log', $line, FILE_APPEND) === false) error_log('lead form: ' . $msg);
}

function smtp_read($fp): array {
    $text = ''; $code = 0;
    while (($line = fgets($fp, 1024)) !== false) {
        $text .= $line;
        $code = (int) substr($line, 0, 3);
        if (strlen($line) < 4 || $line[3] !== '-') break;
    }
    return [$code, trim($text)];
}
function smtp_cmd($fp, string $cmd, array $ok, ?string $label = null): string {
    fwrite($fp, $cmd . "\r\n");
    [$code, $text] = smtp_read($fp);
    // $label hides credentials from the error log.
    if (!in_array($code, $ok, true)) throw new RuntimeException("SMTP '" . ($label ?? $cmd) . "' -> $text");
    return $text;
}
function smtp_send(array $c, string $from, string $to, string $subject, array $headers, string $body): void {
    $secure = $c['secure'] ?? '';
    $verify = $c['verify'] ?? true; // set 'verify' => false only if the server certificate cannot be validated
    $ctx = stream_context_create(['ssl' => ['peer_name' => $c['host'], 'verify_peer' => $verify, 'verify_peer_name' => $verify]]);
    $fp = @stream_socket_client(($secure === 'ssl' ? 'ssl://' : 'tcp://') . $c['host'] . ':' . ($c['port'] ?? 25), $en, $es, 10, STREAM_CLIENT_CONNECT, $ctx);
    if (!$fp) throw new RuntimeException("SMTP connect failed: $es ($en)");
    stream_set_timeout($fp, 15);
    try {
        [$code, $text] = smtp_read($fp);
        if ($code !== 220) throw new RuntimeException("SMTP greeting -> $text");
        $me = 'seo-eranosian.com';
        smtp_cmd($fp, "EHLO $me", [250]);
        if ($secure === 'tls') {
            smtp_cmd($fp, 'STARTTLS', [220]);
            if (!stream_socket_enable_crypto($fp, true, STREAM_CRYPTO_METHOD_TLS_CLIENT)) throw new RuntimeException('SMTP STARTTLS failed');
            smtp_cmd($fp, "EHLO $me", [250]);
        }
        if (!empty($c['user'])) {
            smtp_cmd($fp, 'AUTH LOGIN', [334]);
            smtp_cmd($fp, base64_encode($c['user']), [334], 'AUTH username');
            smtp_cmd($fp, base64_encode($c['pass'] ?? ''), [235], 'AUTH password');
        }
        smtp_cmd($fp, "MAIL FROM:<$from>", [250]);
        smtp_cmd($fp, "RCPT TO:<$to>", [250, 251]);
        smtp_cmd($fp, 'DATA', [354]);
        $all = array_merge(
            ['Date: ' . date('r'), 'To: ' . $to, 'Subject: ' . $subject, 'Message-ID: <' . bin2hex(random_bytes(8)) . '@seo-eranosian.com>'],
            $headers
        );
        $msg = implode("\r\n", $all) . "\r\n\r\n" . preg_replace('/\r\n|\r|\n/', "\r\n", $body);
        $msg = preg_replace('/^\./m', '..', $msg); // dot-stuffing
        smtp_cmd($fp, $msg . "\r\n.", [250]);
        @fwrite($fp, "QUIT\r\n");
    } finally {
        fclose($fp);
    }
}

function reply(int $code, array $body): void { http_response_code($code); echo json_encode($body); exit; }
function clean($v, int $max): string {
    $v = is_string($v) ? $v : '';
    $v = preg_replace('/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/u', '', $v) ?? '';
    return mb_substr(trim($v), 0, $max);
}
function oneLine(string $v): string { return trim(preg_replace('/\s+/u', ' ', $v) ?? ''); }

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') reply(405, ['ok' => false, 'error' => 'method']);

// Same-origin only (the browser always sends Origin on cross-site POSTs).
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
if ($origin !== '' && !in_array(parse_url($origin, PHP_URL_HOST), SITE_HOSTS, true) && !getenv('FORM_DRY_RUN')) {
    reply(403, ['ok' => false, 'error' => 'origin']);
}

$raw = file_get_contents('php://input', false, null, 0, 40000);
$in = json_decode($raw ?: '', true);
if (!is_array($in)) reply(400, ['ok' => false, 'error' => 'bad_request']);

// Bots: filled honeypot or inhumanly fast submit → pretend success, send nothing.
$started = (float) ($in['started'] ?? 0);
if (clean($in['company'] ?? '', 50) !== '' || ($started > 0 && (microtime(true) * 1000 - $started) < MIN_FILL_MS)) {
    reply(200, ['ok' => true]);
}

// Cloudflare Turnstile (only when 'turnstile_secret' is set in send-config.php): the token from the form must pass siteverify, otherwise the enquiry is refused.
if (!empty($CFG['turnstile_secret']) && !getenv('FORM_DRY_RUN')) {
    $token = clean($in['cf-turnstile-response'] ?? '', 2048);
    $ok = false;
    if ($token !== '') {
        $post = http_build_query(['secret' => $CFG['turnstile_secret'], 'response' => $token, 'remoteip' => $_SERVER['REMOTE_ADDR'] ?? '']);
        $ctx = stream_context_create(['http' => ['method' => 'POST', 'header' => "Content-Type: application/x-www-form-urlencoded\r\n", 'content' => $post, 'timeout' => 8]]);
        $res = @file_get_contents('https://challenges.cloudflare.com/turnstile/v0/siteverify', false, $ctx);
        $j = $res ? json_decode($res, true) : null;
        if (is_array($j)) $ok = !empty($j['success']);
        else { $ok = true; log_error('turnstile siteverify unreachable, token not verified'); } // fail open: never lose a real enquiry because Cloudflare is down
    }
    if (!$ok) reply(403, ['ok' => false, 'error' => 'captcha']);
}

$name    = oneLine(clean($in['name'] ?? '', 120));
$contact = oneLine(clean($in['contact'] ?? '', 160));
$website = oneLine(clean($in['website'] ?? '', 200));
$message = clean($in['message'] ?? '', 3000);
$service = array_key_exists($in['service'] ?? '', $SERVICES) ? $in['service'] : 'other';
$lang    = array_key_exists($in['lang'] ?? '', $LANGS) ? $in['lang'] : 'cs';
$formId  = oneLine(clean($in['form_id'] ?? '', 60));
$page    = oneLine(clean($in['page'] ?? '', 200));
// Funnel of the English free-audit page (brief of 28.11.2026): extra fields and hidden source data; every field is optional and only printed when present.
$extra = [];
foreach (['niche' => 'Ниша (параметр niche)', 'niche_goal' => 'Что сейчас важнее (вопрос формы)', 'site_languages' => 'Языки сайта', 'offices' => 'Офисы', 'source_page' => 'Откуда пришёл (страница)', 'referrer' => 'Referrer', 'utm_source' => 'utm_source', 'utm_medium' => 'utm_medium', 'utm_campaign' => 'utm_campaign', 'submitted_at' => 'Время отправки (по Праге, со страницы)'] as $k => $labelRu) {
    $val = oneLine(clean($in[$k] ?? '', 300));
    if ($val !== '') $extra[] = $labelRu . ': ' . $val;
}

// Source of the enquiry (brief of 29.11.2026): first / last touch of the visitor, sent by the form only with the analytics consent. All values are cut and cleaned; nothing personal is in them.
$srcFirst = oneLine(clean($in['src_first'] ?? '', 80));
$srcLast  = oneLine(clean($in['src_last'] ?? '', 80));
$landFirst = oneLine(clean($in['landing_first'] ?? '', 120));
$landLast  = oneLine(clean($in['landing_last'] ?? '', 120));
$pageSubmit = oneLine(clean($in['page_submit'] ?? '', 120));
$campaign = oneLine(clean($in['utm_campaign'] ?? '', 120));
$sourceBlock = ['', 'Источник заявки:'];
if ($srcFirst === '' && $srcLast === '') {
    $sourceBlock[] = 'Источник: неизвестен (нет согласия на cookie или данных)';
} elseif ($srcFirst === $srcLast && $landFirst === $landLast) {
    $sourceBlock[] = 'Источник: ' . $srcFirst;
    $sourceBlock[] = 'Страница входа: ' . ($landFirst !== '' ? $landFirst : '—');
} else {
    $sourceBlock[] = 'Первый заход: ' . ($srcFirst !== '' ? $srcFirst : '—') . ($landFirst !== '' ? ' · ' . $landFirst : '');
    $sourceBlock[] = 'Последний заход: ' . ($srcLast !== '' ? $srcLast : '—') . ($landLast !== '' ? ' · ' . $landLast : '');
}
if ($pageSubmit !== '') $sourceBlock[] = 'Форма отправлена на: ' . $pageSubmit;
if ($campaign !== '') $sourceBlock[] = 'Кампания: ' . $campaign;

$isEmail = filter_var($contact, FILTER_VALIDATE_EMAIL) !== false;
$isPhone = (bool) preg_match('/^\+?[\d\s().-]{9,20}$/', $contact);
if ($name === '' || (!$isEmail && !$isPhone) || ($in['consent'] ?? '') !== 'yes') {
    reply(422, ['ok' => false, 'error' => 'validation']);
}

// Rate limit per IP.
$ip = $_SERVER['REMOTE_ADDR'] ?? '0';
$file = sys_get_temp_dir() . '/lead-rate-' . md5($ip);
$now = time();
$hits = array_filter(is_file($file) ? array_map('intval', explode(',', (string) file_get_contents($file))) : [], fn($t) => $t > $now - 3600);
if (count($hits) >= MAX_PER_HOUR) reply(429, ['ok' => false, 'error' => 'rate']);
$hits[] = $now;
@file_put_contents($file, implode(',', $hits), LOCK_EX);

$subject = 'Новая заявка с сайта: ' . $SERVICES[$service] . ' — ' . $name;
$body = implode("\n", [
    'Новая заявка с сайта seo-eranosian.com',
    '',
    'Имя: ' . $name,
    'E-mail / телефон: ' . $contact,
    'Адрес сайта: ' . ($website !== '' ? $website : '—'),
    'Интересует: ' . $SERVICES[$service],
    '',
    'Сообщение:',
    $message !== '' ? $message : '—',
    '',
    '— — —',
    'Язык страницы: ' . $LANGS[$lang],
    'Страница: ' . ($page !== '' ? $page : '—'),
    'Форма: ' . ($formId !== '' ? $formId : '—'),
    'Время: ' . date('Y-m-d H:i:s T'),
    ...$extra,
    ...$sourceBlock,
    'Согласие на обработку данных: да',
]);

$headers = [
    'From: =?UTF-8?B?' . base64_encode('Сайт seo-eranosian.com') . '?= <' . ($CFG['from'] ?? FROM_EMAIL) . '>',
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'Content-Transfer-Encoding: 8bit',
    'X-Mailer: seo-eranosian-form',
];
if ($isEmail) $headers[] = 'Reply-To: ' . $contact; // validated by FILTER_VALIDATE_EMAIL: no line breaks possible
$encodedSubject = '=?UTF-8?B?' . base64_encode($subject) . '?=';

if (getenv('FORM_DRY_RUN')) { // local testing only
    file_put_contents(getenv('FORM_DRY_RUN'), $encodedSubject . "\n" . implode("\n", $headers) . "\n\n" . $body . "\n");
    reply(200, ['ok' => true]);
}

$sender = $CFG['from'] ?? FROM_EMAIL;
try {
    if (!empty($CFG['host'])) {
        smtp_send($CFG, $sender, TO_EMAIL, $encodedSubject, $headers, $body);
    } else {
        $sent = @mail(TO_EMAIL, $encodedSubject, $body, implode("\r\n", $headers), '-f' . $sender)
             || @mail(TO_EMAIL, $encodedSubject, $body, implode("\r\n", $headers));
        if (!$sent) throw new RuntimeException('mail() returned false (disabled or rejected by the server)');
    }
} catch (Throwable $e) {
    log_error($e->getMessage());
    reply(500, ['ok' => false, 'error' => 'mail']);
}
reply(200, ['ok' => true]);
