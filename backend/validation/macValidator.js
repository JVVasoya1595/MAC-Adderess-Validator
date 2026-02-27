const validateMAC = (mac) => {
    if (!mac) return false;
    const regex = /^([0-9A-Fa-f]{2}[:-]){5}([0-9A-Fa-f]{2})$|^([0-9a-fA-F]{4}\.[0-9a-fA-F]{4}\.[0-9a-fA-F]{4})$/;
    return regex.test(mac);
};

module.exports = { validateMAC };
