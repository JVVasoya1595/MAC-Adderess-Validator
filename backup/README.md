# 🌐 IP Address Validation and Analysis Terminal
*A Study-Standard Network Diagnostic Tool for Computer Networks (CN)*

---

## ⭐ Project Overview
This project is built upon core **Computer Network (CN)** concepts. The primary objective is to validate IP addresses and analyze their fundamental network properties. The terminal assesses whether a given address conforms to **IPv4** or **IPv6** standards and performs real-time calculations for subnetting parameters including network addresses, broadcast addresses, and host ranges.

## ⭐ Why This Project Is Important (Networking Concept)
IP address validation is a cornerstone of networking because every device in a global or local network requires a unique and valid IP address for successful communication.
*   **Reliability:** Incorrect IP configuration leads to communication failures and routing errors.
*   **Practical Learning:** This tool facilitates a practical understanding of addressing structures, VLSM (Variable Length Subnet Masking), and address classification.

---

## 🎓 Concepts Covered
This project serves as a practical implementation of:
*   **IP Addressing:** Fundamental hierarchical addressing.
*   **IPv4 vs IPv6:** Understanding 32-bit vs 128-bit address space.
*   **Subnetting & VLSM:** Efficient address space management.
*   **CIDR Notation:** Classless Inter-Domain Routing (Prefix notation).
*   **Network Classes:** Classful analysis (A, B, C, D, E).
*   **Address Scopes:** Public, Private, Loopback, and Link-Local.

---

## 🛠️ Working Principle (Networking Logic)

### 1. Input Diagnostics
The system accepts an IP address with an optional CIDR prefix (e.g., `192.168.1.1/24`).

### 2. Format Verification (Standard Checking)
The diagnostic engine verifies the address against standard protocol rules:
*   **IPv4 Standard:** 32-bit addressing, 4 octets (0-255), dotted-decimal format.
*   **IPv6 Standard:** 128-bit addressing, hexadecimal notation, compressed/expanded support.

### 3. Address Classification (IPv4)
The tool identifies the class based on the **First Octet Rule**:
| Class | Range | Usage |
| :--- | :--- | :--- |
| **Class A** | 1 – 126 | Large Networks |
| **Class B** | 128 – 191 | Medium Networks |
| **Class C** | 192 – 223 | Small Networks |
| **Class D** | 224 – 239 | Multicast |
| **Class E** | 240 – 255 | Experimental |

### 4. Subnet & Parameter Calculation
Using the CIDR prefix, the system calculates:
*   **Subnet Mask:** The bitmask separating network and host portions.
*   **Network Address:** The first address in the subnet (All host bits 0).
*   **Broadcast Address:** The last address in the subnet (All host bits 1).
*   **Usable Host Range:** The range between the network and broadcast IDs.
*   **Total/Usable Hosts:** $2^{32-n}$ and $2^{32-n} - 2$.

---

## 🚀 Learning Outcomes
Direct practical insights gained from this project:
1.  **Practical Subnetting:** Understanding how bitwise operations determine network boundaries.
2.  **Protocol Knowledge:** Visualizing the structural differences between IPv4 and IPv6.
3.  **Address Planning:** Understanding how CIDR affects the scalability of a network.

---

## 📌 Viva / Examination Guide
**Q: Why was this project created?**  
*A: To bridge the gap between theoretical study and practical implementation of IP classification and subnetting calculations.*

**Q: How does the code support these concepts?**  
*A: The program implements networking protocols using logical validation patterns and performs subnetting math using low-level bitwise operations.*

---
*Developed for Computer Networks Academic Evaluation - 2026*
