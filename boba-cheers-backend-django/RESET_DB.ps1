# Quick Database Reset Script
Write-Host "🔄 Resetting database..." -ForegroundColor Yellow
Write-Host "This will DELETE all existing tables!" -ForegroundColor Red
Write-Host ""

$confirm = Read-Host "Type 'yes' to continue"
if ($confirm -ne 'yes') {
    Write-Host "Cancelled." -ForegroundColor Yellow
    exit
}

Write-Host "`nDropping all tables..." -ForegroundColor Cyan
$result = psql -U aditya -h localhost -p 5432 -d boba -c "DROP SCHEMA public CASCADE; CREATE SCHEMA public; GRANT ALL ON SCHEMA public TO aditya;" 2>&1

if ($LASTEXITCODE -eq 0) {
    Write-Host "✅ Database reset successful!" -ForegroundColor Green
    Write-Host "`nNow run migrations:" -ForegroundColor Cyan
    Write-Host ".\venv\Scripts\python.exe manage.py migrate" -ForegroundColor White
} else {
    Write-Host "❌ Failed to reset database" -ForegroundColor Red
    Write-Host "Error: $result" -ForegroundColor Red
    Write-Host "`nTry manually:" -ForegroundColor Yellow
    Write-Host "psql -U aditya -h localhost -p 5432 -d boba" -ForegroundColor White
    Write-Host "Then run: DROP SCHEMA public CASCADE; CREATE SCHEMA public; GRANT ALL ON SCHEMA public TO aditya;" -ForegroundColor White
}


