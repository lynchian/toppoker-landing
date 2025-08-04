# Toppoker Waitlist Landing Page

This is a landing page for the Toppoker waitlist, built with Next.js, React, and Tailwind CSS.

## Features

-   **Hero Section**: Engaging headline, description, and a waitlist signup form.
-   **Value Propositions**: Highlights key benefits of the platform.
-   **Why Play Section**: Explains why users should choose Toppoker.
-   **AI Coach Section**: Showcases the AI-powered coaching feature.
-   **Final CTA Section**: A concluding call-to-action with another waitlist form.
-   **Responsive Design**: Optimized for various screen sizes.
-   **Supabase Integration**: Stores waitlist entries in a Supabase database.
-   **Success Modal**: Provides feedback to the user upon successful form submission.
-   **Policy Pages**: Dedicated pages for Privacy Policy and Terms of Use.

## Getting Started

1.  **Clone the repository**:
    \`\`\`bash
    git clone <repository-url>
    cd toppoker-waitlist
    \`\`\`
2.  **Install dependencies**:
    \`\`\`bash
    npm install
    # or
    yarn install
    # or
    pnpm install
    \`\`\`
3.  **Set up Supabase**:
    *   Create a new project on [Supabase](https://supabase.com/).
    *   Go to the SQL Editor in your Supabase Dashboard and run the SQL script located at `scripts/create-waitlist-table.sql` to create the `waitlist_entries` table.
    *   Retrieve your Supabase Project URL and `anon` public key from `Project Settings > API`.
    *   Add these as environment variables in your Vercel project settings (or a `.env.local` file for local development):
