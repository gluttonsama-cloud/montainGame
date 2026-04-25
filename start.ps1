# ==========================================
# Earth Reshaping Project - Robust Starter
# ==========================================
$ErrorActionPreference = "Stop"

# --- 1. Environment Check Function ---
function Check-Environment {
    Write-Host "--- Step 1: Checking Environment ---" -ForegroundColor Cyan
    
    $nodeExists = Get-Command node -ErrorAction SilentlyContinue
    $npmExists = Get-Command npm -ErrorAction SilentlyContinue

    if ($null -eq $nodeExists -or $null -eq $npmExists) {
        Write-Host "====================================================" -ForegroundColor Red
        Write-Host "[ERROR] Node.js is NOT installed or NOT in PATH." -ForegroundColor Red
        Write-Host "====================================================" -ForegroundColor Red
        Write-Host "This project requires Node.js to run." -ForegroundColor White
        Write-Host ""
        Write-Host "Please follow these steps:" -ForegroundColor Yellow
        Write-Host "1. Download Node.js from: https://nodejs.org/" -ForegroundColor White
        Write-Host "2. Install it (LTS version is recommended)." -ForegroundColor White
        Write-Host "3. Restart your terminal/computer and try again." -ForegroundColor White
        Write-Host ""
        
        $choice = Read-Host "Would you like to open the download page now? (Y/N)"
        if ($choice -eq "Y" -or $choice -eq "y") {
            Start-Process "https://nodejs.org/"
        }
        
        Write-Host "Press Enter to exit..."
        Read-Host
        exit
    }

    $nodeVersion = node -v
    $npmVersion = npm -v
    Write-Host "[OK] Node.js: $nodeVersion" -ForegroundColor Green
    Write-Host "[OK] npm: $npmVersion" -ForegroundColor Green
}

# --- 2. Path and Project Setup Function ---
function Setup-Project {
    Write-Host "--- Step 2: Locating Project ---" -ForegroundColor Cyan
    
    $scriptDir = $PSScriptRoot
    $targetPath = $null

    # Case A: package.json is in the same folder
    if (Test-Path -LiteralPath "$scriptDir\package.json") {
        $targetPath = $scriptDir
    } 
    # Case B: package.json is in a subfolder
    else {
        $subDirs = Get-ChildItem -LiteralPath $scriptDir -Directory
        foreach ($dir in $subDirs) {
            if (Test-Path -LiteralPath "$($dir.FullName)\package.json") {
                $targetPath = $dir.FullName
                break
            }
        }
    }

    if ($null -eq $targetPath) {
        Write-Host "[ERROR] package.json not found!" -ForegroundColor Red
        Write-Host "Please make sure you are running this script from the project root." -ForegroundColor Yellow
        Read-Host "Press Enter to exit"
        exit
    }

    Set-Location -LiteralPath $targetPath
    Write-Host "[OK] Working Directory: $targetPath" -ForegroundColor Green

    # Check .env
    if (-not (Test-Path -LiteralPath ".env.local")) {
        if (Test-Path -LiteralPath ".env.example") {
            Write-Host "[INFO] .env.local missing. Creating from template..." -ForegroundColor Cyan
            Copy-Item -LiteralPath ".env.example" -Destination ".env.local"
            Write-Host "[WARN] Please remember to set your GEMINI_API_KEY in .env.local" -ForegroundColor Yellow
        }
    }

    # Check node_modules
    if (-not (Test-Path -LiteralPath "node_modules")) {
        Write-Host "[INFO] node_modules not found. Running 'npm install'..." -ForegroundColor Cyan
        Write-Host "This might take a minute depending on your internet..." -ForegroundColor Gray
        try {
            npm install
        } catch {
            Write-Host "[ERROR] npm install failed." -ForegroundColor Red
            Write-Host "Please check your internet connection or try running 'npm install' manually." -ForegroundColor Yellow
            Read-Host "Press Enter to exit"
            exit
        }
    }
}

# --- 3. Execution ---
Clear-Host
Write-Host "==========================================" -ForegroundColor Green
Write-Host "   EARTH RESHAPING PROJECT STARTER" -ForegroundColor Green
Write-Host "==========================================" -ForegroundColor Green

Check-Environment
Setup-Project

Write-Host "--- Step 3: Starting Application ---" -ForegroundColor Cyan
Write-Host "[SUCCESS] Launching development server..." -ForegroundColor Green
Write-Host "Once started, the app will be available at: http://localhost:5173" -ForegroundColor Gray
Write-Host "------------------------------------------"

npm run dev

pause
