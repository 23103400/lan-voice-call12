// backend/generate-cert.js
// Generates a local self-signed certificate for HTTPS development on LAN.
// Run with: npm run setup
const forge = require('node-forge');
const fs = require('fs');
const path = require('path');

// Generate a 2048-bit RSA key pair for the HTTPS certificate.
const keys = forge.pki.rsa.generateKeyPair(2048);

// Create a certificate that is valid for one year from today.
const cert = forge.pki.createCertificate();
cert.publicKey = keys.publicKey;
cert.serialNumber = '01';
cert.validity.notBefore = new Date();
cert.validity.notAfter = new Date();
cert.validity.notAfter.setFullYear(cert.validity.notAfter.getFullYear() + 1);

// Basic identity shown inside the certificate.
const attrs = [
    { name: 'commonName', value: 'localhost' },
    { name: 'organizationName', value: 'LAN Voice' }
];
cert.setSubject(attrs);
cert.setIssuer(attrs);

// Subject Alternative Names allow browsers to accept the cert for these hosts.
// Add your current LAN IP here if it changes.
cert.setExtensions([
    {
        name: 'subjectAltName',
        altNames: [
            { type: 2, value: 'localhost' },
            { type: 7, ip: '127.0.0.1' },
            { type: 7, ip: '10.45.163.122' }
        ]
    }
]);

// Sign the certificate using the generated private key.
cert.sign(keys.privateKey, forge.md.sha256.create());

// Ensure the certs folder exists before writing files.
const certDir = path.join(__dirname, 'certs');
if (!fs.existsSync(certDir)) {
    fs.mkdirSync(certDir);
}

// Convert the certificate and private key to PEM files used by backend/server.js.
const certPem = forge.pki.certificateToPem(cert);
const keyPem = forge.pki.privateKeyToPem(keys.privateKey);

fs.writeFileSync(path.join(certDir, 'cert.pem'), certPem);
fs.writeFileSync(path.join(certDir, 'key.pem'), keyPem);

console.log('✓ Certificates generated in ./certs/');
console.log('  - cert.pem');
console.log('  - key.pem');
console.log('\nNow run: npm start');
