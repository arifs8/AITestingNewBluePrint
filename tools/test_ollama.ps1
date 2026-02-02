
$ErrorActionPreference = "Stop"

Write-Host "1. Testing Connection to Ollama (localhost:11434)..." -ForegroundColor Cyan
try {
    $response = Invoke-RestMethod -Uri "http://localhost:11434/" -Method Head
    Write-Host "   SUCCESS: Server is reachable." -ForegroundColor Green
}
catch {
    Write-Host "   FAIL: Could not connect to localhost:11434. Ensure Ollama is running." -ForegroundColor Red
    exit 1
}

Write-Host "`n2. Testing Generation (Model: llama3.2)..." -ForegroundColor Cyan
$payload = @{
    model  = "llama3.2"
    prompt = "Say 'Hello from Ollama' and nothing else."
    stream = $false
}
$jsonPayload = $payload | ConvertTo-Json

try {
    $genResponse = Invoke-RestMethod -Uri "http://localhost:11434/api/generate" -Method Post -Body $jsonPayload -ContentType "application/json"
    Write-Host "   SUCCESS: Model Responded." -ForegroundColor Green
    Write-Host "   Response: $($genResponse.response)" -ForegroundColor Yellow
}
catch {
    Write-Host "   FAIL: Generation failed." -ForegroundColor Red
    Write-Host "   Error: $_" -ForegroundColor Red
    exit 1
}
