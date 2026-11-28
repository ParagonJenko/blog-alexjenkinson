---
title: 'Cameras in Home Assistant with Frigate and go2rtc'
date: '2026-11-19'
tags: ['homelab', 'frigate', 'go2rtc', 'home-assistant', 'mqtt', 'cameras']
series: 'Homelab'
series_order: 4
draft: false
summary: 'Getting consumer cameras into Home Assistant through a go2rtc restream, Frigate and MQTT, why battery cameras cannot join, and the rule about one unauthenticated port.'
---

I wanted my cameras to show up in Home Assistant with proper detection events, not as a pile of separate vendor integrations. That sounds simple. It turned out to hinge on one physical constraint that decides which cameras can take part at all, and on a few small details that each took a while to find.

## The hard constraint: a continuous stream

The design is a single hub:

```
camera -> go2rtc (restream) -> Frigate (detect + record) -> Frigate integration -> Home Assistant
```

go2rtc is built into Frigate. Its job is to take a camera stream, including awkward on-demand ones, and turn it into one stable stream that Frigate reads and shares.

Frigate needs the stream to be continuous, because it records and detects around the clock. Support for that varies by camera model, so the model decides the path:

| Camera type | Continuous stream | Path |
|---|---|---|
| Wired, with RTSP available | yes | Straight into Frigate |
| Wired, without RTSP | maybe | Through a bridge that holds the stream open |
| Battery powered | no, it sleeps to save battery | A vendor integration, on demand only |

The battery cameras stay out of Frigate. They physically cannot do 24/7 detection, so the best I can get from them is an on-demand view and the vendor's own motion events. My runbook says it plainly: get the models before wiring anything.

## Why the first approach had to be replaced

I started by pulling RTSP from each camera by DNS name. Two things went wrong. The cameras had been mapped to the wrong names, which I had papered over with a swap in the config. And the vendor integration I planned to use could not see my devices at all. The account type I have returns a success code the old client does not accept, so it logged in fine and then reported no devices, no stations and no houses.

I replaced it with a maintained bridge that holds one session per camera and restreams it over RTSP, keyed by device serial rather than by name. That fixed the labelling, because the serial is the truth. It also meant Frigate and Home Assistant share one session per camera instead of competing for it. One thing to know: only one client holds a camera's connection at a time, so running the bridge can interrupt the phone app's live view. That is expected, not a fault.

## Verify by bytes, not by FPS

To check that a camera is really streaming I first used Frigate's `camera_fps`. It reads zero during startup and resolution probing even when the stream is healthy, so my verify script kept warning "no stream" for working cameras.

The fix was to check go2rtc's producer byte count instead, meaning bytes received from the camera. If the count is moving, the camera is delivering. That is the ground truth, and the FPS figure is derived from it.

## Detection on the iGPU

The default detector runs on the CPU and was slow with several cameras on two cores. The machine has an Intel integrated GPU, and the container already had it passed through. So I added an OpenVINO detector using a small model that ships inside the Frigate image. No extra hardware was needed.

There is a trap here. A bad detector config drops the whole setup into safe mode with zero cameras loaded. Another earlier edit did the same: I used keys that are not valid for this version of the retention schema, and it booted with nothing. The comment in the config now says to check the detector first if anything fails.

Retention is 48 hours of continuous footage, then 14 days around detected people and animals only. Recordings are deliberately not backed up. Only the config is.

## MQTT has two halves

Frigate reaches Home Assistant over MQTT, and this cost me an evening. You need the broker add-on and the MQTT integration, and they are separate steps. Installing the broker does not make Home Assistant subscribe to it. Until the integration shows connected, the Frigate integration creates only update entities and no cameras or sensors. That exact symptom means the second half was skipped.

You can verify the path by listening to the Frigate topic from the integration's configure screen. If you see the availability message, the broker, Home Assistant and Frigate agree.

## Monitoring the cameras

The monitoring stack probes each camera's own RTSP port and raises a warning if one drops. The bridge is now the only camera path, so it gets its own critical alert. Frigate exposes metrics without authentication on a local-only port, which I wanted to scrape without opening the whole API. A small sidecar proxy shares Frigate's network and exposes only the metrics path, returning 403 for everything else.

## The rule about the unauthenticated port

Frigate has two interfaces. The main one requires a login. The other is unauthenticated and bound to localhost only. My docs say in several places: never proxy or expose it. The compose file says it, the service list says it, and the verify script checks it, failing if that port answers from outside the container.

I wrote this as a rule and then made a script enforce it, because "I will remember" is not a control. It is the same thinking as the monitoring rules in the previous post.

## What I learned

The camera model decides the architecture, so check it before building. Verify a stream with a number that cannot lie, such as bytes. And write down which port is dangerous and test that it is closed.

What is not done: a separate network for cameras and IoT devices is on hold until I have my own router. For now they share the network, and I am treating them as the least trusted things on it.
