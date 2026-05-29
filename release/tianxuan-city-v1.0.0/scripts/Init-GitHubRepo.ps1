<#
.SYNOPSIS
    Auto-init local project as Git repo and push to GitHub.

.DESCRIPTION
    Steps:
    1. Check Git environment and GitHub Token
    2. Load config file
    3. Verify Token and get GitHub user identity
    4. Check / create remote repository (no force overwrite)
    5. Check / init local Git repository
    6. Generate or merge .gitignore
    7. Commit all changes
    8. Set default branch
    9. Add remote and push to main
    10. Set repo description, homepage, topics

    Features: status check, error recovery, idempotent, dry-run support.

.PARAMETER ConfigPath
    Path to config file. Default: same dir + Init-GitHubRepo.config.json

.PARAMETER Token
    GitHub Personal Access Token. Can also be read from env var GITHUB_TOKEN.

.PARAMETER RepoName
    Override repository name from config.

.PARAMETER Private
    Override private flag from config.

.PARAMETER NonInteractive
    Disable all interactive prompts (CI/CD mode).

.PARAMETER DryRun
    Simulate execution, do not perform real operations.

.PARAMETER OverwriteRemote
    If remote has content, do pull --rebase before push.

.PARAMETER DeleteRemoteFirst
    DANGEROUS: delete existing remote repo before creating again.

.EXAMPLE
    .\Init-GitHubRepo.ps1
    Run with default config.

.EXAMPLE
    .\Init-GitHubRepo.ps1 -RepoName "my-repo" -Private $true
    Override config via parameters.

.EXAMPLE
    .\Init-GitHubRepo.ps1 -DryRun
    Simulation only.

.NOTES
    Version: 1.0.0
    Requires: Git 2.x, PowerShell 5.1+
#>

[CmdletBinding()]
param(
    [string]$ConfigPath,
    [string]$Token,
    [string]$RepoName,
    [Nullable[bool]]$Private,
    [switch]$NonInteractive,
    [switch]$DryRun,
    [switch]$OverwriteRemote,
    [switch]$DeleteRemoteFirst
)

# Resolve script root reliably (works for both -File and dot-source modes)
if ($PSScriptRoot) {
    $ScriptRoot = $PSScriptRoot
} elseif ($MyInvocation.MyCommand.Path) {
    $ScriptRoot = Split-Path -Parent $MyInvocation.MyCommand.Path
} else {
    $ScriptRoot = (Get-Location).Path
}

if (-not $ConfigPath) {
    $ConfigPath = Join-Path $ScriptRoot "Init-GitHubRepo.config.json"
}

# ============================================================
# Strict mode and error handling
# ============================================================
$ErrorActionPreference = 'Stop'
Set-StrictMode -Version Latest

# Force UTF-8 to avoid garbled output
$OutputEncoding = [System.Text.Encoding]::UTF8
[Console]::OutputEncoding = [System.Text.Encoding]::UTF8

# ============================================================
# Helper: colored log
# ============================================================
function Write-Step {
    param([string]$Message, [string]$Status = 'INFO')
    $colors = @{
        'INFO'    = 'Cyan'
        'SUCCESS' = 'Green'
        'WARN'    = 'Yellow'
        'ERROR'   = 'Red'
        'STEP'    = 'Magenta'
        'DRY'     = 'DarkGray'
    }
    $prefix = @{
        'INFO'    = '[i]'
        'SUCCESS' = '[+]'
        'WARN'    = '[!]'
        'ERROR'   = '[x]'
        'STEP'    = '[*]'
        'DRY'     = '[~]'
    }
    Write-Host "$($prefix[$Status]) $Message" -ForegroundColor $colors[$Status]
}

function Write-Section {
    param([string]$Title)
    Write-Host ""
    Write-Host "==========================================" -ForegroundColor DarkCyan
    Write-Host "  $Title" -ForegroundColor White
    Write-Host "==========================================" -ForegroundColor DarkCyan
}

# ============================================================
# Helper: invoke shell command
# ============================================================
function Invoke-ShellCommand {
    param(
        [Parameter(Mandatory)]
        [string]$Command,
        [string]$ErrorMessage = "Command failed",
        [switch]$IgnoreError,
        [switch]$Quiet
    )

    if ($DryRun) {
        Write-Step "[DRY-RUN] Would execute: $Command" 'DRY'
        return ""
    }

    if (-not $Quiet) {
        Write-Step "Run: $Command" 'INFO'
    }

    $output = Invoke-Expression "$Command 2>&1"
    if ($LASTEXITCODE -ne 0 -and -not $IgnoreError) {
        Write-Step "$ErrorMessage" 'ERROR'
        Write-Host $output -ForegroundColor Red
        throw "$ErrorMessage (exit code: $LASTEXITCODE)"
    }

    return $output
}

# ============================================================
# Helper: GitHub API
# ============================================================
function Invoke-GitHubAPI {
    param(
        [Parameter(Mandatory)]
        [string]$Endpoint,
        [string]$Method = 'GET',
        [hashtable]$Body,
        [Parameter(Mandatory)]
        [string]$AuthToken,
        [switch]$AllowNotFound
    )

    if ($Endpoint.StartsWith('http')) {
        $url = $Endpoint
    } else {
        $url = "https://api.github.com$Endpoint"
    }
    $headers = @{
        'Authorization'        = "Bearer $AuthToken"
        'Accept'               = 'application/vnd.github+json'
        'X-GitHub-Api-Version' = '2022-11-28'
        'User-Agent'           = 'Init-GitHubRepo-Script/1.0'
    }

    $params = @{
        Uri     = $url
        Method  = $Method
        Headers = $headers
    }

    if ($Body) {
        $params['Body'] = ($Body | ConvertTo-Json -Depth 10 -Compress)
        $params['ContentType'] = 'application/json; charset=utf-8'
    }

    try {
        return Invoke-RestMethod @params
    } catch {
        $statusCode = $null
        if ($_.Exception.Response) {
            $statusCode = [int]$_.Exception.Response.StatusCode
        }
        if ($AllowNotFound -and $statusCode -eq 404) {
            return $null
        }
        throw "GitHub API request failed [$Method $Endpoint]: $($_.Exception.Message)"
    }
}

# ============================================================
# Helper: confirm
# ============================================================
function Confirm-Action {
    param(
        [string]$Message,
        [string]$DefaultChoice = 'N'
    )
    if ($NonInteractive) {
        Write-Step "[Non-interactive] Default: $DefaultChoice" 'WARN'
        return $DefaultChoice -eq 'Y'
    }
    if ($DefaultChoice -eq 'Y') {
        $choices = '[Y/n]'
    } else {
        $choices = '[y/N]'
    }
    $answer = Read-Host "$Message $choices"
    if ([string]::IsNullOrWhiteSpace($answer)) { $answer = $DefaultChoice }
    return $answer -match '^[Yy]'
}

# ============================================================
# Main
# ============================================================
try {
    Write-Section "GitHub Repo Auto-Init Script v1.0.0"

    # ----------------------------------------------------
    # Step 1: Check environment
    # ----------------------------------------------------
    Write-Section "Step 1/10  Check environment"

    $gitVersion = & git --version 2>$null
    if ($LASTEXITCODE -ne 0) {
        throw "Git not installed. Download from https://git-scm.com/downloads"
    }
    Write-Step "Git installed: $gitVersion" 'SUCCESS'

    $gitUser = & git config --global user.name
    $gitEmail = & git config --global user.email
    if (-not $gitUser -or -not $gitEmail) {
        Write-Step "Git global user.name or user.email not set" 'WARN'
        if (-not $NonInteractive) {
            if ($gitUser) { $defaultName = $gitUser } else { $defaultName = $env:USERNAME }
            $name = Read-Host "Enter Git username (default: $defaultName)"
            if ([string]::IsNullOrWhiteSpace($name)) { $name = $defaultName }
            $email = Read-Host "Enter Git email"
            if ([string]::IsNullOrWhiteSpace($email)) { throw "Email cannot be empty" }
            & git config --global user.name $name
            & git config --global user.email $email
            Write-Step "Git global config saved" 'SUCCESS'
        } else {
            throw "Non-interactive mode: please set git user.name/user.email manually"
        }
    }
    Write-Step "Git user: $gitUser ($gitEmail)" 'SUCCESS'

    # ----------------------------------------------------
    # Step 2: Load config
    # ----------------------------------------------------
    Write-Section "Step 2/10  Load config"

    if (-not (Test-Path $ConfigPath)) {
        throw "Config file not found: $ConfigPath"
    }
    $configContent = Get-Content $ConfigPath -Raw -Encoding UTF8
    $config = $configContent | ConvertFrom-Json
    Write-Step "Config loaded: $ConfigPath" 'SUCCESS'

    if ($RepoName) { $config.repoName = $RepoName }
    if ($null -ne $Private) { $config.private = [bool]$Private }

    if (-not $config.repoName) {
        throw "repoName missing in config"
    }
    if ($config.repoName -notmatch '^[a-zA-Z0-9_.-]{1,100}$') {
        throw "Invalid repo name (only letters/digits/_/-/.): $($config.repoName)"
    }

    Write-Host ""
    Write-Host "  Repo name      : $($config.repoName)" -ForegroundColor White
    Write-Host "  Description    : $($config.description)" -ForegroundColor White
    Write-Host "  Private        : $($config.private)" -ForegroundColor White
    Write-Host "  Default branch : $($config.defaultBranch)" -ForegroundColor White
    Write-Host "  Homepage       : $($config.homepage)" -ForegroundColor White
    Write-Host "  Topics         : $($config.topics -join ', ')" -ForegroundColor White
    Write-Host ""

    # ----------------------------------------------------
    # Step 3: Token
    # ----------------------------------------------------
    Write-Section "Step 3/10  Get GitHub Token"

    if (-not $Token) {
        $Token = $env:GITHUB_TOKEN
    }
    if (-not $Token) {
        if ($NonInteractive) {
            throw "Token missing. Set env GITHUB_TOKEN or use -Token."
        }
        Write-Host "  Generate token: https://github.com/settings/tokens/new" -ForegroundColor Yellow
        Write-Host "  Required scope: repo" -ForegroundColor Yellow
        $secureToken = Read-Host "Enter GitHub Personal Access Token" -AsSecureString
        $Token = [System.Runtime.InteropServices.Marshal]::PtrToStringAuto(
            [System.Runtime.InteropServices.Marshal]::SecureStringToBSTR($secureToken)
        )
    }
    if (-not $Token -or $Token.Length -lt 20) {
        throw "Token invalid or empty"
    }

    Write-Step "Verifying token and getting user identity..." 'INFO'
    $userInfo = Invoke-GitHubAPI -Endpoint '/user' -AuthToken $Token
    $githubUsername = $userInfo.login
    Write-Step "Token valid. User: $githubUsername" 'SUCCESS'

    # ----------------------------------------------------
    # Step 4: Check remote repo
    # ----------------------------------------------------
    Write-Section "Step 4/10  Check remote repo"

    $repoFullName = "$githubUsername/$($config.repoName)"
    $repoUrl = "https://github.com/$repoFullName"
    $repoApiUrl = "/repos/$repoFullName"

    Write-Step "Checking $repoFullName ..." 'INFO'
    $existingRepo = Invoke-GitHubAPI -Endpoint $repoApiUrl -AuthToken $Token -AllowNotFound

    $needCreate = $false
    if ($existingRepo) {
        Write-Step "Remote repo already exists: $repoUrl" 'WARN'
        Write-Host "  - Created at  : $($existingRepo.created_at)" -ForegroundColor Gray
        Write-Host "  - Default br. : $($existingRepo.default_branch)" -ForegroundColor Gray
        Write-Host "  - Size        : $($existingRepo.size) KB" -ForegroundColor Gray

        if ($DeleteRemoteFirst) {
            Write-Step "Will DELETE existing remote (-DeleteRemoteFirst)" 'WARN'
            if (-not $NonInteractive) {
                $confirmed = Confirm-Action "Confirm delete $repoFullName ? All commit history lost." 'N'
                if (-not $confirmed) {
                    throw "User cancelled"
                }
            }
            if (-not $DryRun) {
                Invoke-GitHubAPI -Endpoint $repoApiUrl -Method DELETE -AuthToken $Token | Out-Null
            }
            Write-Step "Remote deleted" 'SUCCESS'
            $needCreate = $true
        } else {
            Write-Step "Keep existing remote (will handle conflict if any)" 'INFO'
        }
    } else {
        Write-Step "Remote does not exist, will create" 'INFO'
        $needCreate = $true
    }

    # ----------------------------------------------------
    # Step 5: Create remote
    # ----------------------------------------------------
    if ($needCreate) {
        Write-Section "Step 5/10  Create remote repo"

        $createBody = @{
            name         = $config.repoName
            description  = $config.description
            private      = [bool]$config.private
            has_issues   = $true
            has_projects = $false
            has_wiki     = $false
            auto_init    = $false
        }
        if ($config.homepage) { $createBody['homepage'] = $config.homepage }

        if ($DryRun) {
            Write-Step "[DRY-RUN] Would create repo with: $($createBody | ConvertTo-Json -Compress)" 'DRY'
        } else {
            $newRepo = Invoke-GitHubAPI -Endpoint '/user/repos' -Method POST -Body $createBody -AuthToken $Token
            Write-Step "Repo created: $($newRepo.html_url)" 'SUCCESS'
            Start-Sleep -Seconds 2
        }
    } else {
        Write-Section "Step 5/10  Skip create"
    }

    # ----------------------------------------------------
    # Step 6: Local git
    # ----------------------------------------------------
    Write-Section "Step 6/10  Check local git"

    $projectRoot = Resolve-Path "$ScriptRoot\.." -ErrorAction Stop
    Set-Location $projectRoot
    Write-Step "Project root: $projectRoot" 'INFO'

    $gitDir = Join-Path $projectRoot ".git"
    if (Test-Path $gitDir) {
        Write-Step "Local git repo exists" 'SUCCESS'
    } else {
        Write-Step "Initializing local git repo..." 'INFO'
        Invoke-ShellCommand "git init -b $($config.defaultBranch)" -ErrorMessage "git init failed" -Quiet
        Write-Step "Local git initialized (branch: $($config.defaultBranch))" 'SUCCESS'
    }

    # ----------------------------------------------------
    # Step 7: .gitignore
    # ----------------------------------------------------
    Write-Section "Step 7/10  Handle .gitignore"

    $gitignorePath = Join-Path $projectRoot ".gitignore"
    $standardIgnore = @(
        "# === OS ==="
        ".DS_Store"
        "Thumbs.db"
        "desktop.ini"
        ""
        "# === IDE / Editor ==="
        ".vscode/"
        ".idea/"
        "*.swp"
        "*.swo"
        "*~"
        ""
        "# === Temp ==="
        "*.log"
        "*.tmp"
        "*.bak"
        "~`$*"
        ""
        "# === Dependencies ==="
        "node_modules/"
        "bower_components/"
        "vendor/"
        "package-lock.json"
        "yarn.lock"
        ""
        "# === Env config ==="
        ".env"
        ".env.local"
        ".env.*.local"
        "*.pem"
        "*.key"
        ""
        "# === Build output ==="
        "dist-build/"
        "build/"
        "out/"
        ""
        "# === Private (project specific) ==="
        "private/"
        "invite-codes.txt"
        ""
        "# === Archives ==="
        "*.zip"
        "*.tar.gz"
        "release/"
        ""
        "# === Deployment ==="
        ".deploy/"
        ".vercel/"
        ".netlify/"
    )
    $standardIgnoreText = $standardIgnore -join "`r`n"

    if (Test-Path $gitignorePath) {
        $existingContent = Get-Content $gitignorePath -Raw -Encoding UTF8
        if ($existingContent -notmatch 'private/' -or $existingContent -notmatch 'node_modules/') {
            Write-Step ".gitignore incomplete, will merge" 'WARN'
            if (-not $DryRun) {
                $merged = $standardIgnoreText + "`r`n`r`n# === Original rules ===`r`n" + $existingContent
                [System.IO.File]::WriteAllText($gitignorePath, $merged, [System.Text.UTF8Encoding]::new($false))
            }
            Write-Step ".gitignore merged" 'SUCCESS'
        } else {
            Write-Step ".gitignore exists and complete, skip" 'SUCCESS'
        }
    } else {
        Write-Step "Creating standard .gitignore" 'INFO'
        if (-not $DryRun) {
            [System.IO.File]::WriteAllText($gitignorePath, $standardIgnoreText, [System.Text.UTF8Encoding]::new($false))
        }
        Write-Step ".gitignore created" 'SUCCESS'
    }

    $privateDir = Join-Path $projectRoot "private"
    if (Test-Path $privateDir) {
        Write-Step "Detected private/ directory, excluded by .gitignore" 'WARN'
    }

    # ----------------------------------------------------
    # Step 8: Commit
    # ----------------------------------------------------
    Write-Section "Step 8/10  Commit"

    $statusOutput = & git status --porcelain 2>$null
    if (-not $statusOutput -and -not $DryRun) {
        $hasCommit = & git log -1 --oneline 2>$null
        if (-not $hasCommit) {
            Write-Step "Working tree empty and no commit" 'WARN'
            throw "No files to commit"
        } else {
            Write-Step "Working tree clean, commit exists, skip" 'SUCCESS'
        }
    } else {
        Write-Step "Adding all changes..." 'INFO'
        Invoke-ShellCommand "git add -A" -ErrorMessage "git add failed" -Quiet | Out-Null

        $stagedFiles = & git diff --cached --name-only 2>$null
        if ($stagedFiles -or $DryRun) {
            $commitMsg = $config.commitMessage
            if (-not $commitMsg) { $commitMsg = "feat: initial commit" }
            Write-Step "Committing (message: $commitMsg)..." 'INFO'
            if (-not $DryRun) {
                & git commit -m $commitMsg 2>&1 | Out-Null
                if ($LASTEXITCODE -ne 0) {
                    throw "git commit failed"
                }
            }
            Write-Step "Commit succeeded" 'SUCCESS'
        } else {
            Write-Step "Staging area empty, skip commit" 'INFO'
        }
    }

    # ----------------------------------------------------
    # Step 9: Branch + remote
    # ----------------------------------------------------
    Write-Section "Step 9/10  Configure remote"

    $currentBranch = (& git branch --show-current 2>$null)
    if (-not $currentBranch) { $currentBranch = $config.defaultBranch }
    if ($currentBranch -ne $config.defaultBranch) {
        Write-Step "Renaming branch $currentBranch to $($config.defaultBranch)" 'INFO'
        if (-not $DryRun) {
            & git branch -M $config.defaultBranch 2>&1 | Out-Null
        }
    }
    Write-Step "Current branch: $($config.defaultBranch)" 'SUCCESS'

    $remoteUrl = "https://github.com/$repoFullName.git"
    $existingRemote = & git remote get-url $config.remoteName 2>$null
    if ($LASTEXITCODE -eq 0 -and $existingRemote) {
        if ($existingRemote -ne $remoteUrl) {
            Write-Step "Updating remote $($config.remoteName): $existingRemote -> $remoteUrl" 'INFO'
            if (-not $DryRun) {
                & git remote set-url $config.remoteName $remoteUrl 2>&1 | Out-Null
            }
        } else {
            Write-Step "Remote $($config.remoteName) already correct" 'SUCCESS'
        }
    } else {
        Write-Step "Adding remote $($config.remoteName): $remoteUrl" 'INFO'
        if (-not $DryRun) {
            & git remote add $config.remoteName $remoteUrl 2>&1 | Out-Null
        }
    }
    Write-Step "Remote configured" 'SUCCESS'

    # ----------------------------------------------------
    # Step 10: Push
    # ----------------------------------------------------
    Write-Section "Step 10/10  Push to GitHub"

    $authedUrl = "https://x-access-token:$Token@github.com/$repoFullName.git"
    $branchSpec = "$($config.defaultBranch):$($config.defaultBranch)"

    if ($DryRun) {
        Write-Step "[DRY-RUN] Would push: git push $($config.remoteName) $branchSpec" 'DRY'
    } else {
        Write-Step "Pushing (this may take a moment)..." 'INFO'

        $pushOutput = & git push $authedUrl $branchSpec 2>&1
        $pushSuccess = ($LASTEXITCODE -eq 0)

        if (-not $pushSuccess) {
            $pushMessage = $pushOutput -join "`n"
            Write-Step "First push failed, analyzing..." 'WARN'

            if ($pushMessage -match 'rejected|fetch first|non-fast-forward') {
                if ($OverwriteRemote) {
                    Write-Step "Pulling remote with rebase..." 'INFO'
                    & git pull $authedUrl "$($config.defaultBranch)" --rebase --allow-unrelated-histories 2>&1 | Out-Null
                    if ($LASTEXITCODE -ne 0) {
                        throw "Pull/rebase failed, please resolve conflicts manually"
                    }
                    Write-Step "Retrying push..." 'INFO'
                    & git push $authedUrl $branchSpec 2>&1 | Out-Null
                    if ($LASTEXITCODE -ne 0) {
                        throw "Push retry failed"
                    }
                    $pushSuccess = $true
                } else {
                    Write-Host $pushMessage -ForegroundColor Red
                    throw "Push rejected: remote has content. Use -OverwriteRemote to merge or -DeleteRemoteFirst to recreate."
                }
            } else {
                Write-Host $pushMessage -ForegroundColor Red
                throw "Push failed"
            }
        }

        if ($pushSuccess) {
            $upstreamArg = "$($config.remoteName)/$($config.defaultBranch)"
            & git branch --set-upstream-to=$upstreamArg $config.defaultBranch 2>$null | Out-Null
            Write-Step "Push succeeded" 'SUCCESS'
        }
    }

    # ----------------------------------------------------
    # Extra: update repo metadata
    # ----------------------------------------------------
    if (-not $DryRun) {
        Write-Step "Updating repo metadata (description/homepage/topics)..." 'INFO'
        try {
            $updateBody = @{
                name        = $config.repoName
                description = $config.description
            }
            if ($config.homepage) { $updateBody['homepage'] = $config.homepage }
            Invoke-GitHubAPI -Endpoint $repoApiUrl -Method PATCH -Body $updateBody -AuthToken $Token | Out-Null

            if ($config.topics -and $config.topics.Count -gt 0) {
                $topicsBody = @{ names = @($config.topics) }
                Invoke-GitHubAPI -Endpoint "$repoApiUrl/topics" -Method PUT -Body $topicsBody -AuthToken $Token | Out-Null
            }
            Write-Step "Metadata updated" 'SUCCESS'
        } catch {
            Write-Step "Metadata update failed (non-fatal): $_" 'WARN'
        }
    }

    # ============================================================
    # Done
    # ============================================================
    Write-Section "All done!"
    Write-Host ""
    Write-Host "  Repo URL    : $repoUrl" -ForegroundColor Green
    Write-Host "  Clone URL   : $remoteUrl" -ForegroundColor Cyan
    Write-Host "  Branch      : $($config.defaultBranch)" -ForegroundColor White
    Write-Host "  GitHub user : $githubUsername" -ForegroundColor White
    Write-Host ""
    Write-Host "  Next time:" -ForegroundColor Yellow
    Write-Host "    git add ." -ForegroundColor Gray
    Write-Host "    git commit -m 'your message'" -ForegroundColor Gray
    Write-Host "    git push" -ForegroundColor Gray
    Write-Host ""

    exit 0

} catch {
    Write-Section "Script aborted"
    Write-Host ""
    Write-Step $_.Exception.Message 'ERROR'
    if ($_.ScriptStackTrace) {
        Write-Host ""
        Write-Host "Stack trace:" -ForegroundColor DarkGray
        Write-Host $_.ScriptStackTrace -ForegroundColor DarkGray
    }
    Write-Host ""
    Write-Host "  Troubleshoot:" -ForegroundColor Yellow
    Write-Host "    1. Check token: https://github.com/settings/tokens" -ForegroundColor Gray
    Write-Host "    2. Check network access to github.com" -ForegroundColor Gray
    Write-Host "    3. Check repo name format" -ForegroundColor Gray
    Write-Host "    4. Add -DryRun for simulation" -ForegroundColor Gray
    Write-Host ""

    exit 1
}
