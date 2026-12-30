# Windows PowerShell with Microsoft Zira Desktop.
$ErrorActionPreference = 'Stop'
$source = Get-Content -LiteralPath "$PSScriptRoot/books.js" -Raw -Encoding UTF8
$books = ConvertFrom-Json ($source -replace '^const stories = ','' -replace ';\s*$','')
$terms = foreach ($b in $books) { foreach ($entry in $b.items) { $entry[0] } }
Add-Type -AssemblyName System.Speech
$voice = New-Object System.Speech.Synthesis.SpeechSynthesizer
$format = New-Object System.Speech.AudioFormat.SpeechAudioFormatInfo(16000,16,1)
$null = New-Item -ItemType Directory -Force "$PSScriptRoot/audio"
try {
  $voice.SelectVoice('Microsoft Zira Desktop')
  foreach ($term in ($terms | Sort-Object -Unique)) {
    $key = $term.ToLowerInvariant().Replace(' ', '_')
    if ($key -notmatch '^[a-z_-]+$') { throw "Unexpected word $term" }
    $file = "$PSScriptRoot/audio/$key.wav"
    if (Test-Path -LiteralPath $file) { continue }
    $voice.SetOutputToWaveFile($file, $format)
    $spoken = [regex]::Replace($term, '\b[A-Z]{2,}\b', {param($m) $m.Value.ToCharArray() -join ' '})
    $voice.Speak($spoken)
    $voice.SetOutputToNull()
  }
} finally { $voice.Dispose() }
