# AJ Graphics and Tech

A responsive multi-page studio website built with HTML, CSS, and vanilla JavaScript. The source has no dependencies or build step.

## Preview locally

Open `index.html` in your browser, or run `python -m http.server 8000` from this folder and visit http://localhost:8000.

The homepage links to seven individual pages under `services/`. Each page links to the homepage inquiry form with that service selected.

## Set up your inquiries

Edit `contact.js` and add the company's published email address, WhatsApp number, or both. Use the country code and digits only for WhatsApp. With both channels set, the form opens a WhatsApp draft and the contact section also displays the email link. With only email set, the form opens an email draft. Visitors review and send their own messages. With neither channel set, the form prepares a downloadable brief.

The service pages display proposed package rates in PKR. Review the regular prices, 20% discounted prices, and included work in the individual pages under `services/` before publishing. Each package and service CTA links to WhatsApp at `03328910495`.

The homepage uses a starter AJ monogram. Replace it with your company logo when available and review the company name before launch.

## Deploy through GitHub and Vercel

1. Extract the ZIP. Create a repository in your GitHub account and upload the **contents** of this folder. Keep `index.html`, `vercel.json`, `assets/`, and `services/` at the repository root.
2. In your Vercel dashboard, choose **Add New → Project** and import the GitHub repository. Choose the **Other** framework preset if prompted. Use the repository root and keep the build and install commands empty. The configuration serves files from the repository root.
3. Click **Deploy**. Open the generated Vercel URL, check it on your phone, and verify the project form routes to your business email or WhatsApp.
4. Push future changes to the production branch to update the live site.

Vercel Git deployment guide: https://vercel.com/docs/git

The tool badges use brand icons from Simple Icons (https://github.com/simple-icons/simple-icons). The badges illustrate tools relevant to the listed services.
