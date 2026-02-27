import { ouiData } from './ouiData';

// Utility functions for MAC Address Calculation

export function isValidMAC(mac) {
    if (!mac) return false;
    // Supports: 00:11:22:33:44:55, 00-11-22-33-44-55, 0011.2233.4455
    // Also supports common typo where user forgets separators if exactly 12 chars, but standard regex prefers separators
    // Expanded regex to allow common formats
    const clean = mac.replace(/[^0-9A-Fa-f]/g, '');
    if (clean.length !== 12) return false;

    return true; // Simple length validation of hex chars often suffices if we clean it first
}

export function formatMAC(mac) {
    // Standardize to XX:XX:XX:XX:XX:XX uppercase
    if (!mac) return "";
    let clean = mac.replace(/[^0-9A-Fa-f]/g, '');
    if (clean.length !== 12) return mac; // Return original if not 12 hex chars

    return clean.match(/.{1,2}/g).join(':').toUpperCase();
}

export function getMACInfo(mac) {
    if (!isValidMAC(mac)) return null;

    const formatted = formatMAC(mac);
    const firstByte = parseInt(formatted.substring(0, 2), 16);

    // 1. Unicast vs Multicast (I/G bit - LSB of first byte)
    // 0 = Unicast, 1 = Multicast
    const isMulticast = (firstByte & 1) === 1;
    const type = formatted === "FF:FF:FF:FF:FF:FF" ? "Broadcast" : (isMulticast ? "Multicast" : "Unicast");

    // 2. Globally Unique vs Locally Administered (U/L bit - 2nd LSB of first byte)
    // 0 = Globally Unique (OUI enforced), 1 = Locally Administered
    const isLocal = (firstByte & 2) === 2;
    const adminType = isLocal ? "Locally Administered" : "Globally Unique (OUI)";

    // 3. OUI (Organizationally Unique Identifier) - First 3 bytes
    const oui = formatted.substring(0, 8); // "XX:XX:XX"

    // Vendor Lookup
    const vendor = ouiData[oui] || "Unknown Vendor";

    // 4. NIC Specific - Last 3 bytes
    const nic = formatted.substring(9); // "XX:XX:XX"

    const binary = formatted.split(':').map(hex => parseInt(hex, 16).toString(2).padStart(8, '0')).join(':');

    return {
        formatted,
        type,
        adminType,
        oui,
        vendor,
        nic,
        binary,
        firstByteBin: parseInt(formatted.substring(0, 2), 16).toString(2).padStart(8, '0')
    };
}
