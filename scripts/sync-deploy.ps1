<#
.SYNOPSIS
    Baut die Seite und kopiert den fertigen Build ins Deploy-Repo (site/).

.DESCRIPTION
    Quelle: dieses Projekt (dist/public nach `npm run build`).
    Ziel:   das Deploy-Repo praxis-nettelnburg-web, Ordner site/.
    Danach im Deploy-Repo committen und pushen; die VM holt den Stand
    innerhalb von drei Minuten selbst ab.

.PARAMETER DeployRepo
    Pfad zum Checkout von praxis-nettelnburg-web. Standard: C:\Claude\praxis-nettelnburg-web

.PARAMETER SkipBuild
    Nur kopieren, nicht neu bauen.
#>
[CmdletBinding()]
param(
    [string]$DeployRepo = "",
    [switch]$SkipBuild
)

$ErrorActionPreference = "Stop"
if (-not $DeployRepo) { $DeployRepo = "C:\Claude\praxis-nettelnburg-web" }
$project = Resolve-Path (Join-Path $PSScriptRoot "..")
$dist = Join-Path $project "dist\public"
$site = Join-Path (Resolve-Path $DeployRepo) "site"

if (-not $SkipBuild) {
    Push-Location $project
    try {
        npm run build
        if ($LASTEXITCODE -ne 0) { throw "Build fehlgeschlagen" }
    } finally { Pop-Location }
}

if (-not (Test-Path (Join-Path $dist "index.html"))) { throw "Kein Build in $dist" }

# site/ komplett ersetzen, damit geloeschte Dateien auch im Deploy verschwinden.
if (Test-Path $site) { Remove-Item -Recurse -Force $site }
Copy-Item -Recurse $dist $site
Write-Host "Build nach $site kopiert. Jetzt im Deploy-Repo committen und pushen."
