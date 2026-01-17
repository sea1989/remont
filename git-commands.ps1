# Скрипт для работы с Git
# Добавляет Git в PATH и показывает статус

# Добавить Git в PATH для текущей сессии
$env:Path += ";C:\Program Files\Git\bin"

Write-Host "Git добавлен в PATH для текущей сессии" -ForegroundColor Green
Write-Host ""
Write-Host "Текущий статус Git:" -ForegroundColor Yellow
git status
