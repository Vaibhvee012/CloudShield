
$ErrorActionPreference = "Continue"

$Root = $PSScriptRoot
$Report = Join-Path $Root "cloudshield-audit-report.txt"
$Results = @()

function Run-Check {
    param(
        [string]$Name,
        [string]$Directory,
        [string]$Command,
        [string[]]$Arguments
    )

    Write-Host "`n========================================" -ForegroundColor Cyan
    Write-Host "CHECK: $Name" -ForegroundColor Cyan
    Write-Host "========================================"

    Push-Location $Directory

    try {
        & $Command @Arguments 2>&1 | Tee-Object -FilePath $Report -Append
        $Code = $LASTEXITCODE

        if ($Code -eq 0) {
            $Status = "PASS"
            Write-Host "$Name : PASS" -ForegroundColor Green
        }
        else {
            $Status = "FAIL"
            Write-Host "$Name : FAIL (Exit code: $Code)" -ForegroundColor Red
        }

        $script:Results += [PSCustomObject]@{
            Check = $Name
            Status = $Status
            ExitCode = $Code
        }
    }
    catch {
        Write-Host "$Name : ERROR - $_" -ForegroundColor Red
        $script:Results += [PSCustomObject]@{
            Check = $Name
            Status = "ERROR"
            ExitCode = -1
        }
    }
    finally {
        Pop-Location
    }
}

"CloudShield Project Audit - $(Get-Date)" | Set-Content $Report

$Backend = Join-Path $Root "Backend"
$Frontend = Join-Path $Root "Frontend"

# Backend checks
Run-Check "Backend TypeScript Build" $Backend "npm" @("run", "build")
Run-Check "Backend Unit Tests" $Backend "npm" @("test")
Run-Check "Prisma Schema Validation" $Backend "npx" @("prisma", "validate")
Run-Check "Prisma Migration Status" $Backend "npx" @("prisma", "migrate", "status")

# Frontend checks
Run-Check "Frontend TypeScript and Production Build" $Frontend "npm" @("run", "build")
Run-Check "Frontend Unit Tests" $Frontend "npm" @("test")
Run-Check "Frontend ESLint" $Frontend "npm" @("run", "lint")

# Git whitespace check
Run-Check "Git Diff Check" $Root "git" @("diff", "--check")

# Final report
Write-Host "`n========================================" -ForegroundColor Cyan
Write-Host "CLOUDSHIELD AUDIT SUMMARY" -ForegroundColor Cyan
Write-Host "========================================"

$Results | Format-Table -AutoSize

$Passed = @($Results | Where-Object Status -eq "PASS").Count
$Failed = @($Results | Where-Object Status -eq "FAIL").Count
$Errors = @($Results | Where-Object Status -eq "ERROR").Count

Write-Host "Passed: $Passed" -ForegroundColor Green
Write-Host "Failed: $Failed" -ForegroundColor Red
Write-Host "Errors: $Errors" -ForegroundColor Yellow

$Results | Format-Table -AutoSize | Out-String | Add-Content $Report

Write-Host "`nReport saved to: $Report" -ForegroundColor Green
