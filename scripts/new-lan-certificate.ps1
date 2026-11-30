using namespace System.Security.Cryptography
using namespace System.Security.Cryptography.X509Certificates

[CmdletBinding()]
param(
    [Parameter(Mandatory)]
    [System.Net.IPAddress]$LanAddress
)

$ErrorActionPreference = 'Stop'
$tlsPath = Join-Path $PSScriptRoot '../.tls'
if (Test-Path -LiteralPath $tlsPath) {
    throw 'The .tls folder already exists. Rename it before creating a new certificate.'
}

$caKey = [RSA]::Create(2048)
$serverKey = [RSA]::Create(2048)
try {
    $caRequest = [CertificateRequest]::new('CN=Laboratory Syntheses Local CA', $caKey,
        [HashAlgorithmName]::SHA256, [RSASignaturePadding]::Pkcs1)
    $caRequest.CertificateExtensions.Add([X509BasicConstraintsExtension]::new($true, $false, 0, $true))
    $caRequest.CertificateExtensions.Add([X509KeyUsageExtension]::new(
        [X509KeyUsageFlags]::KeyCertSign -bor [X509KeyUsageFlags]::CrlSign, $true))
    $now = [DateTimeOffset]::UtcNow
    $ca = $caRequest.CreateSelfSigned($now.AddMinutes(-5), $now.AddYears(1))

    $serverRequest = [CertificateRequest]::new("CN=$LanAddress", $serverKey,
        [HashAlgorithmName]::SHA256, [RSASignaturePadding]::Pkcs1)
    $serverRequest.CertificateExtensions.Add([X509BasicConstraintsExtension]::new($false, $false, 0, $true))
    $serverRequest.CertificateExtensions.Add([X509KeyUsageExtension]::new(
        [X509KeyUsageFlags]::DigitalSignature -bor [X509KeyUsageFlags]::KeyEncipherment, $true))
    $usages = [OidCollection]::new()
    [void]$usages.Add([Oid]::new('1.3.6.1.5.5.7.3.1'))
    $serverRequest.CertificateExtensions.Add([X509EnhancedKeyUsageExtension]::new($usages, $false))
    $names = [SubjectAlternativeNameBuilder]::new()
    $names.AddIpAddress($LanAddress)
    $names.AddIpAddress([System.Net.IPAddress]::Loopback)
    $names.AddDnsName('localhost')
    $serverRequest.CertificateExtensions.Add($names.Build())
    $serial = [RandomNumberGenerator]::GetBytes(16)
    $server = $serverRequest.Create($ca, $now.AddMinutes(-5), $now.AddDays(30), $serial)

    New-Item -ItemType Directory -Path $tlsPath | Out-Null
    Set-Content -LiteralPath (Join-Path $tlsPath 'server.pem') -Value $server.ExportCertificatePem() -Encoding ascii
    Set-Content -LiteralPath (Join-Path $tlsPath 'server-key.pem') -Value $serverKey.ExportPkcs8PrivateKeyPem() -Encoding ascii
    [IO.File]::WriteAllBytes((Join-Path $tlsPath 'lab7-ca.cer'), $ca.Export([X509ContentType]::Cert))
    Set-Content -LiteralPath (Join-Path $tlsPath 'lab7-ca.pem') -Value $ca.ExportCertificatePem() -Encoding ascii
    Write-Output "https://${LanAddress}:8443"
}
finally {
    if ($server) { $server.Dispose() }
    if ($ca) { $ca.Dispose() }
    $serverKey.Dispose()
    $caKey.Dispose()
}
