# Recria os atalhos na raiz do projeto (rode em qualquer maquina):
#   "X-GO STUDIO.lnk"              -> janela de app (Edge/Chrome --app)
#   "X-GO STUDIO (navegador).lnk"  -> aba do navegador padrao
$studio = Split-Path -Parent $MyInvocation.MyCommand.Path
$raiz = (Resolve-Path (Join-Path $studio '..\..')).Path
$pyw = (Get-Command pythonw -ErrorAction Stop).Source
$ws = New-Object -ComObject WScript.Shell
foreach ($a in @(@('X-GO STUDIO', ''), @('X-GO STUDIO (navegador)', ' --navegador'))) {
  $l = $ws.CreateShortcut((Join-Path $raiz ($a[0] + '.lnk')))
  $l.TargetPath = $pyw
  $l.Arguments = '"' + (Join-Path $studio 'abrir_studio.pyw') + '"' + $a[1]
  $l.WorkingDirectory = $raiz
  $l.IconLocation = (Join-Path $studio '02-app\img\xgo-studio.ico')
  $l.Description = 'X-GO Studio'
  $l.Save()
}
Write-Output "atalhos criados em $raiz"
