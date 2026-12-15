$ErrorActionPreference = 'Stop'
$landing = (Resolve-Path -LiteralPath (Join-Path $PSScriptRoot '..')).Path
$originals = Join-Path (Split-Path $landing -Parent) 'DOCS/FOTOS'
$library = Join-Path $landing 'asset-library'
$mapping = [ordered]@{
  '1'  = 'inmersion-exterior/actividad-grupal-en-pradera-01.jpg'
  '2'  = 'inmersion-exterior/actividad-en-sendero-01.jpg'
  '3'  = 'inmersion-exterior/actividad-en-sendero-02.jpg'
  '4'  = 'inmersion-exterior/actividad-grupal-en-pradera-02.jpg'
  '5'  = 'talleres/mesa-de-materiales-en-pabellon-01.jpg'
  '6'  = 'retratos/retrato-de-dos-participantes-01.jpg'
  '7'  = 'talleres/detalle-de-cartel-colaborativo-01.jpg'
  '8'  = 'talleres/actividad-de-carteles-en-piso-01.jpg'
  '9'  = 'inmersion-exterior/actividad-grupal-en-sendero-01.jpg'
  '10' = 'talleres/grupos-de-trabajo-en-pabellon-01.jpg'
  '11' = 'talleres/mesa-redonda-de-trabajo-01.jpg'
  '12' = 'talleres/grupos-de-trabajo-en-pabellon-02.jpg'
  '13' = 'talleres/circulo-de-trabajo-en-pabellon-01.jpg'
  '14' = 'inmersion-exterior/dinamica-de-movimiento-01.jpg'
  '15' = 'encuentros/conversacion-en-pabellon-01.jpg'
  '16' = 'encuentros/conversacion-en-pabellon-02.jpg'
  '17' = 'encuentros/conversacion-en-pabellon-03.jpg'
  '18' = 'retratos/fotografia-grupal-frente-a-pabellon-01.jpg'
  '19' = 'inmersion-exterior/actividad-en-sendero-03.jpg'
  '20' = 'auditorio/presentacion-desde-el-lateral-01.jpg'
  '21' = 'auditorio/publico-en-auditorio-01.jpg'
  '22' = 'auditorio/presentacion-desde-el-lateral-02.jpg'
}

$found = Get-ChildItem -File -LiteralPath $originals
if ($found.Count -ne $mapping.Count) { throw 'El catálogo requiere revisión: cambió el número de originales.' }

$records = foreach ($id in $mapping.Keys) {
  $name = if ($id -eq '1') { 'IMG-20241031-WA0009.jpg' } else { "IMG-20241031-WA0009 ($id).jpg" }
  $source = Join-Path $originals $name
  $copy = Join-Path $library $mapping[$id]
  $hash = (Get-FileHash -LiteralPath $source).Hash
  [IO.Directory]::CreateDirectory((Split-Path $copy -Parent)) | Out-Null
  if (Test-Path -LiteralPath $copy) {
    if ((Get-FileHash -LiteralPath $copy).Hash -ne $hash) { throw "Copia existente distinta: $copy" }
  } else {
    Copy-Item -LiteralPath $source -Destination $copy
  }
  [pscustomobject]@{
    original = "DOCS/FOTOS/$name"
    copia = "Landing/asset-library/$($mapping[$id])"
    sha256 = $hash
    uso = if ($id -eq '7') { 'Derivado web: detalle sin rostros' } else { 'Archivo local' }
  }
}
$records | Export-Csv -LiteralPath (Join-Path $library 'catalogo.csv') -NoTypeInformation -Encoding utf8
$records | Group-Object sha256 | Where-Object Count -GT 1 | Select-Object Count,Name
Write-Output "$($records.Count) fotografías copiadas e identificadas."
