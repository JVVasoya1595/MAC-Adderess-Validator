// ==================== IP Validation Logic ====================

class IPValidator {
    constructor() {
        this.history = this.loadHistory();
        this.init();
    }

    init() {
        // DOM Elements
        this.ipInput = document.getElementById('ipInput');
        this.validateBtn = document.getElementById('validateBtn');
        this.clearBtn = document.getElementById('clearBtn');
        this.resultsSection = document.getElementById('resultsSection');
        this.resultGrid = document.getElementById('resultGrid');
        this.copyBtn = document.getElementById('copyBtn');
        this.themeToggle = document.getElementById('themeToggle');
        this.historyList = document.getElementById('historyList');
        this.clearHistoryBtn = document.getElementById('clearHistoryBtn');
        this.mainCard = document.querySelector('.main-card');
        this.visualizerContent = document.getElementById('visualizerContent');
        this.docBtn = document.getElementById('docBtn');
        this.modalOverlay = document.getElementById('modalOverlay');
        this.closeModalBtn = document.getElementById('closeModal');

        // Event Listeners
        this.validateBtn.addEventListener('click', () => this.validateIP());
        this.ipInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.validateIP();
        });
        this.ipInput.addEventListener('input', () => this.toggleClearButton());
        this.clearBtn.addEventListener('click', () => this.clearInput());
        this.copyBtn.addEventListener('click', () => this.copyResults());
        this.clearHistoryBtn.addEventListener('click', () => this.clearHistory());

        // Modal Listeners
        this.docBtn.addEventListener('click', () => this.toggleModal(true));
        this.closeModalBtn.addEventListener('click', () => this.toggleModal(false));
        this.modalOverlay.addEventListener('click', (e) => {
            if (e.target === this.modalOverlay) this.toggleModal(false);
        });

        // Parallax Effect
        document.addEventListener('mousemove', (e) => this.handleParallax(e));

        // Initialize
        this.loadTheme();
        this.renderHistory();
        this.createFloatingParticles();
    }

    traceLog(message, type = 'info') {
        const entry = document.createElement('div');
        entry.className = `log-entry ${type}`;
        const timestamp = new Date().toLocaleTimeString([], { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' });
        entry.textContent = `[${timestamp}] ${message}`;
        this.visualizerContent.appendChild(entry);
        this.visualizerContent.scrollTop = this.visualizerContent.scrollHeight;
    }

    handleParallax(e) {
        if (!this.mainCard) return;
        const x = (window.innerWidth / 2 - e.pageX) / 50;
        const y = (window.innerHeight / 2 - e.pageY) / 50;
        this.mainCard.style.transform = `perspective(1000px) rotateX(${y}deg) rotateY(${-x}deg)`;
    }

    toggleModal(show) {
        this.modalOverlay.classList.toggle('active', show);
    }

    createFloatingParticles() {
        const bg = document.querySelector('.background-animation');
        for (let i = 0; i < 20; i++) {
            const dot = document.createElement('div');
            dot.className = 'quantum-dot';
            dot.style.left = Math.random() * 100 + '%';
            dot.style.top = Math.random() * 100 + '%';
            dot.style.animationDelay = Math.random() * 5 + 's';
            bg.appendChild(dot);
        }
    }

    // ==================== Theme Management ====================
    toggleTheme() {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
    }

    loadTheme() {
        const savedTheme = localStorage.getItem('theme') || 'light';
        document.documentElement.setAttribute('data-theme', savedTheme);
    }

    // ==================== Input Management ====================
    async traceLog(message, type = 'info') {
        await new Promise(resolve => setTimeout(resolve, 250)); // Artificial delay for study visualization
        const entry = document.createElement('div');
        entry.className = `log-entry ${type}`;
        const timestamp = new Date().toLocaleTimeString([], { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' });
        entry.textContent = `[${timestamp}] ${message}`;
        this.visualizerContent.appendChild(entry);
        this.visualizerContent.scrollTop = this.visualizerContent.scrollHeight;
    }

    toggleClearButton() {
        if (this.ipInput.value.trim()) {
            this.clearBtn.classList.add('visible');
        } else {
            this.clearBtn.classList.remove('visible');
        }
    }

    clearInput() {
        this.ipInput.value = '';
        this.toggleClearButton();
        this.ipInput.focus();
    }

    // ==================== IP Validation ====================
    async validateIP() {
        const input = this.ipInput.value.trim();

        this.visualizerContent.innerHTML = '';
        await this.traceLog('Initializing diagnostic sequence...', 'info');

        if (!input) {
            await this.traceLog('Error: Input string is null or empty', 'error');
            this.showError('ERROR: NO_INPUT_DETECTED');
            return;
        }

        await this.traceLog(`Input detected: "${input}"`, 'info');

        // Add loading state
        const originalBtnText = this.validateBtn.innerHTML;
        this.validateBtn.disabled = true;
        this.validateBtn.innerHTML = '<span>SEQUENCING...</span>';

        await this.traceLog('Consulting protocol database...', 'info');
        await new Promise(resolve => setTimeout(resolve, 300));

        // Handle CIDR notation
        let ip = input;
        let cidr = null;
        if (input.includes('/')) {
            await this.traceLog('CIDR notation detected. Splitting segments...', 'warning');
            [ip, cidr] = input.split('/');
            cidr = parseInt(cidr);
            await this.traceLog(`IP segment: ${ip}`, 'info');
            await this.traceLog(`Prefix length: /${cidr}`, 'success');
            if (isNaN(cidr) || cidr < 0 || cidr > 128) {
                await this.traceLog('Critical Error: CIDR value out of bounds (0-128)', 'error');
                this.showError('ERROR: INVALID_CIDR_FORMAT');
                this.validateBtn.disabled = false;
                this.validateBtn.innerHTML = originalBtnText;
                return;
            }
        } else {
            await this.traceLog('Standard IP detected. Using class-based auto-mask.', 'info');
        }

        const result = await this.analyzeIP(ip, cidr);
        this.displayResults(result);
        this.addToHistory(input, result);

        this.validateBtn.disabled = false;
        this.validateBtn.innerHTML = originalBtnText;
    }

    async analyzeIP(ip, cidr = null) {
        await this.traceLog(`Comparing input against protocol patterns...`, 'info');

        // Check IPv4
        if (this.isIPv4(ip)) {
            await this.traceLog('IPv4 Regex match found.', 'success');
            if (cidr !== null && (cidr < 0 || cidr > 32)) {
                await this.traceLog('Subnet Error: IPv4 prefix must be between 0 and 32 bits.', 'error');
                return { valid: false, message: 'CIDR for IPv4 must be 0-32' };
            }
            await this.traceLog('Executing bit-level octet check...', 'info');
            return await this.analyzeIPv4(ip, cidr);
        }

        // Check IPv6
        if (this.isIPv6(ip)) {
            await this.traceLog('IPv6 Hexadecimal pattern match found.', 'success');
            if (cidr !== null && (cidr < 0 || cidr > 128)) {
                this.traceLog('Subnet Error: IPv6 prefix must be between 0 and 128 bits.', 'error');
                return { valid: false, message: 'CIDR for IPv6 must be 0-128' };
            }
            this.traceLog('Beginning hexadecimal segment expansion...', 'info');
            return this.analyzeIPv6(ip, cidr);
        }

        this.traceLog('Network Failure: Input does not conform to standard IP syntax (v4/v6).', 'error');
        return {
            valid: false,
            type: 'Invalid',
            message: 'Invalid IP address format'
        };
    }

    // ==================== IPv4 Validation ====================
    isIPv4(ip) {
        const ipv4Pattern = /^(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9]?[0-9])\.(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9]?[0-9])\.(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9]?[0-9])\.(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9]?[0-9])$/;
        return ipv4Pattern.test(ip);
    }

    async analyzeIPv4(ip, cidr = null) {
        await this.traceLog('Analyzing IPv4 octet stream...', 'info');
        const octets = ip.split('.').map(Number);

        // Basic range check
        const invalidOctet = octets.find(o => o < 0 || o > 255);
        if (invalidOctet !== undefined) {
            await this.traceLog(`Validation Failure: Octet ${invalidOctet} is out of 0-255 range.`, 'error');
            return { valid: false, message: 'Octets must be 0-255' };
        }

        const firstOctet = octets[0];
        const ipClass = this.getIPv4Class(firstOctet);
        await this.traceLog(`Octet breakdown: ${octets.join(' . ')}`, 'success');
        await this.traceLog(`Identifying Network Class: bit-check on first octet (${firstOctet}) -> CLASS_${ipClass}`, 'info');

        const defaultCidr = this.getDefaultCIDR(firstOctet);
        const finalCidr = cidr !== null ? cidr : defaultCidr;
        await this.traceLog(`Applying netmask: /${finalCidr}`, 'info');

        const subnetInfo = await this.calculateIPv4Subnet(ip, finalCidr);

        return {
            valid: true,
            type: 'IPv4',
            ip: ip,
            cidr: finalCidr,
            class: ipClass,
            binary: this.convertToBinary(octets),
            networkType: this.getNetworkType(octets),
            ...subnetInfo,
            specialType: this.getSpecialIPType(octets)
        };
    }

    getDefaultCIDR(firstOctet) {
        if (firstOctet >= 1 && firstOctet <= 126) return 8;
        if (firstOctet >= 128 && firstOctet <= 191) return 16;
        if (firstOctet >= 192 && firstOctet <= 223) return 24;
        return 32;
    }

    getIPv4Class(firstOctet) {
        if (firstOctet >= 1 && firstOctet <= 126) return 'A';
        if (firstOctet >= 128 && firstOctet <= 191) return 'B';
        if (firstOctet >= 192 && firstOctet <= 223) return 'C';
        if (firstOctet >= 224 && firstOctet <= 239) return 'D (Multicast)';
        if (firstOctet >= 240 && firstOctet <= 255) return 'E (Experimental)';
        return 'Unknown';
    }

    async calculateIPv4Subnet(ip, cidr) {
        await this.traceLog('Executing bitwise network calculations...', 'info');
        const octets = ip.split('.').map(Number);

        // Convert to 32-bit uint
        await this.traceLog('Aggregating octets into 32-bit bitstream...', 'info');
        const ipUint32 = (octets[0] << 24 | octets[1] << 16 | octets[2] << 8 | octets[3]) >>> 0;

        const maskUint32 = cidr === 0 ? 0 : (~0 << (32 - cidr)) >>> 0;
        await this.traceLog(`Generating Bit-Mask: /${cidr} bits -> ${this.uint32ToIp(maskUint32)}`, 'success');

        const networkUint32 = (ipUint32 & maskUint32) >>> 0;
        const broadcastUint32 = (networkUint32 | ~maskUint32) >>> 0;

        const networkAddress = this.uint32ToIp(networkUint32);
        const broadcastAddress = this.uint32ToIp(broadcastUint32);

        await this.traceLog(`AND Logic: (IP & MASK) yields Network ID: ${networkAddress}`, 'info');
        await this.traceLog(`OR Logic: (NET | NOT MASK) yields Broadcast ID: ${broadcastAddress}`, 'info');

        const subnetMask = this.uint32ToIp(maskUint32);

        const totalHosts = cidr >= 31 ? (cidr === 32 ? 1 : 2) : Math.pow(2, 32 - cidr);
        const usableHosts = cidr >= 31 ? (cidr === 32 ? 1 : 2) : totalHosts - 2;

        const firstHost = cidr >= 31 ? networkAddress : this.uint32ToIp((networkUint32 + 1) >>> 0);
        const lastHost = cidr >= 31 ? broadcastAddress : this.uint32ToIp((broadcastUint32 - 1) >>> 0);

        await this.traceLog(`Calculating node capacity: ${totalHosts} total addresses detected.`, 'success');

        return {
            networkAddress,
            broadcastAddress,
            subnetMask,
            totalHosts,
            usableHosts,
            firstHost,
            lastHost
        };
    }

    uint32ToIp(n) {
        return [
            (n >>> 24) & 0xFF,
            (n >>> 16) & 0xFF,
            (n >>> 8) & 0xFF,
            n & 0xFF
        ].join('.');
    }

    convertToBinary(octets) {
        return octets.map(octet =>
            octet.toString(2).padStart(8, '0')
        ).join('.');
    }

    getNetworkType(octets) {
        const [first, second] = octets;

        if (first === 10) return 'Private';
        if (first === 172 && second >= 16 && second <= 31) return 'Private';
        if (first === 192 && second === 168) return 'Private';
        if (first === 127) return 'Loopback';
        if (first === 169 && second === 254) return 'Link-Local';
        if (first >= 224 && first <= 239) return 'Multicast';

        return 'Public';
    }

    getSpecialIPType(octets) {
        const [first, second, third, fourth] = octets;

        if (first === 0) return 'This Network';
        if (first === 127) return 'Loopback Address';
        if (first === 169 && second === 254) return 'APIPA (Automatic Private IP)';
        if (first === 255 && second === 255 && third === 255 && fourth === 255) return 'Limited Broadcast';

        return null;
    }

    // ==================== IPv6 Validation ====================
    isIPv6(ip) {
        const ipv6Full = /^([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}$/;
        const ipv6Compressed = /^(([0-9a-fA-F]{1,4}:){0,7}[0-9a-fA-F]{0,4})?::(([0-9a-fA-F]{1,4}:){0,7}[0-9a-fA-F]{0,4})?$/;
        const ipv6WithIPv4 = /^(([0-9a-fA-F]{1,4}:){6})(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9]?[0-9])\.(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9]?[0-9])\.(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9]?[0-9])\.(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9]?[0-9])$/;

        return ipv6Full.test(ip) || ipv6Compressed.test(ip) || ipv6WithIPv4.test(ip);
    }

    async analyzeIPv6(ip, cidr = null) {
        await this.traceLog('Initializing 128-bit diagnostic matrix...', 'info');
        const expanded = await this.expandIPv6(ip);
        await this.traceLog('Matrix expansion complete.', 'success');

        return {
            valid: true,
            type: 'IPv6',
            ip: ip,
            cidr: cidr || 128,
            expanded: expanded,
            compressed: await this.compressIPv6(ip),
            addressType: this.getIPv6Type(ip),
            scope: this.getIPv6Scope(ip)
        };
    }

    async expandIPv6(ip) {
        if (ip.includes('::')) {
            await this.traceLog('Syntactic zero-compression detected ("::").', 'warning');
            const parts = ip.split('::');
            const leftParts = parts[0] ? parts[0].split(':') : [];
            const rightParts = parts[1] ? parts[1].split(':') : [];
            const missingParts = 8 - leftParts.length - rightParts.length;
            await this.traceLog(`Interpolating ${missingParts} missing zero-segments...`, 'info');
            const middleParts = Array(missingParts).fill('0000');

            const allParts = [...leftParts, ...middleParts, ...rightParts];
            return allParts.map(part => part.padStart(4, '0')).join(':');
        }
        await this.traceLog('Address already in full uncompressed state.', 'info');
        return ip.split(':').map(part => part.padStart(4, '0')).join(':');
    }

    async compressIPv6(ip) {
        const expanded = await this.expandIPv6(ip);
        let compressed = expanded.replace(/\b0+([0-9a-fA-F]+)/g, '$1');

        const zeroSequences = compressed.match(/(:0)+/g);
        if (zeroSequences) {
            const longest = zeroSequences.reduce((a, b) => a.length > b.length ? a : b);
            compressed = compressed.replace(longest, '::');
        }

        return compressed;
    }

    getIPv6Type(ip) {
        const expanded = this.expandIPv6(ip).toLowerCase();

        if (expanded.startsWith('0000:0000:0000:0000:0000:0000:0000:0001')) return 'Loopback';
        if (expanded.startsWith('fe80:')) return 'Link-Local';
        if (expanded.startsWith('fc00:') || expanded.startsWith('fd00:')) return 'Unique Local';
        if (expanded.startsWith('ff')) return 'Multicast';
        if (expanded.startsWith('2001:0db8:')) return 'Documentation';
        if (expanded.startsWith('2001:')) return 'Global Unicast';

        return 'Global Unicast';
    }

    getIPv6Scope(ip) {
        const type = this.getIPv6Type(ip);

        if (type === 'Loopback') return 'Host';
        if (type === 'Link-Local') return 'Link';
        if (type === 'Unique Local') return 'Site/Organization';
        if (type === 'Global Unicast') return 'Global';

        return 'Various';
    }

    // ==================== Display Results ====================
    displayResults(result) {
        this.resultsSection.classList.add('visible');
        this.resultGrid.innerHTML = '';

        if (!result.valid) {
            this.showError(result.message);
            return;
        }

        if (result.type === 'IPv4') {
            this.displayIPv4Results(result);
        } else if (result.type === 'IPv6') {
            this.displayIPv6Results(result);
        }

        this.resultsSection.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }

    displayIPv4Results(result) {
        const html = `
            <div class="result-item">
                <div class="result-label">DATA_STATUS</div>
                <div class="result-value success">VALID_IPV4_PACKET</div>
            </div>
            <div class="result-item">
                <div class="result-label">SRC_ADDRESS</div>
                <div class="result-value"><code>${result.ip}${result.cidr ? `/${result.cidr}` : ''}</code></div>
            </div>
            <div class="result-item">
                <div class="result-label">CLASS_TYPE</div>
                <div class="result-value info">CLASS_${result.class}</div>
            </div>
            <div class="result-item">
                <div class="result-label">NET_PROTOCOL</div>
                <div class="result-value ${result.networkType === 'Private' ? 'warning' : 'info'}">${result.networkType.toUpperCase()}</div>
            </div>
            <div class="result-item">
                <div class="result-label">SUBNET_MASK</div>
                <div class="result-value"><code>${result.subnetMask}</code></div>
            </div>
            <div class="result-item">
                <div class="result-label">NETWORK_ID</div>
                <div class="result-value"><code>${result.networkAddress}</code></div>
            </div>
            <div class="result-item">
                <div class="result-label">BROADCAST_ID</div>
                <div class="result-value"><code>${result.broadcastAddress}</code></div>
            </div>
            <div class="result-item">
                <div class="result-label">USABLE_HOST_RANGE</div>
                <div class="result-value info">${result.firstHost} — ${result.lastHost}</div>
            </div>
            <div class="result-item">
                <div class="result-label">BIT_DENSITY</div>
                <div class="result-value info">${result.totalHosts.toLocaleString()} / ${result.usableHosts.toLocaleString()}</div>
            </div>
            <div class="result-item wide">
                <div class="result-label">BIT_STREAM_VISUALIZATION</div>
                <div class="result-value binary-chips">
                    ${result.binary.split('.').map(octet => `<span>${octet}</span>`).join('')}
                </div>
            </div>
            ${result.specialType ? `
                <div class="result-item">
                    <div class="result-label">SPECIAL_NODE_TYPE</div>
                    <div class="result-value warning">${result.specialType.toUpperCase()}</div>
                </div>
            ` : ''}
        `;
        this.resultGrid.innerHTML = html;
    }

    displayIPv6Results(result) {
        const html = `
            <div class="result-item">
                <div class="result-label">DATA_STATUS</div>
                <div class="result-value success">VALID_IPV6_PACKET</div>
            </div>
            <div class="result-item">
                <div class="result-label">SRC_ADDRESS</div>
                <div class="result-value"><code>${result.ip}${result.cidr ? `/${result.cidr}` : ''}</code></div>
            </div>
            <div class="result-item wide">
                <div class="result-label">EXPANDED_BITSTREAM</div>
                <div class="result-value"><code>${result.expanded}</code></div>
            </div>
            <div class="result-item wide">
                <div class="result-label">COMPRESSED_BITSTREAM</div>
                <div class="result-value"><code>${result.compressed}</code></div>
            </div>
            <div class="result-item">
                <div class="result-label">V6_ADDR_SCOPE</div>
                <div class="result-value info">${result.addressType.toUpperCase()}</div>
            </div>
            <div class="result-item">
                <div class="result-label">DATA_RANGE</div>
                <div class="result-value info">${result.scope.toUpperCase()}</div>
            </div>
        `;
        this.resultGrid.innerHTML = html;
    }

    showError(message) {
        this.resultsSection.classList.add('visible');
        this.resultGrid.innerHTML = `
            <div class="result-item error-item">
                <div class="result-label">Error</div>
                <div class="result-value error">❌ ${message}</div>
            </div>
        `;
    }

    // ==================== Copy Results ====================
    copyResults() {
        const resultItems = this.resultGrid.querySelectorAll('.result-item');
        let text = 'IP Validation Results\n' + '='.repeat(50) + '\n\n';

        resultItems.forEach(item => {
            const labelEl = item.querySelector('.result-label');
            const valueEl = item.querySelector('.result-value');
            if (labelEl && valueEl) {
                text += `${labelEl.textContent}: ${valueEl.textContent.trim()}\n`;
            }
        });

        navigator.clipboard.writeText(text).then(() => {
            const originalText = this.copyBtn.innerHTML;
            this.copyBtn.innerHTML = `
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <polyline points="20 6 9 17 4 12"></polyline>
                </svg>
                Copied!
            `;

            setTimeout(() => {
                this.copyBtn.innerHTML = originalText;
            }, 2000);
        });
    }

    // ==================== History Management ====================
    addToHistory(input, result) {
        const historyItem = {
            input: input,
            type: result.type,
            valid: result.valid,
            timestamp: new Date().toISOString()
        };

        this.history.unshift(historyItem);

        if (this.history.length > 10) {
            this.history = this.history.slice(0, 10);
        }

        this.saveHistory();
        this.renderHistory();
    }

    renderHistory() {
        if (this.history.length === 0) {
            this.historyList.innerHTML = '<p class="empty-state">No validation history yet. Start by validating an IP address!</p>';
            return;
        }

        const html = this.history.map(item => {
            const date = new Date(item.timestamp);
            const timeString = date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
            const typeClass = item.valid ? 'success' : 'error';

            return `
                <div class="history-item">
                    <div class="history-item-content">
                        <div class="history-item-ip">${item.input}</div>
                        <div class="history-item-type">
                            <span class="result-value ${typeClass}">${item.type}</span>
                        </div>
                    </div>
                    <div class="history-item-time">${timeString}</div>
                </div>
            `;
        }).join('');

        this.historyList.innerHTML = html;
    }

    clearHistory() {
        if (confirm('Are you sure you want to clear all validation history?')) {
            this.history = [];
            this.saveHistory();
            this.renderHistory();
        }
    }

    saveHistory() {
        localStorage.setItem('ipValidationHistory', JSON.stringify(this.history));
    }

    loadHistory() {
        const saved = localStorage.getItem('ipValidationHistory');
        return saved ? JSON.parse(saved) : [];
    }
}

// ==================== Initialize Application ====================
document.addEventListener('DOMContentLoaded', () => {
    new IPValidator();
});
