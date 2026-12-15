$ErrorActionPreference = 'Stop'
$root = Split-Path $PSScriptRoot -Parent
$questionText = Get-Content (Join-Path $root 'structure-questions.js') -Raw
$ruleText = Get-Content (Join-Path $root 'structure-rules.js') -Raw
$stage2Text = Get-Content (Join-Path $root 'structure-questions-stage2.js') -Raw

function Values($text, $name) {
  [regex]::Matches($text, '"' + $name + '"\s*:\s*"([^"]*)"') |
    ForEach-Object { $_.Groups[1].Value }
}

$ids = @(Values $questionText 'id')
$ens = @(Values $questionText 'en')
$ruleIds = @(Values $ruleText 'id')
$stage2Ids = @([regex]::Matches($stage2Text, "'id'\s*:\s*'([^']*)'") | ForEach-Object { $_.Groups[1].Value })
if (($ids | Sort-Object -Unique).Count -ne $ids.Count) { throw 'Duplicate question IDs' }
if (($ruleIds | Sort-Object -Unique).Count -ne $ruleIds.Count) { throw 'Duplicate rule IDs' }
if (($ens | Sort-Object -Unique).Count -ne $ens.Count) { throw 'Duplicate English sentences' }
if (($stage2Ids | Sort-Object -Unique).Count -ne $stage2Ids.Count) { throw 'Duplicate stage2 IDs' }

$patterns = @{}
foreach ($p in (Values $questionText 'pattern')) {
  if (!$patterns.ContainsKey($p)) { $patterns[$p] = 0 }
  $patterns[$p]++
}
Write-Output "Questions: $($ids.Count) / unique English"
Write-Output "Rules: $($ruleIds.Count) / unique IDs"
Write-Output "Stage2 additions: $($stage2Ids.Count)"
$patterns.GetEnumerator() | Sort-Object Name | ForEach-Object { Write-Output ("{0}: {1}件" -f $_.Name, $_.Value) }

if ($patterns.Count -ne 64) { throw "Expected 64 patterns, got $($patterns.Count)" }
Write-Output 'Validation OK'
