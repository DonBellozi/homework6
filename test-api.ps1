# Start server in separate process
$proc = Start-Process -FilePath "node" -ArgumentList "dist/main.js" -PassThru -WindowStyle Minimized
Write-Host "Server PID: $($proc.Id)"
Start-Sleep -Seconds 3

# Test 1: GET /items (empty)
Write-Host ""
Write-Host "=== Test 1: GET /items (empty) ==="
try {
    $result = Invoke-RestMethod -Uri "http://127.0.0.1:3000/items" -Method Get
    Write-Host "Status: OK"
    $result | ConvertTo-Json -Depth 5
} catch {
    Write-Host "FAIL: $_"
}

# Test 2: POST /items
Write-Host ""
Write-Host "=== Test 2: POST /items ==="
$body = @{
    equipmentName = "Станок ЧПУ"
    equipmentType = "Токарный"
    description = "Сломалась суппорт"
    priority = "high"
} | ConvertTo-Json

try {
    $created = Invoke-RestMethod -Uri "http://127.0.0.1:3000/items" -Method Post -ContentType "application/json" -Body $body
    Write-Host "Status: 201 Created"
    $created | ConvertTo-Json -Depth 5
} catch {
    Write-Host "FAIL: $_"
}

# Test 3: POST second item
Write-Host ""
Write-Host "=== Test 3: POST second item ==="
$body2 = @{
    equipmentName = "Пресс гидравлический"
    equipmentType = "Штампующее"
    description = "Требуется замена насоса"
    priority = "critical"
} | ConvertTo-Json

try {
    $created2 = Invoke-RestMethod -Uri "http://127.0.0.1:3000/items" -Method Post -ContentType "application/json" -Body $body2
    Write-Host "Status: 201 Created"
    $created2 | ConvertTo-Json -Depth 5
} catch {
    Write-Host "FAIL: $_"
}

# Test 4: GET /items (after POST)
Write-Host ""
Write-Host "=== Test 4: GET /items (2 items) ==="
try {
    $result = Invoke-RestMethod -Uri "http://127.0.0.1:3000/items" -Method Get
    Write-Host "Status: OK, count: $($result.Count)"
    $result | ConvertTo-Json -Depth 5
} catch {
    Write-Host "FAIL: $_"
}

# Cleanup
Write-Host ""
Write-Host "=== Stopping server ==="
Stop-Process -Id $proc.Id -Force
Write-Host "Done!"
