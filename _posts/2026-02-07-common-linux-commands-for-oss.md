---
layout: post
title: Common linux commands when doing oss development
date: 2026-02-07 10:14:00-0400
description: common linux commands when doing oss development
tags: infra tools oss
categories: ai-infra
giscus_comments: false
related_posts: false
toc:
  sidebar: left
---

### sync files

```
rsync -av -vv -e ssh --exclude='*.jpg' user@host:/path/ .
```

`-a` — archive mode: preserves permissions, timestamps, symlinks, and recurses into directories. Shorthand for -rlptgoD.

`-v` — verbose: show which files are being transferred

`--exclude='*.jpg'` — skip any file matching \*.jpg anywhere in the transfer

We can add `-n` to dry run first, it will show you which files are being included/excluded and why, without actually transferring anything.

`-n` — dry run: simulate the transfer without actually copying anything. Useful for previewing what would happen.

```
rsync -avn -vv -e ssh --exclude='*.jpg' user@host:/path/ .
```

### Networking/Infra Debug

This command is to check which process is listening(serving) on port 8000 without resolving hostname(IP) and service name. Or
`List processes that currently have a TCP socket open, listening on local port 8000, without doing DNS or service-name lookups.”`

```
lsof -nP -iTCP:8000 -sTCP:LISTEN
```

- -i: Select Internet files (network sockets), not other network sockets (UDP, all ports etc).
- -TCP:8000: Show me sockets where protocol == TCP AND local port == 8000
- -n — no DNS resolution, Do NOT resolve hostnames, just show IP. It's faster
- -P — no service name resolution.
- -sTCP:LISTEN — filter by TCP state. TCP sockets have states defined by the TCP finite-state machine. Common ones: LISTEN, ESTABLISHED,TIME_WAIT,CLOSE_WAIT. So it restricts results to sockets that are accepting incoming connections.

The output will be like:

```
COMMAND   PID   USER   FD   TYPE DEVICE SIZE/OFF NODE NAME
python3  4217  dong    5u  IPv4 0xabc        0t0  TCP *:8000 (LISTEN)
```

- COMMAND: executable
- PID: process ID (can kill or inspect)
- USER: owner
- FD: file descriptor (e.g., 5u = fd 5, read/write)
- NAME: socket details

### Workflow of debugging a process

1. find PID

by port:

```
lsof -nP -iTCP:8000 -sTCP:LISTEN
```

by process name:

```
pgrep -af command
```

- -a — “show arguments”
- -f — “full command line match”
  To find the PID for the running process `java -Xmx2g -jar metrics-collector-agent.jar`, singly use `pgrep metrics-collector-agent` will not match but `pgrep -f metrics-collector-agent` will match and find the PID.

2. inspect

ps -o pid,stat,%cpu,%mem,etime,command -p <PID>
lsof -p <PID>

3. terminate

```
kill -TERM <PID>
sleep 5
kill -9 <PID> # only if needed

```

### UV env:

```
uv venv --python 3.12 --seed
source .venv/bin/activate
```

### Git commands

To show only the filenames (added or deleted) we could use

```

git show --name-status a535897b3c7

```

The output will look like:

```

commit a535897b3c744974152eedf9cdfd48c3c85dcc2a
Author: sniper35 <dev@example.com>
Date: Sat Feb 7 09:06:14 2026 +0000

    test scripts

A examples/diffusion_router/bench_no_router.py
A examples/diffusion_router/bench_router.py
A examples/diffusion_router/compare_router_vs_no_router.py
A examples/diffusion_router/run_router_vs_no_router_matrix.py
(END)

```

Add ` --oneline` option,

```

git show --oneline --name-status a535897b3c7

```

The output will look like:

```

a535897b test scripts
A examples/diffusion_router/bench_no_router.py
A examples/diffusion_router/bench_router.py
A examples/diffusion_router/compare_router_vs_no_router.py
A examples/diffusion_router/run_router_vs_no_router_matrix.py
(END)

```
