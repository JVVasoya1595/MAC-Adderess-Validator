#!/usr/bin/env node

const NetworkScanner = require("../utils/networkScanner");
const chalk = require("chalk");

const args = process.argv.slice(2);
const command = args[0];

async function main() {
    try {
        if (!command || command === "scan") {
            console.log(chalk.blue.bold("\n🔍 Network Scanner CLI\n"));
            console.log(chalk.yellow("Scanning network..."));

            const devices = await NetworkScanner.scanNetwork();

            if (devices.length === 0) {
                console.log(chalk.red("✗ No devices found"));
                process.exit(0);
            }

            console.log(chalk.green(`\n✓ Found ${devices.length} device(s)\n`));

            console.log(chalk.cyan("┌─────────────────────────────────────────┐"));
            console.log(chalk.cyan("│  MAC Address  │  IP Address  │  Vendor  │"));
            console.log(chalk.cyan("├─────────────────────────────────────────┤"));

            devices.forEach((device) => {
                const mac = (device.macAddress || "Unknown").padEnd(13);
                const ip = (device.ipAddress || "Unknown").padEnd(12);
                const vendor = (device.vendor || "Unknown").substring(0, 10);
                console.log(chalk.cyan(`│ ${mac} │ ${ip} │ ${vendor} │`));
            });

            console.log(chalk.cyan("└─────────────────────────────────────────┘\n"));

            // Summary
            console.log(chalk.cyan("Summary:"));
            console.log(chalk.white(`  Total Devices: ${devices.length}`));
            console.log(chalk.white(`  Timestamp: ${new Date().toLocaleString()}\n`));
        } else if (command === "help") {
            console.log(chalk.blue.bold("\n📖 Network Scanner CLI Help\n"));
            console.log(chalk.yellow("Commands:"));
            console.log(chalk.white("  scan   - Scan the network for connected devices (default)"));
            console.log(chalk.white("  help   - Show this help message\n"));
        } else {
            console.log(chalk.red("✗ Unknown command. Use 'help' for usage.\n"));
        }
    } catch (err) {
        console.error(chalk.red("✗ Error:"), err.message);
        process.exit(1);
    }

    process.exit(0);
}

main();
