:: Kill Node processes
taskkill /F /IM node.exe >nul 2>&1

:: Delete node_modules and lock file
rmdir /s /q node_modules
del /q package-lock.json

:: Delete old generated Prisma client
rmdir /s /q node_modules\.prisma

:: Delete Prisma client folder if exists
rmdir /s /q prisma/client
