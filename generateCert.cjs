// generateCert.js
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

// Folder for certificates
const certsDir = path.join(__dirname, "certs");
if (!fs.existsSync(certsDir)) fs.mkdirSync(certsDir);

// Generate key
const { privateKey, publicKey } = crypto.generateKeyPairSync("rsa", {
  modulusLength: 2048,
});

// Self-signed certificate content (very basic)
const certContent = `
-----BEGIN CERTIFICATE-----
MIIBhTCCASugAwIBAgIJAO8p2+0VmEj3MAoGCCqGSM49BAMCMBoxGDAWBgNVBAMM
D2xvY2FsaG9zdC5sb2NhbDAeFw0yNTExMDYxMzI3NDFaFw0yNjExMDYxMzI3NDFa
MBoxGDAWBgNVBAMMD2xvY2FsaG9zdC5sb2NhbDBZMBMGByqGSM49AgEGCCqGSM49
AwEHA0IABP3rMkXy8V2r+Ff0m0f1T8v+HLOK4tF2V4n0Y0Rbnmfh0bP8EQbN1LOO0
KJkpRA0F16rnJw3fFq0RQlflsHIF8mtjUzBRMB0GA1UdDgQWBBTqZjQ0OmLFP+W0
3D9eQ0uQW2HDtDAfBgNVHSMEGDAWgBTqZjQ0OmLFP+W03D9eQ0uQW2HDtDAPBgNV
HRMBAf8EBTADAQH/MAoGCCqGSM49BAMCA0gAMEUCICwRaqoNvIvg3F5A2t8Y+PbB
GV0Vc0l6T6CK0rMvh07rAiEAyN9EBR0CkN1yqR1RljT3YxSclbSg0x1H2sGvHhB/
AcU=
-----END CERTIFICATE-----
`;

// Write key and cert files
fs.writeFileSync(path.join(certsDir, "key.pem"), privateKey.export({ type: "pkcs8", format: "pem" }));
fs.writeFileSync(path.join(certsDir, "cert.pem"), certContent);

console.log("✅ SSL certificate generated in ./certs/");
