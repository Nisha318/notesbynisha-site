# notesbynisha.com

Personal portfolio for Nisha McDonnell, cloud security engineer.

> Infrastructure you can defend, delivered as code.

You are welcome to fork this repository for your own portfolio. The deployment steps below use `example.com` as a stand-in for your domain.

The site is a React and Tailwind single page, served from a private S3 bucket through CloudFront, with all of the AWS infrastructure defined in Terraform. The project structure started from Damien Burks' open-source [personal-website](https://github.com/damienjburks/personal-website) template. The content, design, and infrastructure code here are rewritten.

## What is in the repo

```
app/                     The website (React, TypeScript, Vite, Tailwind)
  src/config/site.ts     Name, tagline, handles, nav. Start here.
  src/config/content.ts  Focus areas, certifications, projects
  src/components/        One component per section
  public/                Favicon, social preview image, 404 page
terraform/               S3, CloudFront, ACM, Route 53, IAM
scripts/                 State bucket bootstrap and the site publish script
.github/workflows/       CI checks and the deploy workflow
Makefile                 Short commands for everything above
```

## Run it locally

You need Node 20 or newer.

```bash
make install
make dev
```

The dev server prints a local address. Edits to any file under `app/src` reload instantly.

## Make it yours

Three files hold nearly everything you will ever change.

**`app/src/config/site.ts`** holds identity and links. Any handle left as an empty string hides whatever depends on it. Set `devtoUsername` and the Blog nav item and the "Latest from the blog" section appear. Set `linkedinUrl`, `contactEmail`, or `youtubeUrl` and they show up in Contact and the footer. Set `formspreeId` to turn on the contact form.

**`app/src/config/content.ts`** holds the focus areas, certifications, and projects. Only list work that exists and that someone could verify. Each project's `repo` value becomes a link to `github.com/<githubUsername>/<repo>`, using the username from `site.ts`, so confirm the repository is public and the name matches before you deploy. A project without a `repo` shows no link.

**`app/tailwind.config.js`** holds the color palette as named tokens. Components use names like `vibranium` and `wakanda` and never raw hex values, so a palette change happens in one block.

To add a headshot, save it as `app/public/images/headshot.jpg`. The About section shows it when the file exists.

## How it is built

```
Visitor
  |
Route 53 (a hosted zone for each domain)
  |
CloudFront ---- viewer request function: www and any redirect domains send a 301 to the root domain
  |             response headers policy: CSP, HSTS, frame and referrer rules
  |             ACM certificate covering every hostname
  |
S3 site bucket (private, versioned, encrypted, readable only by this distribution)

GitHub Actions --OIDC--> IAM deploy role --> S3 upload + CloudFront invalidation
```

Security choices worth knowing about:

- The bucket has no public access. CloudFront reads it through origin access control, and the bucket policy only trusts this one distribution.
- The Content Security Policy allows scripts and styles from the site itself and nothing else. The only outside hosts the page can contact are dev.to and Formspree. Fonts are self-hosted, so no visit calls Google.
- The site loads no third-party analytics or trackers.
- Both buckets require TLS, block public access, and encrypt at rest. Old versions of site files expire after 30 days and access logs after 90.
- CAA records limit certificate issuance for every managed domain to Amazon.
- Deploys use short-lived OIDC credentials. The deploy role can only upload to the site bucket and invalidate this one distribution, and only workflow runs on the `main` branch of this repository can assume it. Infrastructure changes stay manual on purpose.

## First deployment

Terraform 1.10 or newer, the AWS CLI with credentials for your account, and Node are required. Run `make fmt` once before your first pull request so the formatting check passes.

### 1. Set your own values

The Terraform defaults describe this site, so override them before you create anything. Copy `terraform/terraform.tfvars.example` to `terraform/terraform.tfvars` and set at least these:

| Variable | What to put there |
|---|---|
| `root_domain` | The domain your site is served from, such as `example.com` |
| `redirect_domains` | Other domains you own that should redirect to it, or `[]` for none |
| `site_bucket_prefix` | A short name for the site bucket. Your account ID is appended. |
| `github_repo` | Your fork, as `owner/name` |

### 2. Create the state bucket

```bash
bash scripts/bootstrap-state.sh <your-state-bucket-name> us-east-1
```

### 3. Create the hosted zones

```bash
make zones STATE_BUCKET=<your-state-bucket-name>
make outputs
```

The `name_servers` output lists four nameservers for each domain.

### 4. Point your registrar at Route 53

Your domain can stay registered wherever it is today. Only the nameservers change. In your registrar's DNS settings, choose custom nameservers and enter the four values for each domain.

If the domain is already in use, do two things first. List any records you still need, such as MX and TXT records for email, under `extra_dns_records` in `terraform.tfvars`. Then write down the current nameservers, because putting them back is the rollback.

Once the change spreads, the domain stops pointing at whatever hosts it today. Continue straight to step 5 to keep that gap short. Propagation usually takes minutes to a few hours.

### 5. Apply everything else

```bash
make apply STATE_BUCKET=<your-state-bucket-name>
```

ACM validates the certificate once the new nameservers are live, and CloudFront then takes several minutes to deploy. The apply waits for both.

### 6. Connect GitHub Actions

In the repository settings, open Secrets and variables, then Actions, then Variables. Add these four, using the values from `make outputs`:

| Variable | Value |
|---|---|
| `AWS_ROLE_ARN` | `deploy_role_arn` |
| `SITE_BUCKET` | `site_bucket_name` |
| `CLOUDFRONT_DISTRIBUTION_ID` | `cloudfront_distribution_id` |
| `AWS_REGION` | `us-east-1` |

If the deploy fails with "Not authorized to perform sts:AssumeRoleWithWebIdentity", the repository probably uses GitHub's immutable subject claims, which add owner and repository IDs to the token subject. Copy the default subject claim prefix from the repository's Settings, Actions, OIDC page into `github_oidc_subject_prefix` in `terraform.tfvars` and apply again.

### 7. Publish

Push to `main`, or run the Deploy site workflow by hand. For the very first upload you can also run `make deploy`.

### 8. Check the result

```bash
curl -sI https://example.com | head -1                                   # 200
curl -sI https://www.example.com | grep -i -E '^(HTTP|location)'         # 301 to example.com
curl -sI https://example.com | grep -i -E 'strict-transport|content-security|x-frame'
```

## Optional settings

| Variable | Use it when |
|---|---|
| `extra_dns_records` | The domain has email or verification records that must keep working |
| `create_github_oidc_provider` | Your AWS account already has a GitHub OIDC provider. Set it to `false`. |
| `legacy_blog_origin` | You are replacing an older blog and want its post addresses forwarded to wherever the posts still live. It is a temporary 302 and cannot be combined with `redirect_domains`. |
| `price_class` | You want CloudFront edge locations beyond North America and Europe |

## Day to day

| Task | Command |
|---|---|
| Edit content or design | Change files in `app/src`, push to `main`, and the Deploy workflow publishes |
| Preview locally | `make dev` |
| Change infrastructure | Edit `terraform/`, then `make plan` and `make apply` |
| Publish by hand | `make deploy` |

Dependabot opens weekly pull requests for GitHub Actions, npm packages, and Terraform providers. CI lints and builds the site, audits production dependencies, and checks Terraform formatting and validity on every pull request.

## Cost

At portfolio traffic this should come to a few dollars a month or less. Route 53 charges for each hosted zone, and CloudFront, S3, and ACM usage at this scale is minimal. Check the AWS pricing pages for current rates.
