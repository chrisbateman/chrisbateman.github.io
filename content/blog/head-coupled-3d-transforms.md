---
title: Head-Coupled 3D Transforms
authors:
  - name: Chris
    slug: chrisb
date: 2012-08-29T03:16:22.000Z
metadata:
  id: 736
  slug: head-coupled-3d-transforms
  postType: post
  uuid: 11ty/import::wordpress::http://cbateman.com/blog/?p=736
  type: wordpressxml
  url: https://cbateman.com/blog/head-coupled-3d-transforms/
  importHash: 82442b000282d6d3
---
Yeah, you read that right. Okay, so this is a little crazy, but I really wanted to try it. If you don't know what head-coupled perspective is, here's a [realistic example](http://www.youtube.com/watch?v=ydIPKkjBlMw&t=0m30s).

I built a simple scene with CSS 3D transforms, and then all we have to do is animate the perspective-origin based on the position of your eyeballs. I didn't have to do any face-tracking work thanks to the [CCV library](https://github.com/liuliu/ccv/).

[Check it out here!](http://cbateman.com/demos/head-coupled/)

The face tracking will work best if the scene is well lit with a simple background, and you'll need to keep your head vertical (and by the way, the face-tracking library is a major memory hog - it seems to be garbage collecting upwards of 15MB every frame - yeesh). And of course it will only work in Chrome until Firefox implements webcam access.

Silly, maybe, but it was definitely fun to try. If you're interested, I also found an [iOS app](http://itunes.apple.com/us/app/i3d/id434844658) that does the same thing much better.

[![See my Experiment on ChromeExperiments.com](/demos/head-coupled/badge-black_black.png)](http://www.chromeexperiments.com/detail/head-coupled-3d-transforms/)
