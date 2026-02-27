const { exec } = require("child_process");
const { promisify } = require("util");

const execPromise = promisify(exec);

class NetworkScanner {
    // Get ARP table (Windows: arp -a)
    static async getARPTable() {
        try {
            const { stdout } = await execPromise("arp -a");
            const lines = stdout.split("\n");
            const arpEntries = [];

            lines.forEach((line) => {
                // Parse Windows arp -a format
                const match = line.match(/(\d+\.\d+\.\d+\.\d+)\s+([0-9A-Fa-f\-]+)/);
                if (match) {
                    arpEntries.push({
                        ipAddress: match[1],
                        macAddress: match[2].toUpperCase().replace(/-/g, ":"),
                    });
                }
            });

            return arpEntries;
        } catch (err) {
            console.error("Error getting ARP table:", err);
            return [];
        }
    }

    // Scan network and combine results
    static async scanNetwork() {
        try {
            const arpTable = await this.getARPTable();
            return arpTable.map((entry) => ({
                ipAddress: entry.ipAddress,
                macAddress: entry.macAddress,
                vendor: "Unknown",
                status: "Active",
                discoveredAt: new Date(),
            }));
        } catch (err) {
            console.error("Network scan error:", err);
            return [];
        }
    }
}

module.exports = NetworkScanner;
