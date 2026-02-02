$path = "$PSScriptRoot\..\frontend"
$port = 9090

Write-Host "Starting HTTP Server at http://localhost:$port" -ForegroundColor Cyan
Write-Host "Serving content from: $path" -ForegroundColor Gray

$http = [System.Net.HttpListener]::new()
$http.Prefixes.Add("http://localhost:$port/")
$http.Start()

while ($http.IsListening) {
    $context = $http.GetContext()
    $response = $context.Response
    $fileName = $context.Request.Url.LocalPath.TrimStart('/')
    
    if ([string]::IsNullOrWhiteSpace($fileName)) {
        $fileName = "index.html"
    }
    
    $filePath = Join-Path $path $fileName
    
    if (Test-Path $filePath) {
        $content = [System.IO.File]::ReadAllBytes($filePath)
        
        # Set MIME Types
        if ($fileName.EndsWith(".css")) { $response.ContentType = "text/css" }
        elseif ($fileName.EndsWith(".js")) { $response.ContentType = "application/javascript" }
        elseif ($fileName.EndsWith(".html")) { $response.ContentType = "text/html" }
        
        $response.ContentLength64 = $content.Length
        $response.OutputStream.Write($content, 0, $content.Length)
    }
    else {
        $response.StatusCode = 404
    }
    
    $response.Close()
}
