@echo off
chcp 65001 > nul
echo.
echo ============================================
echo   해외법인 분기실적 대시보드 - POSCO INTL
echo ============================================
echo.

cd /d "%~dp0"

echo [1/2] 의존성 확인 중...
if not exist node_modules (
    echo node_modules 없음 - npm install 실행 중...
    npm install
    if errorlevel 1 (
        echo [오류] npm install 실패
        pause
        exit /b 1
    )
)

echo [2/2] 개발 서버 시작 중...
echo.
echo 브라우저에서 http://localhost:5173 으로 접속하세요
echo 종료하려면 이 창에서 Ctrl+C 를 누르세요
echo.
npm run dev -- --open
