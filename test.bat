@echo off
REM Script to run backend tests with coverage report

echo Running Sweet Shop Backend Tests...
echo =====================================
echo.

cd backend

REM Check if node_modules exists
if not exist "node_modules" (
    echo Installing dependencies...
    npm install
)

echo Running tests...
npm test -- --coverage

echo.
echo =====================================
echo Test run complete!
echo =====================================
pause
