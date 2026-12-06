---
title: A Web Audio API Toy
authors:
  - name: Chris
    slug: chrisb
date: 2013-07-21T03:45:29.000Z
metadata:
  id: 1140
  slug: a-web-audio-api-toy
  postType: post
  uuid: 11ty/import::wordpress::http://cbateman.com/blog/?p=1140
  type: wordpressxml
  url: https://cbateman.com/blog/a-web-audio-api-toy/
  importHash: 3f259fda6fdec32d
---
Access it here: [AudioTrackr](/demos/AudioTrackr/).

I built a fun little thingy with the Web Audio API. It visualizes the frequency levels and waveform of individual tracks in various songs. It was born out of a desire to stress test the Audio API. Turns out it's pretty snappy (the slow part, as usual, is just drawing on the canvas).

**Compatibility**: Chrome, Firefox Aurora (24+), and iOS 6+. Unfortunately, Firefox and iOS will load a bit slowly, due to their (current) lack of support for createMediaElementSource (see below). Also, iOS is pretty finicky, so try reloading if it doesn't work. It would work in Opera 15, but I'm only using mp3 files. Safari on Mac has an issue I haven't been able to resolve yet.

Oh, and I built it with [Angular](http://angularjs.org/), which I don't have much experience with, so I'm sure I messed it up. I tried to keep as much as I could out of the Angular code (seemed to improve performance a bit to not have everything tied to Angular's scope). If you have any suggestions for improvement, please leave me a comment.

Here are a few takeways:

-   With the Web Audio API, you typically need to download an entire audio file and then decode the entire thing before you can start playing it. However, there's this cool new thing called [createMediaElementSource](http://updates.html5rocks.com/2012/02/HTML5-audio-and-the-Web-Audio-API-are-BFFs), which [came out of WebRTC](https://dvcs.w3.org/hg/audio/raw-file/tip/webaudio/webrtc-integration.html). It allows you to plug an HTML5 \<audio> element into the API — which means you can take advantage of the element's combined buffering/streaming/decoding capabilities. This is awesome, because it means I can start playing multiple files almost right away, instead of waiting forever for all of them to download and decode.
-   Speaking of which, I had to set up some extra subdomains to serve the files from, since browsers will only allow a [certain number](http://www.browserscope.org/?category=network) of simultaneous HTTP connections to a single hostname. And if those connections happen to be audio files that the browser started and then paused downloading - waiting to see if you're actually going to play them - you're in big trouble because it will never start downloading the rest of the files.
-   iOS will only play one Audio element at a time. And there's no good way to detect that (other than to actually try it).
-   iOS decodes audio buffers much faster than my quad-core desktop computer (good thing we're using \<audio> on the dekstop).
-   The API has changed since iOS first implemented it. Thankfully [Mozilla is on top of things](https://developer.mozilla.org/en-US/docs/Web_Audio_API/Porting_webkitAudioContext_code_to_standards_based_AudioContext).
-   It's really difficult to find songs released with individual tracks/stems. So thanks to [Phoenix](http://www.wearephoenix.com/) and [Wildlife Control](http://wildlifectrl.com/) for being awesome (oh and guess what — Wildlife Control [can write JavaScript too](http://wildlifecontrol.tumblr.com/post/14266142693/analog-or-digital-video)). If you know any songs I should add, let me know!
-   Feel free to [fork it on github](https://github.com/chrisbateman/Audio-Trackr) — you could add mute/solo buttons for each track!
-   Thanks to [Mix.js](http://www.kevincennis.com/mix/) for inspiration.

[Check it out here.](/demos/AudioTrackr/)
