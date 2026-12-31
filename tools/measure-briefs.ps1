# Run in PowerShell 7 with Microsoft.ML.Tokenizers and the bundled encoding data.
param([string]$TokenizerPath = 'C:\Program Files\Microsoft Visual Studio\2022\Community\Common7\IDE\Extensions\Microsoft\Copilot\Microsoft.ML.Tokenizers.dll')
$ErrorActionPreference = 'Stop'
$null = [Reflection.Assembly]::LoadFrom($TokenizerPath)
$root = Split-Path $PSScriptRoot -Parent
$tokenizer = [Microsoft.ML.Tokenizers.TiktokenTokenizer]::CreateForEncoding('o200k_base', $null, $null)
foreach ($case in @(@('route', '_notes/DalbitFinal/Route01/walk.csv'), @('arrival', '_notes/DalbitFinal/evidence/Arrival.csv'))) {
    $path = Join-Path $root $case[1]
    $raw = [IO.File]::ReadAllText($path)
    $brief = node (Join-Path $PSScriptRoot "$($case[0])-brief.mjs") $path
    if ($LASTEXITCODE -ne 0) { throw "Invalid input for $($case[0])" }
    [PSCustomObject]@{
        Encoding = 'o200k_base'
        Sample = $case[0]
        CsvTokens = $tokenizer.CountTokens($raw, $true, $true)
        JsonTokens = $tokenizer.CountTokens([string]$brief, $true, $true)
    }
}
