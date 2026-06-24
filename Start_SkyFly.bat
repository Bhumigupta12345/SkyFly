@echo off
echo ===================================================
echo           Starting SkyFly Booking System
echo ===================================================
echo.

echo [1/3] Starting Backend Server (Java Spring Boot)...
start "SkyFly Backend" cmd /k "cd backend && .\mvnw.cmd spring-boot:run"

echo [2/3] Starting Frontend Server (React / Vite)...
start "SkyFly Frontend" cmd /k "cd frontend && npm run dev"

echo [3/3] Waiting for servers to initialize...
timeout /t 15

echo Opening SkyFly in your default browser...
start http://localhost:5173

echo.
echo ===================================================
echo SkyFly is now running! 
echo Keep the two black command prompt windows open while
echo you are using the application.
echo ===================================================
echo.
pause
