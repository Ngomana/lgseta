// src/db/seeders/knowledge-base.seeder.ts

import { db } from '../client.drizzle'; // Your database connection
import { kbArticleTags, kbArticleCategories, kbSearchLogs, kbArticles, kbTags, kbCategories } from '../schema';


export async function seedKnowledgeBase() {
    console.log('🌱 Seeding Knowledge Base...');

    try {
        // Clear existing data (in reverse order due to foreign keys)
        await db.delete(kbArticleTags);
        await db.delete(kbArticleCategories);
        await db.delete(kbSearchLogs);
        await db.delete(kbArticles);
        await db.delete(kbTags);
        await db.delete(kbCategories);

        // Seed Categories
        console.log('📁 Seeding categories...');
        const categories = await db.insert(kbCategories).values([
            {
                id: 1,
                name: 'Hardware Issues',
                slug: 'hardware-issues',
                description: 'Problems related to physical computer components and peripherals',
                parentId: null,
                sortOrder: 1,
                isActive: true,
            },
            {
                id: 2,
                name: 'Software Issues',
                slug: 'software-issues',
                description: 'Application and operating system related problems',
                parentId: null,
                sortOrder: 2,
                isActive: true,
            },
            {
                id: 3,
                name: 'Network & Connectivity',
                slug: 'network-connectivity',
                description: 'Internet, WiFi, and network access problems',
                parentId: null,
                sortOrder: 3,
                isActive: true,
            },
            {
                id: 4,
                name: 'Email & Communication',
                slug: 'email-communication',
                description: 'Email client and communication tool issues',
                parentId: null,
                sortOrder: 4,
                isActive: true,
            },
            {
                id: 5,
                name: 'Security & Access',
                slug: 'security-access',
                description: 'Password, login, and security-related issues',
                parentId: null,
                sortOrder: 5,
                isActive: true,
            },
            {
                id: 6,
                name: 'Mobile Devices',
                slug: 'mobile-devices',
                description: 'Smartphone and tablet related issues',
                parentId: null,
                sortOrder: 6,
                isActive: true,
            },
            // Subcategories
            {
                id: 7,
                name: 'Printers & Scanners',
                slug: 'printers-scanners',
                description: 'Printing and scanning equipment problems',
                parentId: 1,
                sortOrder: 1,
                isActive: true,
            },
            {
                id: 8,
                name: 'Desktop & Laptop',
                slug: 'desktop-laptop',
                description: 'Computer hardware and performance issues',
                parentId: 1,
                sortOrder: 2,
                isActive: true,
            },
            {
                id: 9,
                name: 'Windows Issues',
                slug: 'windows-issues',
                description: 'Microsoft Windows operating system problems',
                parentId: 2,
                sortOrder: 1,
                isActive: true,
            },
            {
                id: 10,
                name: 'Office Applications',
                slug: 'office-applications',
                description: 'Microsoft Office and productivity software',
                parentId: 2,
                sortOrder: 2,
                isActive: true,
            },
        ]).returning();

        // Seed Tags
        console.log('🏷️  Seeding tags...');
        const tags = await db.insert(kbTags).values([
            { id: 1, name: 'Quick Fix', color: '#28a745' },
            { id: 2, name: 'Common Issue', color: '#ffc107' },
            { id: 3, name: 'Advanced', color: '#dc3545' },
            { id: 4, name: 'Step-by-Step', color: '#17a2b8' },
            { id: 5, name: 'Troubleshooting', color: '#6f42c1' },
            { id: 6, name: 'Prevention', color: '#20c997' },
        ]).returning();

        // Seed Articles
        console.log('📝 Seeding articles...');
        const articlesData = [
            {
                id: 1,
                title: 'Computer Running Slowly - Performance Troubleshooting',
                slug: 'computer-running-slowly',
                content: `<h2>Symptoms</h2>
<p>Your computer takes a long time to boot up, applications load slowly, or the system frequently freezes.</p>

<h2>Common Causes</h2>
<ul>
<li>Too many startup programs</li>
<li>Insufficient RAM or storage space</li>
<li>Malware or virus infection</li>
<li>Outdated hardware drivers</li>
<li>Hard drive fragmentation (on older HDDs)</li>
</ul>

<h2>Step-by-Step Solution</h2>
<h3>1. Check Available Storage</h3>
<p>Ensure you have at least 15% free space on your primary drive (usually C:).</p>
<ul>
<li>Open File Explorer</li>
<li>Right-click on C: drive</li>
<li>Select Properties to view available space</li>
<li>If low, use Disk Cleanup tool or uninstall unused programs</li>
</ul>

<h3>2. Disable Unnecessary Startup Programs</h3>
<p>Press Ctrl + Shift + Esc to open Task Manager, then:</p>
<ul>
<li>Click on the "Startup" tab</li>
<li>Disable programs you don't need immediately at startup</li>
<li>Focus on programs with "High" startup impact</li>
</ul>

<h3>3. Run System Maintenance</h3>
<ul>
<li>Run Windows Update to ensure latest patches</li>
<li>Run a full antivirus scan</li>
<li>Use built-in Windows Defender or your preferred antivirus</li>
</ul>

<h3>4. Check for Hardware Issues</h3>
<ul>
<li>Run Windows Memory Diagnostic (search "mdsched" in Start menu)</li>
<li>Check hard drive health using built-in tools or third-party software</li>
</ul>

<h2>When to Escalate</h2>
<p>Contact IT support if performance issues persist after following these steps, or if you encounter error messages during the troubleshooting process.</p>`,
                excerpt: 'Comprehensive guide to diagnose and fix slow computer performance issues',
                status: 'published' as const,
                viewCount: 247,
                helpfulVotes: 42,
                unhelpfulVotes: 3,
            },
            {
                id: 2,
                title: 'Cannot Connect to WiFi Network',
                slug: 'cannot-connect-wifi',
                content: `<h2>Problem Description</h2>
<p>Unable to connect to wireless network, connection drops frequently, or WiFi network not showing in available networks list.</p>

<h2>Quick Troubleshooting Steps</h2>
<h3>1. Basic Connectivity Check</h3>
<ul>
<li>Verify WiFi is enabled on your device (check physical switch or function key)</li>
<li>Confirm you're connecting to the correct network name (SSID)</li>
<li>Ensure you're entering the correct password (case-sensitive)</li>
</ul>

<h3>2. Restart Network Components</h3>
<ol>
<li>Restart your device</li>
<li>Unplug router/modem for 30 seconds, then plug back in</li>
<li>Wait 2-3 minutes for full restart</li>
<li>Try connecting again</li>
</ol>

<h3>3. Forget and Reconnect to Network</h3>
<p><strong>Windows:</strong></p>
<ul>
<li>Go to Settings > Network & Internet > WiFi</li>
<li>Click "Manage known networks"</li>
<li>Select your network and click "Forget"</li>
<li>Reconnect by selecting network and entering password</li>
</ul>

<p><strong>macOS:</strong></p>
<ul>
<li>Go to System Preferences > Network</li>
<li>Select WiFi, click Advanced</li>
<li>Select network from list and click minus (-) button</li>
<li>Click OK and reconnect</li>
</ul>

<h2>When to Contact IT Support</h2>
<ul>
<li>Multiple devices cannot connect to the network</li>
<li>Network hardware appears to be malfunctioning</li>
<li>Corporate network policies need adjustment</li>
<li>Driver updates don't resolve the issue</li>
</ul>`,
                excerpt: 'Step-by-step guide to resolve WiFi connectivity problems on Windows and Mac devices',
                status: 'published' as const,
                viewCount: 389,
                helpfulVotes: 67,
                unhelpfulVotes: 5,
            },
            {
                id: 3,
                title: 'Printer Not Working or Not Printing',
                slug: 'printer-not-working',
                content: `<h2>Common Printer Issues</h2>
<p>Printer appears offline, prints blank pages, paper jams, or print jobs stuck in queue.</p>

<h2>Initial Checks</h2>
<h3>1. Basic Hardware Verification</h3>
<ul>
<li>Ensure printer is powered on and displays ready status</li>
<li>Check all cable connections (USB, Ethernet, or power)</li>
<li>Verify paper is loaded correctly and tray is not empty</li>
<li>Check ink/toner levels and replace if low</li>
</ul>

<h3>2. Clear Print Queue</h3>
<p><strong>Windows:</strong></p>
<ul>
<li>Open Settings > Devices > Printers & scanners</li>
<li>Click on your printer and select "Open queue"</li>
<li>Cancel all print jobs or restart print spooler service</li>
</ul>

<h2>Network Printer Troubleshooting</h2>
<h3>1. Check Network Connection</h3>
<ul>
<li>Print network configuration page from printer menu</li>
<li>Verify printer has valid IP address</li>
<li>Ping printer IP from computer to test connectivity</li>
</ul>

<h2>Escalation Criteria</h2>
<ul>
<li>Hardware malfunction suspected</li>
<li>Network configuration changes needed</li>
<li>Driver compatibility issues persist</li>
<li>Multiple users affected by same printer</li>
</ul>`,
                excerpt: 'Comprehensive troubleshooting guide for common printer problems and solutions',
                status: 'published' as const,
                viewCount: 156,
                helpfulVotes: 28,
                unhelpfulVotes: 2,
            },
            {
                id: 4,
                title: 'Forgot Password - Account Recovery',
                slug: 'forgot-password-recovery',
                content: `<h2>Self-Service Password Reset</h2>
<p>Most systems offer self-service password reset options. Try these methods first before contacting IT support.</p>

<h3>1. Windows Domain Account</h3>
<ul>
<li>At login screen, click "Reset password" link</li>
<li>Follow prompts to verify identity via email or phone</li>
<li>Create new password following complexity requirements</li>
</ul>

<h3>2. Microsoft 365 / Office 365</h3>
<ol>
<li>Go to passwordreset.microsoftonline.com</li>
<li>Enter your work email address</li>
<li>Complete identity verification (phone, alternate email, or security questions)</li>
<li>Set new password</li>
</ol>

<h2>Password Requirements</h2>
<p>When creating new passwords, ensure they meet these typical requirements:</p>
<ul>
<li>Minimum 8-12 characters long</li>
<li>Include uppercase and lowercase letters</li>
<li>Include at least one number</li>
<li>Include at least one special character (!@#$%^&*)</li>
<li>Cannot be same as previous 12 passwords</li>
</ul>

<h2>When to Contact IT Support</h2>
<ul>
<li>Password reset links don't arrive in email</li>
<li>Security questions cannot be answered</li>
<li>Account appears to be locked or disabled</li>
<li>Two-factor authentication device is unavailable</li>
</ul>`,
                excerpt: 'Guide for self-service password recovery and when to contact IT support for account issues',
                status: 'published' as const,
                viewCount: 423,
                helpfulVotes: 89,
                unhelpfulVotes: 7,
            },
            {
                id: 5,
                title: 'Email Not Working - Outlook Troubleshooting',
                slug: 'email-not-working-outlook',
                content: `<h2>Common Outlook Problems</h2>
<ul>
<li>Cannot send or receive emails</li>
<li>Outlook keeps asking for password</li>
<li>Emails stuck in Outbox</li>
<li>Outlook running slowly or freezing</li>
<li>Cannot connect to Exchange server</li>
</ul>

<h2>Quick Fixes</h2>
<h3>1. Check Internet Connection</h3>
<ul>
<li>Verify internet connectivity by browsing to a website</li>
<li>Try accessing webmail (Outlook Web App) as alternative</li>
</ul>

<h3>2. Restart Outlook and Computer</h3>
<ul>
<li>Completely close Outlook (check system tray)</li>
<li>Restart the application</li>
<li>If issues persist, restart computer</li>
</ul>

<h2>Password and Authentication Issues</h2>
<h3>1. Update Stored Credentials</h3>
<p><strong>Windows Credential Manager:</strong></p>
<ol>
<li>Open Control Panel > Credential Manager</li>
<li>Find and remove old Outlook/Exchange entries</li>
<li>Restart Outlook and enter current credentials</li>
</ol>

<h2>When to Escalate to IT</h2>
<ul>
<li>Server connectivity issues affect multiple users</li>
<li>Exchange server maintenance or configuration needed</li>
<li>Profile corruption cannot be resolved</li>
<li>Company-wide email delivery problems</li>
</ul>`,
                excerpt: 'Complete troubleshooting guide for Microsoft Outlook email problems and connectivity issues',
                status: 'published' as const,
                viewCount: 298,
                helpfulVotes: 54,
                unhelpfulVotes: 4,
            },
            {
                id: 6,
                title: 'Blue Screen of Death (BSOD) - Windows Crash Analysis',
                slug: 'blue-screen-windows-crash',
                content: `<h2>Understanding Blue Screen Errors</h2>
<p>A Blue Screen of Death (BSOD) indicates a critical system error that forces Windows to stop operating to prevent damage.</p>

<h2>Immediate Steps After BSOD</h2>
<ol>
<li><strong>Don't panic</strong> - BSODs are often fixable</li>
<li><strong>Note the error code</strong> - Write down the STOP code (e.g., 0x0000007E)</li>
<li><strong>Note any file names</strong> mentioned in the error</li>
<li><strong>Restart the computer</strong> and see if Windows boots normally</li>
</ol>

<h2>Common BSOD Causes and Solutions</h2>
<h3>1. Hardware Issues</h3>
<ul>
<li><strong>RAM Problems:</strong> Run Windows Memory Diagnostic (type "mdsched" in Start menu)</li>
<li><strong>Hard Drive Issues:</strong> Run Check Disk utility (chkdsk /f C:)</li>
<li><strong>Overheating:</strong> Check system temperatures and clean dust from fans</li>
</ul>

<h3>2. Driver Conflicts</h3>
<ul>
<li>Boot into Safe Mode (press F8 during startup or use advanced boot options)</li>
<li>Uninstall recently installed drivers</li>
<li>Update all drivers from manufacturer websites</li>
</ul>

<h2>When to Contact IT Support</h2>
<ul>
<li>BSODs occur frequently (more than once per week)</li>
<li>Hardware replacement may be needed</li>
<li>System critical for business operations</li>
<li>Data recovery needed from corrupted drives</li>
</ul>`,
                excerpt: 'Comprehensive guide to diagnosing and resolving Windows Blue Screen of Death errors',
                status: 'published' as const,
                viewCount: 187,
                helpfulVotes: 31,
                unhelpfulVotes: 8,
            },
        ];

        const articles = await db.insert(kbArticles).values(articlesData).returning();

        // Link articles to categories
        console.log('🔗 Linking articles to categories...');
        await db.insert(kbArticleCategories).values([
            { articleId: 1, categoryId: 8 }, // Computer slow -> Desktop & Laptop
            { articleId: 1, categoryId: 9 }, // Computer slow -> Windows Issues
            { articleId: 2, categoryId: 3 }, // WiFi issues -> Network & Connectivity
            { articleId: 3, categoryId: 7 }, // Printer issues -> Printers & Scanners
            { articleId: 4, categoryId: 5 }, // Password recovery -> Security & Access
            { articleId: 5, categoryId: 4 }, // Email issues -> Email & Communication
            { articleId: 5, categoryId: 10 }, // Email issues -> Office Applications
            { articleId: 6, categoryId: 8 }, // BSOD -> Desktop & Laptop
            { articleId: 6, categoryId: 9 }, // BSOD -> Windows Issues
        ]);

        // Link articles to tags
        console.log('🏷️  Linking articles to tags...');
        await db.insert(kbArticleTags).values([
            { articleId: 1, tagId: 2 }, // Computer slow -> Common Issue
            { articleId: 1, tagId: 4 }, // Computer slow -> Step-by-Step
            { articleId: 1, tagId: 5 }, // Computer slow -> Troubleshooting
            { articleId: 2, tagId: 1 }, // WiFi -> Quick Fix
            { articleId: 2, tagId: 2 }, // WiFi -> Common Issue
            { articleId: 2, tagId: 4 }, // WiFi -> Step-by-Step
            { articleId: 3, tagId: 2 }, // Printer -> Common Issue
            { articleId: 3, tagId: 4 }, // Printer -> Step-by-Step
            { articleId: 3, tagId: 5 }, // Printer -> Troubleshooting
            { articleId: 4, tagId: 1 }, // Password -> Quick Fix
            { articleId: 4, tagId: 2 }, // Password -> Common Issue
            { articleId: 5, tagId: 2 }, // Email -> Common Issue
            { articleId: 5, tagId: 5 }, // Email -> Troubleshooting
            { articleId: 5, tagId: 4 }, // Email -> Step-by-Step
            { articleId: 6, tagId: 3 }, // BSOD -> Advanced
            { articleId: 6, tagId: 5 }, // BSOD -> Troubleshooting
        ]);

        // Add some search logs to simulate user behavior
        console.log('🔍 Adding search logs...');
        await db.insert(kbSearchLogs).values([
            { query: 'computer slow', resultsCount: 3, searchedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000) },
            { query: 'wifi not working', resultsCount: 2, searchedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000) },
            { query: 'printer offline', resultsCount: 1, searchedAt: new Date(Date.now() - 3 * 60 * 60 * 1000) },
            { query: 'forgot password', resultsCount: 2, searchedAt: new Date(Date.now() - 1 * 60 * 60 * 1000) },
            { query: 'outlook error', resultsCount: 1, searchedAt: new Date() },
            { query: 'blue screen', resultsCount: 1, searchedAt: new Date(Date.now() - 5 * 60 * 60 * 1000) },
        ]);

        console.log('✅ Knowledge Base seeded successfully!');
        console.log(`📊 Created:`);
        console.log(`   - ${categories.length} categories`);
        console.log(`   - ${tags.length} tags`);
        console.log(`   - ${articles.length} articles`);
        console.log(`   - Article-category relationships`);
        console.log(`   - Article-tag relationships`);
        console.log(`   - Sample search logs`);

    } catch (error) {
        console.error('❌ Error seeding knowledge base:', error);
        throw error;
    }
}

// Run seeder if this file is executed directly
if (require.main === module) {
    seedKnowledgeBase()
        .then(() => {
            console.log('🎉 Seeding completed successfully!');
            process.exit(0);
        })
        .catch((error) => {
            console.error('💥 Seeding failed:', error);
            process.exit(1);
        });
}