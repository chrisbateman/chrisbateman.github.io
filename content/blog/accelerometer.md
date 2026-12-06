---
title: Accelerometer
authors:
  - name: Chris
    slug: chrisb
date: 2011-11-30T03:27:33.000Z
metadata:
  id: 224
  slug: accelerometer
  postType: post
  uuid: 11ty/import::wordpress::http://cbateman.com/blog/?p=224
  type: wordpressxml
  url: https://cbateman.com/blog/accelerometer/
  importHash: c72fcb762474a448
---
It was only a little while ago that I realized you could access the iPhone's accelerometer through JavaScript. Which is kind of embarrassing since it's been available since iOS 4.2. Anyhow, it's really pretty simple, so here's the crash course. There are two ways to go about using accelerometer data: _devicemotion_ and _deviceorientation_.

## Devicemotion

This is straight-up accelerometer data. Values are in m/s².

```javascript
window.addEventListener("devicemotion", function(ev) {
    ev.acceleration;
    ev.accelerationIncludingGravity;
}, false);
```

_Acceleration_ and _accelerationIncludingGravity_ each have three values (x, y, z) which pretty much do just what they sound like. For a device at rest, lying flat on a table, _acceleration_ will return x:0, y:0, z:0, while _accelerationIncludingGravity_ will return x:0, y:0, z:-9.8 (does that number [sound familiar](https://www.google.com/search?q=gravity+on+earth)?). These values are pretty jittery, so you'll probably want to smooth them out.

I built a demo that rotates an element based on _devicemotion_ data: [try it out](http://cbateman.com/demos/accelerometer/devicemotion.htm) on an iOS device.

## Deviceorientation

This is simply how the device believes it's positioned. Values are in degrees from 0 to 359.99...

```javascript
window.addEventListener("deviceorientation", function(ev) {
    ev.beta; // x
    ev.gamma; // y 
    ev.alpha; // z
}, false);
```

Implementing smoothing here will be more tricky because when a value goes from 359 to 0, your smoothing function will want to spin the value back around to 0. Fortunately, these values seem to be much smoother than the pure acceleration numbers, so I just did without additional smoothing.

Rotation around the device's z-axis (the direction you're facing) will be set to 0 when the page loads, and it will also reset to 0 whenever you scroll the page, change browser tabs, or anything like that. So if you need a consistent direction, you should take a look at [webkitCompassHeading](https://developer.apple.com/library/safari/#documentation/SafariDOMAdditions/Reference/DeviceOrientationEventClassRef/DeviceOrientationEvent/DeviceOrientationEvent.html#//apple_ref/javascript/instp/DeviceOrientationEvent/webkitCompassHeading).

And [here's a demo](http://cbateman.com/demos/accelerometer/deviceorientation.htm) that uses _deviceorientation_.

* * *

Both demos show the accelerometer values, so you can get a feel for how they work with each method. Note that in both cases I'm swapping the X and Y values behind the scenes, based on the current screen orientation.

And just in case you really want to have a motion-rotated element on a page, I made a little script that'll do it for you. [Check it out](https://github.com/chrisbateman/Motionizer).

These APIs work really well, so I want to see you do something really cool with them!
