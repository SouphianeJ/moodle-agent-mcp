<?php
// Export the scenario catalog of the local_mcpcourse plugin to site/data/scenarios.json.
//
// Usage: php scripts/export-scenarios.php <path to the plugin> [output file]
//
// The plugin is the single source: this script only reads its scenario definitions, the English titles and
// descriptions of its language file, and the family of each scenario as published in skills/ (the list of scenarios of
// each SKILL.md). It needs no Moodle installation.

declare(strict_types=1);

if ($argc < 2) {
    fwrite(STDERR, "usage: php scripts/export-scenarios.php <plugin dir> [output]\n");
    exit(2);
}
$plugin = rtrim($argv[1], '/');
$root = dirname(__DIR__);
$output = $argv[2] ?? $root . '/site/data/scenarios.json';
$scenariodir = $plugin . '/classes/local/scenario';
$langfile = $plugin . '/lang/en/local_mcpcourse.php';
foreach ([$scenariodir, $langfile] as $required) {
    if (!file_exists($required)) {
        fwrite(STDERR, "ERROR: $required not found: is $plugin the local_mcpcourse plugin?\n");
        exit(1);
    }
}

define('MOODLE_INTERNAL', true);
if (!function_exists('get_config')) {
    function get_config($plugin, $name = null) {
        return false;
    }
}

$string = [];
require($langfile);
$strings = $string;

// Every scenario_defs_<part>.php of the plugin (build, ops, tracking, class since 2.5.4…): a new part is picked up without
// changing this script.
$defs = [];
$parts = glob($scenariodir . '/scenario_defs_*.php');
sort($parts);
if (!$parts) {
    fwrite(STDERR, "ERROR: no scenario_defs_*.php under $scenariodir\n");
    exit(1);
}
foreach ($parts as $file) {
    require_once($file);
    $class = '\\local_mcpcourse\\local\\scenario\\' . basename($file, '.php');
    if (!class_exists($class) || !method_exists($class, 'all')) {
        fwrite(STDERR, "ERROR: $file does not define $class::all()\n");
        exit(1);
    }
    $defs += $class::all();
}

// Families: one per published skill, read from skills/<name>/SKILL.md, except the skills that carry no scenario.
$withoutscenario = ['moodle-design-content'];
$families = [];
foreach (glob($root . '/skills/*/SKILL.md') as $skillfile) {
    $text = file_get_contents($skillfile);
    if (!preg_match('/^---\n(.*?)\n---/s', $text, $m)) {
        continue;
    }
    $name = preg_match('/^name:\s*["\']?([a-z0-9-]+)/m', $m[1], $n) ? $n[1] : basename(dirname($skillfile));
    if (in_array($name, $withoutscenario, true)) {
        continue;
    }
    // Each scenario of a skill is a line "- [<title>](references/<file>) (`<slug>`, ...)" of its list of scenarios, or a
    // heading "## <title> (`<slug>`)" in a skill without reference files.
    $pattern = '/^(?:- \[[^\]]+\]\(references\/[^)]+\) \(`([a-z0-9_]+)`|## .*\(`([a-z0-9_]+)`\)\s*$)/m';
    if (!preg_match_all($pattern, $text, $s, PREG_SET_ORDER) || !$s) {
        fwrite(STDERR, "ERROR: no scenario line \"- [<title>](references/<file>) (`<slug>`\" in $skillfile\n");
        exit(1);
    }
    foreach ($s as $match) {
        $families[$match[1] !== '' ? $match[1] : $match[2]] = $name;
    }
}

$version = '';
if (is_readable($plugin . '/version.php')) {
    $vt = file_get_contents($plugin . '/version.php');
    if (preg_match('/->release\s*=\s*\'([^\']+)\'/', $vt, $vm)) {
        // A working version (2.6.4-dev) is published as its release (2.6.4).
        $version = preg_replace('/-dev$/', '', $vm[1]);
    }
}

// The number of tools, from the generated tool list of the README of the plugin ("599 tools: 276 read, 323 write.").
$toolcount = 0;
if (is_readable($plugin . '/README.md')
        && preg_match('/^(\d+) tools: \d+ read, \d+ write\./m', file_get_contents($plugin . '/README.md'), $tm)) {
    $toolcount = (int) $tm[1];
}
if ($toolcount < 1) {
    fwrite(STDERR, "ERROR: no line \"<n> tools: <r> read, <w> write.\" in the README of the plugin\n");
    exit(1);
}

$out = [];
foreach ($defs as $slug => $def) {
    if (!isset($strings['scenario_' . $slug])) {
        fwrite(STDERR, "ERROR: no English title scenario_$slug in the plugin\n");
        exit(1);
    }
    if (!isset($families[$slug])) {
        fwrite(STDERR, "ERROR: scenario $slug belongs to no skill in skills/: run scripts/sync-skills.sh first\n");
        exit(1);
    }
    $out[] = [
        'slug' => $slug,
        'family' => $families[$slug],
        'title' => $strings['scenario_' . $slug],
        'summary' => $strings['scenario_' . $slug . '_desc'] ?? $def['goal'],
        'goal' => $def['goal'],
        'risk' => $def['risk'] ?? 'low',
    ];
}
usort($out, fn($a, $b) => [$a['family'], $a['slug']] <=> [$b['family'], $b['slug']]);

$json = json_encode([
    'source' => 'local_mcpcourse ' . $version,
    'count' => count($out),
    'tools' => $toolcount,
    'scenarios' => $out,
], JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE) . "\n";
@mkdir(dirname($output), 0775, true);
file_put_contents($output, $json);
fwrite(STDOUT, count($out) . " scenarios written to $output\n");
