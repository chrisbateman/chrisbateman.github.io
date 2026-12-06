---
title: High-DPI Media Queries and Standards
authors:
  - name: Chris
    slug: chrisb
date: 2013-11-12T04:28:39.000Z
metadata:
  id: 1199
  slug: high-dpi-media-queries-and-standards
  postType: post
  uuid: 11ty/import::wordpress::http://cbateman.com/blog/?p=1199
  type: wordpressxml
  url: https://cbateman.com/blog/high-dpi-media-queries-and-standards/
  importHash: 451c3058b985af56
---
If you're doing "retina" media queries on your site and they look something like this:

```css
@media (-webkit-min-device-pixel-ratio: 1.5) {
```

you might not be coding with standards. And maybe you thought you'd add some more versions, just to be safe:

```css
@media (-webkit-min-device-pixel-ratio: 1.5),
       (-moz-min-device-pixel-ratio: 1.5),
       (min-device-pixel-ratio: 1.5) {
```

The bad news for you is that neither _\-moz-min-device-pixel-ratio_ nor _min-device-pixel-ratio_ have been implemented in any browser — and neither will they ever be. Because it's not a standard; WebKit came up with it on their own.

Okay, so actually, it's kind of a trick question, because Mozilla actually did go ahead and implement it — but they named it _min‐‐moz-device-pixel-ratio_. Either way, you didn't do your homework.

Back to standards. The media feature you're looking for is [resolution](http://www.w3.org/TR/css3-mediaqueries/#resolution). Basically, it sounds like WebKit didn't like the original unit options for _resolution_ (_dpi_ or _dpcm_), so they made their own thing. In the meanwhile, the W3C created a new unit (_dppx_), and everyone is happy now. You can read more about it from the W3C [here](http://www.w3.org/blog/CSS/2012/06/14/unprefix-webkit-device-pixel-ratio/).

So, with a little [help from MDN](https://developer.mozilla.org/en-US/docs/Web/Guide/CSS/Media_queries#-moz-device-pixel-ratio), a good high-DPI media query should look something like this (you can add _min‐‐moz-device-pixel-ratio_ if you want to support Firefox 15 and older):

```css
@media (-webkit-min-device-pixel-ratio: 2),
       (min-resolution: 192dpi),
       (min-resolution: 2dppx)
```

Cool. So don't forget to [be careful](/blog/vendor-prefixes-youre-doing-it-wrong/) when using vendor prefixes or unprefixing them. And for crying out loud, use the standards!

**By the way:** I recently learned that you can accurately simulate high-DPI screens in Firefox! Just go to _about:config_ and change the value of _layout.css.devPixelsPerPx_.
