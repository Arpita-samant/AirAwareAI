$proc = Start-Process node -ArgumentList 'dist/server.js' -WorkingDirectory 'server' -PassThru
Start-Sleep -Seconds 2
try {
    node server/test_api.mjs
} finally {
    Stop-Process -Id $proc.Id -Force
}
