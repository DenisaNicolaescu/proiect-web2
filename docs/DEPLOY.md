# Deploy: https://startauto.duckdns.org

The app runs on an Azure for Students VM (Ubuntu) with Docker Compose and Caddy
(D-011), following the VPS recipe in [lab2.md](lab2.md), part A. Every push to `main`
that passes CI is deployed automatically.

```text
GitHub: push to main → CI (ci.yml) green → Deploy (deploy.yml)
          build the image → ghcr.io/denisanicolaescu/proiect-web2:<commit SHA>
          SSH to the VM → copy docker-compose.prod.yml + caddy/ → pull → up --wait
          → curl https://startauto.duckdns.org/health and / must both return 200

VM (~/startauto):  caddy :80/:443 (HTTPS) → web :3000 → db (Postgres 16, volume pgdata)
                   migrate: runs the migrations once per deploy; web starts only if they pass
```

| File | Role |
|---|---|
| [`Dockerfile`](../Dockerfile) | one image: the Fastify server, which also serves the built client; `NODE_ENV=production`, non-root user |
| [`.dockerignore`](../.dockerignore) | keeps `.env*` (and docs, `node_modules`) out of the build, so the image holds no secret |
| [`docker-compose.prod.yml`](../docker-compose.prod.yml) | `db`, `migrate`, `web`, `caddy`; volumes `pgdata` (the database) and `caddy_data` (certificates) |
| [`caddy/Caddyfile`](../caddy/Caddyfile) | the domain and the proxy to `web:3000`; Caddy gets and renews the certificate. The `caddy/` folder is mounted, not the file, so `caddy reload` sees a changed file |
| [`.github/workflows/deploy.yml`](../.github/workflows/deploy.yml) | the automatic deploy |

## What you do once (the agent does not touch Azure, DuckDNS or the secrets)

### 1. The VM on Azure
1. In the Azure portal, with the Azure for Students subscription: create a virtual
   machine, image **Ubuntu Server 24.04 LTS**, authentication **SSH public key** (your
   own key), and an **x64** size: **B1s** or **B2ats** (check the monthly price against
   your credit). The image is built for x64 only: an Arm size (a `p` in the name, such
   as B2pts) starts no container and every one fails with `exec format error`.
2. Public IP: **Static**, so the DNS name never goes stale.
3. Network security group, inbound: **22** (SSH), **80** and **443** (HTTP, HTTPS).
   Port 22 stays open to everyone because GitHub runners have no fixed IP; login is
   by key only (no password).
4. Cost Management → Budgets: a budget with an alert. If the credit runs out the VM
   stops, and so does the live URL.
5. The VM's host key fingerprint, read through Azure and not over SSH, so a machine in
   the middle cannot fake it: the VM → Operations → **Run command** → **RunShellScript**:

   ```bash
   ssh-keygen -lf /etc/ssh/ssh_host_ed25519_key.pub
   ```

   Write down the `SHA256:…` value. On your first `ssh`, accept the key only if the
   fingerprint it shows is this one.

### 2. Docker on the VM
SSH in with your own key (`ssh <your-user>@<ip>`), then, from the
[Docker documentation for Ubuntu](https://docs.docker.com/engine/install/ubuntu/):

```bash
sudo apt-get update && sudo apt-get install -y ca-certificates curl
sudo install -m 0755 -d /etc/apt/keyrings
sudo curl -fsSL https://download.docker.com/linux/ubuntu/gpg -o /etc/apt/keyrings/docker.asc
sudo chmod a+r /etc/apt/keyrings/docker.asc
echo "deb [arch=$(dpkg --print-architecture) signed-by=/etc/apt/keyrings/docker.asc] https://download.docker.com/linux/ubuntu $(. /etc/os-release && echo "$VERSION_CODENAME") stable" \
  | sudo tee /etc/apt/sources.list.d/docker.list > /dev/null
sudo apt-get update
sudo apt-get install -y docker-ce docker-ce-cli containerd.io docker-buildx-plugin docker-compose-plugin
```

With 1 GB of RAM (B1s), add a swap file so Postgres and Node fit:

```bash
sudo fallocate -l 2G /swapfile && sudo chmod 600 /swapfile
sudo mkswap /swapfile && sudo swapon /swapfile
echo '/swapfile none swap sw 0 0' | sudo tee -a /etc/fstab
```

### 3. The `deploy` user
A separate user for GitHub Actions. Being in the `docker` group is equivalent to root
on this VM, so its key lives only in the repo secrets.

```bash
sudo adduser --disabled-password --gecos "" deploy
sudo usermod -aG docker deploy
sudo -u deploy mkdir -p /home/deploy/startauto /home/deploy/.ssh
sudo chmod 700 /home/deploy/.ssh
```

On **your** machine, a key pair used only for deploys:

```bash
ssh-keygen -t ed25519 -N "" -C startauto-deploy -f ~/.ssh/startauto-deploy
```

Put the public part (`~/.ssh/startauto-deploy.pub`) on the VM, in
`/home/deploy/.ssh/authorized_keys` (owner `deploy`, mode `600`), as one line that
starts with `restrict`:

```text
restrict ssh-ed25519 AAAA… startauto-deploy
```

`restrict` turns off port, agent and X11 forwarding and the terminal (PTY) for this key:
if it leaks, it gives no interactive shell and no tunnel into the VM. The deploy needs
none of them: `scp` and the commands that `ssh` runs (`docker compose … exec -T`, without
a terminal) still work.

### 4. DuckDNS
On duckdns.org: the subdomain **startauto**, with the VM's static IP. Check:
`dig +short startauto.duckdns.org` returns the IP.

### 5. The secrets on the server: `~/startauto/.env`
Only here, never in the repo. As `deploy`:

```bash
cd /home/deploy/startauto
pw=$(openssl rand -hex 32)          # hex: no character needs escaping in the URL
cat > .env <<EOF
POSTGRES_PASSWORD=$pw
DATABASE_URL=postgres://app:$pw@db:5432/app
HOST=0.0.0.0
PORT=3000
EOF
chmod 600 .env
unset pw
```

| Variable | Used by | Note |
|---|---|---|
| `POSTGRES_PASSWORD` | `db` | creates the user `app` the first time the volume is created; changing it later does not change the password in an existing volume |
| `DATABASE_URL` | `migrate`, `web` | host `db` (the compose service) |
| `HOST` | `web` | `0.0.0.0`, so Caddy reaches it inside the Docker network |
| `PORT` | `web` | `3000`, the port in the `Caddyfile` |

`NODE_ENV=production` is set in the image. `APP_IMAGE_TAG` is passed by the workflow at
each deploy (the commit SHA). The server refuses to start, naming the variable,
when a required one is missing: there are no default values in the code.

### 6. The deploy secrets on GitHub, in the `production` environment
The secrets go in an environment that only `main` may use, not in the repository
secrets: a workflow pushed on any other branch could read a repository secret, and
with it get a shell on the VM.

1. Settings → Environments → **New environment** → `production`.
2. Deployment branches and tags → **Selected branches and tags** → add the rule `main`.
3. In the environment: **Environment secrets** → Add secret, for each of the four below
   (or `gh secret set <NAME> --env production`).
4. Settings → Secrets and variables → Actions: delete any `DEPLOY_*` **repository**
   secret left from before. A job that uses an environment also sees the repository
   secrets, so a leftover copy stays readable from every branch.

`deploy.yml` names the environment (`environment: production`), so the job gets these
secrets only when it runs from `main`.

| Secret | Value |
|---|---|
| `DEPLOY_HOST` | `startauto.duckdns.org`, the domain, never the IP: the pinned host key below is stored under this name |
| `DEPLOY_USER` | `deploy` |
| `DEPLOY_SSH_KEY` | the **private** key `~/.ssh/startauto-deploy`, whole file |
| `DEPLOY_KNOWN_HOSTS` | the VM's host key line, see below |

The host key is pinned, so the workflow refuses a server that is not yours. Scan it
under the same name as `DEPLOY_HOST`, the domain, and check it against the fingerprint
from Azure (section 1, item 5), not against one read over SSH:

```bash
ssh-keyscan -t ed25519 startauto.duckdns.org                 # on your machine: the line to store
ssh-keyscan -t ed25519 startauto.duckdns.org | ssh-keygen -lf -   # must show the SHA256 from Run command
```

Store the line only if the two fingerprints match.

### 7. The first deploy and the GHCR package
What happened on 2026-12-24
([Deploy #1](https://github.com/DenisaNicolaescu/proiect-web2/actions/runs/51472884336),
commit `d114f39`):

1. After the merge to `main`, CI passed and **Deploy** started. Attempt 1 failed in the step
   *Build and push the image to GHCR*, not at the pull on the VM: the login and the layers
   went through, then the tag was refused on the brand-new package with
   `error from registry: denied`. The steps that reach the VM were skipped.
2. The package was linked to the repo with the **Admin** role and made **public**. The image
   holds no secret (`.dockerignore` excludes `.env*`), and the VM pulls it without a login.
3. Actions → Deploy → the failed run → **Re-run all jobs**: attempt 2 passed, including the
   last two steps, which check `/health` and `/` (200) after every deploy.

If a push to GHCR is denied again, check the package: your GitHub profile → Packages →
**proiect-web2** → **Package settings**:
- **Manage Actions access**: the repository `proiect-web2` is listed with the role **Admin**.
  If it is missing, use **Add Repository**.
- **Danger Zone** → Change package visibility: **Public**.

To check the live site: `curl -sS https://startauto.duckdns.org/health` returns
`{"status":"ok","db":"ok"}`, and the page opens in a browser with a valid certificate.

## Cost and region

- **Real cost:** about 12-15 $ a month, paid from the Azure for Students credit: the
  **B2ats_v2** VM, its **Standard SSD** disk and the **static public IP**.
- **Budget alert:** 20 $ (section 1, item 4).
- **Region:** **Austria East**, because the subscription only allows some regions.

## Every day

- **Deploy:** merge into `main`. A red CI never deploys.
- **Logs:** on the VM, in `~/startauto`:
  `APP_IMAGE_TAG=x docker compose -f docker-compose.prod.yml logs -f web` (any value
  for `APP_IMAGE_TAG` works for `logs` and `ps`; the compose file refuses to run without it).
- **Which version is live:** `docker inspect startauto-web-1 --format '{{.Config.Image}}'`
  shows the commit SHA.
- **Rollback:** Actions → Deploy → the run of the earlier good commit → Re-run all jobs.
  Or on the VM: `APP_IMAGE_TAG=<sha> docker compose -f docker-compose.prod.yml up -d --wait`.
  Migrations are not rolled back: a migration that breaks data needs a new migration.
- **Backup of the database** (the `pgdata` volume is the only copy):
  `docker compose -f docker-compose.prod.yml exec -T db pg_dump -U app app > backup-$(date +%F).sql`,
  then copy the file off the VM.
- **Never** `docker compose down -v` on the VM: `-v` deletes the database.
- **The morning of the presentation:** open the URL and `/health` (Lab 2, rule 9).

## Not here yet

- **Login, the production seed and `scripts/smoke.sh`** come with the login plan,
  the next one: Lab 2 rule 8 (one test account per role, own passwords, not in the
  repo) and the smoke test (`/health` 200, login page 200, protected route 401,
  login of each test account).
- **Documents:** Azure Blob Storage (D-012), set up when uploads are built.
- **Background jobs** (the reminder one day before): a `worker` service in
  `docker-compose.prod.yml` when the job exists (Lab 2, rule 6).
