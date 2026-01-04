export default function Privacy() {
    return (
        <div className="min-h-screen bg-gray-50 dark:bg-dark-bg py-16 px-4">
            <div className="max-w-3xl mx-auto bg-white dark:bg-charcoal-gray rounded-xl shadow-lg p-10 border border-gray-100 dark:border-gray-800">
                <h1 className="text-4xl font-serif font-bold text-charcoal-gray dark:text-soft-white mb-8">Privacy Policy</h1>

                <div className="prose dark:prose-invert max-w-none text-gray-600 dark:text-gray-400">
                    <p className="mb-6">Last updated: January 2024</p>

                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mt-8 mb-4">1. Information We Collect</h3>
                    <p className="mb-4">
                        We collect personal information that you provide securely to verify your lineage and participation in family activities. This includes names, contact details, and genealogical data.
                    </p>

                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mt-8 mb-4">2. How We Use Your Data</h3>
                    <p className="mb-4">
                        - To verify family membership.<br />
                        - To manage access to the Family Tree and Hubs.<br />
                        - To communicate essential family announcements.
                    </p>

                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mt-8 mb-4">3. Data Security</h3>
                    <p className="mb-4">
                        We employ industry-standard encryption to protect your data. Access is strictly limited to verified family members.
                    </p>

                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mt-8 mb-4">4. Contact Us</h3>
                    <p>
                        If you has any questions about this Privacy Policy, please contact the Family Secretariat.
                    </p>
                </div>
            </div>
        </div>
    );
}
