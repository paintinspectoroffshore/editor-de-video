# Instalador do Editor de Vídeo (Windows). Rode no PowerShell, na pasta do projeto:  .\instalar.ps1
# Recria tudo que não vai no GitHub: dependências, FFmpeg, yt-dlp, cloudflared, pastas de trabalho e modelo Whisper.
$ErrorActionPreference = "Continue"
Set-Location $PSScriptRoot
function Tem($c) { return [bool](Get-Command $c -ErrorAction SilentlyContinue) }

Write-Host "== 1/6 Programas base ==" -ForegroundColor Cyan
if (-not (Tem node))   { winget install -e --id OpenJS.NodeJS.LTS --accept-source-agreements --accept-package-agreements }
if (-not (Tem python)) { winget install -e --id Python.Python.3.12 --accept-source-agreements --accept-package-agreements }
if (-not (Tem ffmpeg)) { winget install -e --id Gyan.FFmpeg --accept-source-agreements --accept-package-agreements }
if (-not (Tem git))    { winget install -e --id Git.Git --accept-source-agreements --accept-package-agreements }
if (-not (Test-Path "C:\Program Files\Blender Foundation\Blender*\blender.exe")) { winget install -e --id BlenderFoundation.Blender.LTS.4.5 --accept-source-agreements --accept-package-agreements }  # objetos 3D (obj3d.py)
Write-Host "Se algum programa acabou de ser instalado, FECHE e ABRA o PowerShell e rode de novo este script." -ForegroundColor Yellow

Write-Host "== 2/6 Python (voz, legendas, imagens) ==" -ForegroundColor Cyan
python -m pip install --upgrade pip
python -m pip install faster-whisper numpy soundfile pillow opencv-python edge-tts yt-dlp

Write-Host "== 3/6 Remotion (motor de vídeo) ==" -ForegroundColor Cyan
Push-Location 01-Ferramentas\27-Remotion; npm install; npx remotion browser ensure; Pop-Location
foreach ($m in "19-Motor3D","24-Reel3D","29-SinalNeon","18-MotionForge","06-CarrosselVivo","09-ClaudeMotion","03-AnimationStyles") {  # motores dos outros visuais
  if ((Test-Path "01-Ferramentas\$m\package.json") -and -not (Test-Path "01-Ferramentas\$m\node_modules")) { Write-Host "  $m"; Push-Location "01-Ferramentas\$m"; npm install --no-audit --no-fund; Pop-Location }
}

Write-Host "== 4/6 Captura de sites (puppeteer) ==" -ForegroundColor Cyan
Push-Location 00-Sistema\04-Captura; npm install; Pop-Location

Write-Host "== 5/6 cloudflared (túnel do piloto automático) ==" -ForegroundColor Cyan
New-Item -ItemType Directory -Force 00-Sistema\05-Ferramentas | Out-Null
if (-not (Test-Path 00-Sistema\05-Ferramentas\cloudflared.exe)) {
  Invoke-WebRequest "https://github.com/cloudflare/cloudflared/releases/latest/download/cloudflared-windows-amd64.exe" -OutFile 00-Sistema\05-Ferramentas\cloudflared.exe
}

Write-Host "== 6/6 Pastas, chaves e modelo Whisper ==" -ForegroundColor Cyan
foreach ($d in "00-Sistema\07-Cache","06-Videos-Prontos","06-Videos-Prontos\_publicados","07-Video-Bruto\_inbox","04-Projetos","05-Carrosseis","03-Pesquisa") { New-Item -ItemType Directory -Force $d | Out-Null }
Write-Host "  Contas (ElevenLabs, Instagram...): conecte no painel, em Conexoes. Todas opcionais."
python -c "from faster_whisper import WhisperModel; WhisperModel('small', device='cpu', compute_type='int8'); print('Whisper small ok')"
python 00-Sistema\01-Bin\produzir.py cardapio traco
Push-Location 01-Ferramentas\27-Remotion; npx tsc --noEmit; Pop-Location
python 00-Sistema\01-Bin\verificar.py
Write-Host "`nSe apareceu TUDO PRONTO acima, abra a pasta no Claude Code. Se algo ficou com X, feche e abra o PowerShell e rode este script de novo."
Write-Host "`nPronto. Abra INICIAR STUDIO.cmd (guia: COMECE-AQUI.md)" -ForegroundColor Green
