# Quick fix script to reset database and run migrations

Write-Host "🔄 Resetting database..." -ForegroundColor Yellow

# Drop all tables
Write-Host "`n📊 Dropping all existing tables..." -ForegroundColor Cyan
$dropCommand = "DROP SCHEMA public CASCADE; CREATE SCHEMA public; GRANT ALL ON SCHEMA public TO aditya;"
psql -U aditya -h localhost -p 5432 -d boba -c $dropCommand

if ($LASTEXITCODE -eq 0) {
    Write-Host "✅ Tables dropped successfully!" -ForegroundColor Green
    
    Write-Host "`n📦 Running Django migrations..." -ForegroundColor Cyan
    py manage.py migrate
    
    if ($LASTEXITCODE -eq 0) {
        Write-Host "✅ Migrations completed!" -ForegroundColor Green
        
        Write-Host "`n🌱 Seeding database..." -ForegroundColor Cyan
        py manage.py seed_data
        
        Write-Host "`n🎉 Database setup complete!" -ForegroundColor Green
    } else {
        Write-Host "❌ Migration failed!" -ForegroundColor Red
    }
} else {
    Write-Host "❌ Failed to drop tables!" -ForegroundColor Red
    Write-Host "`nTry manually:" -ForegroundColor Yellow
    Write-Host "psql -U aditya -h localhost -p 5432 -d boba" -ForegroundColor White
    Write-Host "Then run: DROP SCHEMA public CASCADE; CREATE SCHEMA public; GRANT ALL ON SCHEMA public TO aditya;" -ForegroundColor White
}






