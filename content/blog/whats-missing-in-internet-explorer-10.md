---
title: What's Missing in Internet Explorer 10
authors:
  - name: Chris
    slug: chrisb
date: 2012-11-29T14:26:46.000Z
metadata:
  id: 879
  slug: whats-missing-in-internet-explorer-10
  postType: post
  uuid: 11ty/import::wordpress::http://cbateman.com/blog/?p=879
  type: wordpressxml
  url: https://cbateman.com/blog/whats-missing-in-internet-explorer-10/
  importHash: 93e21be6e9fbdede
---
Microsoft released IE10 with Windows 8 at the end of October, and a couple weeks ago they released a beta for Windows 7.

To be clear: IE10 is a huge step forward. They added support for a ton of HTML5 features which were missing in IE9: Web Sockets, Web Workers, requestAnimationFrame, Page Visibility API, offline apps, IndexedDB, form validation, font features, CSS transitions and animations, 3D transforms, text-shadow, gradients, and a bunch of other stuff.

But of course it wouldn't be IE if there still weren't a few big disappointments. There's more than this, but these are the ones that make me sad.

## OS Support

IE10 won't run on Windows XP or Vista. Completely unacceptable, but I'm cool with it since those users might be compelled to switch to Chrome or Firefox, which seem to have had no problems implementing on the older platforms.

## Touch

Microsoft's idea for [Pointer Events](http://www.w3.org/Submission/pointer-events/) is pretty compelling, but I'm not sure why they didn't also include support for the [Touch Events](http://www.w3.org/TR/touch-events/) spec, which became a W3C candidate recommendation almost a year ago, and has been implemented for quite some time in iOS, Android, Blackberry, and Firefox. I like Microsoft's proposal, but the lack of support for the existing standard just reeks of the stereotypical Microsoft attitude towards web standards. Instead of participating in the process for touch devices - which has been going on for many years - they show up with, "We've got a better way to do this, so we're just going to implement our version instead."

## GetUserMedia / WebRTC

Apparently Microsoft has been working on [an implementation of getUserMedia](http://blogs.msdn.com/b/ie/archive/2012/03/16/media-capture-prototype-improved-support-for-real-world-web-apps.aspx) for a little while, but it's nowhere to be seen yet. Oh, and guess what: and they just proposed their own standard for real-time communication, [CU-RTC-WEB](http://blogs.msdn.com/b/interoperability/archive/2012/07/28/customizable-ubiquitous-real-time-communication-over-the-web-cu-rtc-web.aspx). _Sigh._

## Full Screen API

Been in Chrome for a year. Just saying.

## Web Audio API

Still stuck with the \<audio> tag for now. Going to be in Firefox [next year](https://bugzilla.mozilla.org/show_bug.cgi?id=779297) (see, at least there's a plan).

## CSS Filter Effects

Come on IE, you've got to do some of this cool stuff if you want to make up for lost ground with developers. We're still bitter about IE6 (and 7, and 8...).

## 3D Transforms

Okay, so IE10 does support 3D Transforms - but it doesn't support [preserve-3d](http://css-tricks.com/almanac/properties/t/transform-style/) (which lets children be positioned in the same 3D space as their parent), which makes it useless for all but the simplest 3D transforms. Microsoft [suggests](http://msdn.microsoft.com/en-us/library/ie/hh673529\(v=vs.85\).aspx#the_ms_transform_style_property) that you simply "apply the parent element's transform to each of the child elements in addition to the child element's normal transform." Which is insane.

## WebGL

WebGL is awesome, it's happening, and IE needs to [get on with it](http://www.realityprime.com/blog/2011/06/why-microsoft-and-internet-explorer-need-webgl/). Even Blackberry 10 is going to support it! Microsoft says it's [too dangerous](http://blogs.technet.com/b/srd/archive/2011/06/16/webgl-considered-harmful.aspx), but as Mike Shaver [pointed out](http://shaver.off.net/diary/2011/06/17/a-three-dimensional-platform/):

> ...whatever hardening they applied to the low-level D3D API wrapped by Silverlight 3D can be applied to a Microsoft WebGL implementation as well.

Zing!

The funny part is that Microsoft really does want to do 3D stuff - check out their [Aston Martin](http://ie.microsoft.com/testdrive/Performance/AstonMartin/) demo on IE Test Drive. It's a 3D car that you can rotate and view from every angle. How did they implement it? Images. Lots of images. The page weighs in at 20MB because it has 102 images at 7700x360 [each](http://ie.microsoft.com/testdrive/performance/astonmartin/img/models/6_01.jpg). Nice.
