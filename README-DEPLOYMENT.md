# Aura Aesthetic Dental Clinic website

A responsive static website for Cloudflare Pages. The existing Aura logo artwork is included in `assets/aura-logo.png`.

## Before publishing
1. Open `config.js`.
2. Add the clinic WhatsApp number in international format with digits only (India: 91 followed by the mobile number).
3. Replace the display phone, full clinic address, Google Maps share URL and opening hours.
4. Edit the dentist profile and treatment list in `index.html` so they accurately reflect the clinic.
5. Add clinic-approved photographs and patient images only with documented patient consent.

## Deploy with Cloudflare Pages (Git integration)
1. Create/sign in to GitHub at https://github.com/.
2. Create a new repository, for example `aura-aesthetic-dental-clinic`.
3. Upload all files and the `assets` folder from this project. Keep `index.html` at the repository root.
4. Sign in to https://dash.cloudflare.com/.
5. Open **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
6. Select the GitHub repository.
7. For this plain HTML site, choose **None** as the framework preset. Set the build command to `exit 0` and the build output directory to `.` (the project root, where `index.html` is located).
8. Select **Save and Deploy**.
9. Cloudflare will publish a `*.pages.dev` address.

## Connect auraaestheticdentalclinic.in
1. First register the domain with a registrar after checking availability and renewal pricing.
2. In Cloudflare Pages, open the project → **Custom domains** → **Set up a custom domain**.
3. Enter `auraaestheticdentalclinic.in` and follow the DNS instructions Cloudflare displays.
4. Add `www.auraaestheticdentalclinic.in` as a second custom domain if you want both versions to work. Choose one as the primary and set a redirect if desired.
5. Wait for DNS and HTTPS provisioning to complete. Do not remove existing DNS records for email or other services unless you know they are not needed.

## Important
- The website is a static information/marketing site. It does not store patient records or provide a secure patient portal.
- WhatsApp and Maps buttons remain inactive until the values in `config.js` are filled in.
- The domain name is a requested choice, not a confirmed registration or availability check.
- Review all clinical claims, service availability, credentials, contact information and privacy wording before launch.


## Quick deploy without GitHub
You can also use Cloudflare Pages Direct Upload: Workers & Pages → Create application → Pages → Drag and drop your files. Upload the unzipped project folder (or its ZIP, if the dashboard accepts ZIP upload), give it a project name such as `aura-dental-clinic`, and deploy. For ongoing edits, upload a new version manually; Git integration is more convenient for automatic deployments.
