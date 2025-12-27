# Complete Django Backend Setup Script
# This script resets the database and runs all migrations

Write-Host "🧋 Boba Cheers Django Backend - Complete Setup" -ForegroundColor Cyan
Write-Host "=" * 60 -ForegroundColor Cyan

# Step 1: Reset Database
Write-Host "`n📊 Step 1: Resetting database..." -ForegroundColor Yellow
Write-Host "   Dropping all existing tables..." -ForegroundColor Gray

$dropCommand = "DROP SCHEMA public CASCADE; CREATE SCHEMA public; GRANT ALL ON SCHEMA public TO aditya;"
$result = psql -U aditya -h localhost -p 5432 -d boba -c $dropCommand 2>&1

if ($LASTEXITCODE -eq 0) {
    Write-Host "   ✅ Database reset successful!" -ForegroundColor Green
} else {
    Write-Host "   ⚠️  Warning: Database reset may have failed" -ForegroundColor Yellow
    Write-Host "   Error: $result" -ForegroundColor Red
    Write-Host "`n   Try manually:" -ForegroundColor Yellow
    Write-Host "   psql -U aditya -h localhost -p 5432 -d boba" -ForegroundColor White
    Write-Host "   Then run: DROP SCHEMA public CASCADE; CREATE SCHEMA public; GRANT ALL ON SCHEMA public TO aditya;" -ForegroundColor White
    $continue = Read-Host "`n   Continue anyway? (y/n)"
    if ($continue -ne 'y') {
        exit
    }
}

# Step 2: Create Migrations
Write-Host "`n📦 Step 2: Creating migrations..." -ForegroundColor Yellow
py manage.py makemigrations

if ($LASTEXITCODE -ne 0) {
    Write-Host "   ❌ Failed to create migrations!" -ForegroundColor Red
    exit 1
}
Write-Host "   ✅ Migrations created!" -ForegroundColor Green

# Step 3: Run Migrations
Write-Host "`n🔄 Step 3: Running migrations..." -ForegroundColor Yellow
py manage.py migrate

if ($LASTEXITCODE -ne 0) {
    Write-Host "   ❌ Migration failed!" -ForegroundColor Red
    Write-Host "`n   Check the error above and fix it." -ForegroundColor Yellow
    exit 1
}
Write-Host "   ✅ Migrations completed!" -ForegroundColor Green

# Step 4: Seed Database
Write-Host "`n🌱 Step 4: Seeding database..." -ForegroundColor Yellow
py manage.py seed_data

if ($LASTEXITCODE -ne 0) {
    Write-Host "   ⚠️  Seeding failed (may be OK if data already exists)" -ForegroundColor Yellow
} else {
    Write-Host "   ✅ Database seeded!" -ForegroundColor Green
}

# Step 5: Summary
Write-Host "`n" + "=" * 60 -ForegroundColor Cyan
Write-Host "🎉 Setup Complete!" -ForegroundColor Green
Write-Host "`n📋 Next Steps:" -ForegroundColor Cyan
Write-Host "   1. Start server: py manage.py runserver" -ForegroundColor White
Write-Host "   2. Test API: http://localhost:8000/health/" -ForegroundColor White
Write-Host "   3. Access Admin: http://localhost:8000/admin/" -ForegroundColor White
Write-Host "   4. API Docs: http://localhost:8000/api/docs/" -ForegroundColor White
Write-Host "`n📋 Test Credentials:" -ForegroundColor Cyan
Write-Host "   Customer: +1234567890 / password123" -ForegroundColor White
Write-Host "   Store Admin: downtown_admin / password123" -ForegroundColor White
Write-Host "=" * 60 -ForegroundColor Cyan




