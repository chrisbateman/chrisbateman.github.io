---
title: 'Vendor Prefixes: You''re Doing it Wrong (and by ''you'' I mean me)'
authors:
  - name: Chris
    slug: chrisb
date: 2013-06-19T13:36:54.000Z
metadata:
  id: 1110
  slug: vendor-prefixes-youre-doing-it-wrong
  postType: post
  uuid: 11ty/import::wordpress::http://cbateman.com/blog/?p=1110
  type: wordpressxml
  url: https://cbateman.com/blog/vendor-prefixes-youre-doing-it-wrong/
  importHash: ac1e2445b39cb9d3
---
About six months ago (sorry, I meant to write this post sooner), I almost pushed some CSS to production that would have caused some trouble.

```css
background: -webkit-linear-gradient(-45deg, #CFCFCF, #DADADA 15px);
background:    -moz-linear-gradient(-45deg, #CFCFCF, #DADADA 15px);
background:      -o-linear-gradient(-45deg, #CFCFCF, #DADADA 15px);
background:         linear-gradient(-45deg, #CFCFCF, #DADADA 15px);
```

Looks pretty innocent at first glance, but there's a major issue. Did you spot it?

I'd gotten so used to dropping in vendor prefixes that I'd forgotten what they really are: experimental implementations of potentially unfinished specifications. So I wrote the unprefixed version at the end without a second thought. Imagine my surprise when my browser updated and the gradient turned completely backwards.

The [old draft](http://www.w3.org/TR/2011/WD-css3-images-20110217/#linear-gradients) - and all the unprefixed implementations - use algebraic notation for angles, which means that 0 degrees points to the right and moves counter-clockwise. However, in the [candidate recommendation](http://www.w3.org/TR/css3-images/#linear-gradients), 0 degrees points up and moves clockwise. So this is what I really needed:

```css
background: -webkit-linear-gradient(-45deg, #CFCFCF, #DADADA 15px);
background:    -moz-linear-gradient(-45deg, #CFCFCF, #DADADA 15px);
background:      -o-linear-gradient(-45deg, #CFCFCF, #DADADA 15px);
background:         linear-gradient(135deg, #CFCFCF, #DADADA 15px);
```

And so I learned an embarrassing lesson: don't write an unprefixed property before it's been implemented by a major browser - demonstrating that the standard is stable.

And then Chrome came out with Blink and said [no more prefixes](http://www.chromium.org/blink#vendor-prefixes) (Firefox [too](http://lists.w3.org/Archives/Public/public-webapps/2012OctDec/0731.html)). So I guess I should have learned my lesson sooner. Oh well.

For more pontification on vendor prefixes, here's [Paul](http://www.paulirish.com/2012/vendor-prefixes-are-not-developer-friendly/) and [Nicholas](http://www.nczonline.net/blog/2013/04/30/blink-and-the-end-of-vendor-prefixes/).
