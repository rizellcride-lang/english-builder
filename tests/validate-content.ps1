$ErrorActionPreference='Stop'
if (Get-Command node -ErrorAction SilentlyContinue) {
  node (Join-Path $PSScriptRoot 'validate-content.js')
  if ($LASTEXITCODE -ne 0) { throw 'JavaScript content validation failed' }
} else {
  throw 'Node.js is required. Run tests/validate-content.js with Node.js.'
}
