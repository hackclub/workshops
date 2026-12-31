---
title: "Block ads on your network with Pi-hole"
description: "Run Pi-hole in Docker and test DNS blocking on one device before changing your network."
type: guide
authors:
  - { name: "Ad-archer", github: "AD-Archer" }
credits:
  - { name: "CloudFALL", for: "the program it was first written for (ended)", url: "https://github.com/hackclub/stern-docs" }
source: "https://github.com/hackclub/stern-docs/blob/main/content/cloudfall/guides/pi-hole.md"
license: none
ysws: cloudfall
topics: ["Web"]
category: "Servers and self-hosting"
languages: ["Bash"]
difficulty: intermediate
time: "45 minutes"
imported: true
changed: rewritten
thumbnail: "https://cdn.hackclub.com/01a2cd52-fd4c-7b18-a511-09b5f7057f9d/pi-hole.png"
---


Pi-hole blocks ads and trackers by answering DNS requests. When a device asks for the address of a domain on your blocklist, Pi-hole can block that lookup. Let's try it on one device before changing anything for the rest of the house.

## Prerequisites

- A Linux computer on a private network you manage. A Raspberry Pi works, but isn't required. Check [Pi-hole's prerequisites](https://docs.pi-hole.net/main/prerequisites/) for supported systems.
- A stable LAN address for the computer. A DHCP reservation in your router is fine. We'll use `192.168.1.50` as an example. Replace it everywhere with your computer's LAN address.
- [Docker Engine and Compose](https://docs.docker.com/compose/install/). Check that `docker compose version` works.

### Check the ports

Run `sudo ss -lntup 'sport = :53'` on the host. DNS uses port 53 over both TCP and UDP. On Ubuntu, `systemd-resolved` often listens on the loopback address `127.0.0.53`. We'll bind Docker to the LAN address specifically so those two listeners can coexist.

If port 53 is busy on the LAN address or on all interfaces, identify the service before continuing. For a conflict with `systemd-resolved`, read [Pi-hole's port 53 guidance](https://docs.pi-hole.net/docker/tips-and-tricks/). Don't stop your host's DNS service without a working replacement.

## Start Pi-hole

In a new folder, create `compose.yaml` with this [Docker setup](https://docs.pi-hole.net/docker/). Replace the three IP addresses and set your time zone. We only need DNS and the web interface. Keep these ports on your private network and don't forward them from the internet.

```yaml
services:
  pihole:
    image: pihole/pihole:latest
    ports:
      - "192.168.1.50:53:53/tcp"
      - "192.168.1.50:53:53/udp"
      - "192.168.1.50:8080:80/tcp"
    environment:
      TZ: 'Europe/London'
      FTLCONF_webserver_api_password: "${PIHOLE_PASSWORD:?Set PIHOLE_PASSWORD in .env}"
      FTLCONF_dns_listeningMode: 'ALL'
    volumes:
      - './etc-pihole:/etc/pihole'
    restart: unless-stopped
```

In the same folder, create a private file called `.env`. Type `PIHOLE_PASSWORD=` followed by a unique password. Keep that file out of version control. The `ALL` setting lets Pi-hole answer requests through Docker's bridge network. The port mappings above choose which host address accepts them.

```sh
docker compose up -d
docker compose ps
```

When the service is ready, open `http://192.168.1.50:8080/admin/` with your own LAN address. Sign in with the password you set. If the page doesn't load, check `docker compose logs pihole` and confirm that port 8080 is available.

## Test a blocked lookup

On a computer on the same network with `nslookup` installed, run the following. The second argument tells the command to ask Pi-hole directly, so you don't have to change your device settings yet.

```sh
nslookup example.org 192.168.1.50
nslookup api.mixpanel.com 192.168.1.50
```

Check **Query Log** in the dashboard. The first lookup should get an address. Look for a blocked entry for the second one. Lists change, so if that domain is allowed, repeat the test with a domain on your active blocklist. If neither query appears, check the server address and whether your LAN can reach both DNS ports.

## Use it on your network

Write down your original DNS settings. Set one device's DNS server to Pi-hole's LAN address and repeat the tests without the IP argument. Check the log again. If the device can't resolve names, restore its previous settings.

Once that works, you can [configure your router to advertise Pi-hole as the DNS server](https://discourse.pi-hole.net/t/how-do-i-configure-my-devices-to-use-pi-hole-as-their-dns-server/245). Reconnect a device and check its queries. Leave the server running while devices depend on it and restore the old DNS settings before shutting it down.
