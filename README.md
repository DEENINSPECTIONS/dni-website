# DNI World website

Next.js (App Router), TypeScript, Tailwind CSS.

    npm install
    npm run dev      # http://localhost:3000
    npm run build && npm start

## Editing content
- Services: `src/lib/services.ts`
- Product categories and tests: `src/lib/industries.ts`
- Phone, email, address, countries: `src/lib/site.ts`

## Environment variables (all optional)
- `NEXT_PUBLIC_GA_ID`: Google Analytics measurement ID
- `ENQUIRY_ENDPOINT`: override where enquiries are posted (default is DNI's existing Google Form)

Deploy to a host that runs Next.js server routes (for the enquiry form).
