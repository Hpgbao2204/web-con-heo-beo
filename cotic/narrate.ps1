# Run with Windows PowerShell. Existing word recordings are reused.
$ErrorActionPreference = 'Stop'
Set-Location $PSScriptRoot
Add-Type -AssemblyName System.Speech
$voice = New-Object System.Speech.Synthesis.SpeechSynthesizer
$voice.SelectVoice('Microsoft Zira Desktop')
$format = New-Object System.Speech.AudioFormat.SpeechAudioFormatInfo(16000, 16, 1)
$null = New-Item -ItemType Directory -Path words -Force
try {
  $all = foreach ($story in Get-ChildItem -Path '.\*\story.js') {
    # Audio and cues for the MP3 editions are published together.
    if (Test-Path -LiteralPath (Join-Path $story.DirectoryName 'story.mp3')) { continue }
    $source = Get-Content -LiteralPath $story.FullName -Raw -Encoding UTF8
    $data = [regex]::Match($source, '(?s)const sentences = (\[.*?\]);').Groups[1].Value
    $lines = foreach ($s in (ConvertFrom-Json $data)) { $s[0] -replace '[-"\u2014\u201c\u201d]', ' ' }
    $scriptText = $lines -join [Environment]::NewLine
    $words = [regex]::Matches($scriptText, "[a-zA-Z]+(?:'[a-zA-Z]+)?")
    $folder = $story.DirectoryName
    $voice.SetOutputToWaveFile((Join-Path $folder 'story.wav'), $format)
    $null = Register-ObjectEvent $voice SpeakProgress -SourceIdentifier BookProgress
    try {
      $voice.Speak($scriptText)
      $voice.SetOutputToNull()
      $times = @{}
      foreach ($e in (Get-Event -SourceIdentifier BookProgress)) {
        $info = $e.SourceEventArgs
        $times[$info.CharacterPosition] = [math]::Round($info.AudioPosition.TotalSeconds, 3)
      }
      $seconds = foreach ($word in $words) {
        if (!$times.ContainsKey($word.Index)) { throw "Missing cue for $word at $($word.Index)" }
        $times[$word.Index].ToString([cultureinfo]::InvariantCulture)
      }
      $duration = [math]::Round(((Get-Item (Join-Path $folder 'story.wav')).Length-46)/32000,3)
      if ($duration -le $times[$words[$words.Count-1].Index]) {throw "Bad duration in $folder"}
      $js = "const duration = $($duration.ToString([cultureinfo]::InvariantCulture)); const cues = [$($seconds -join ',')];"
      [IO.File]::WriteAllText((Join-Path $folder 'cues.js'), $js, [Text.UTF8Encoding]::new($false))
      Write-Host "$folder $($words.Count) words, $duration seconds"
      $words | ForEach-Object { $_.Value.ToLowerInvariant() }
    } finally {
      Unregister-Event -SourceIdentifier BookProgress
      Remove-Event -SourceIdentifier BookProgress -ErrorAction SilentlyContinue
    }
  }
  foreach ($word in ($all | Sort-Object -Unique)) {
    $file = Join-Path $PWD "words/$word.wav"
    if (Test-Path -LiteralPath $file) {continue}
    $voice.SetOutputToWaveFile($file, $format)
    $voice.Speak($word)
    $voice.SetOutputToNull()
  }
} finally {
  $voice.Dispose()
}
