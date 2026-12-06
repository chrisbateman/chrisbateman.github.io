---
title: The iPhone and text-size-adjust
authors:
  - name: Chris
    slug: chrisb
date: 2011-09-06T03:14:51.000Z
metadata:
  id: 151
  slug: the-iphone-and-text-size-adjust
  postType: post
  uuid: 11ty/import::wordpress::http://cbateman.com/blog/?p=151
  type: wordpressxml
  url: https://cbateman.com/blog/the-iphone-and-text-size-adjust/
  importHash: 59096797cc3ac05f
---
I discovered an interesting oddity on the iPhone - when it's in landscape orientation, it automatically bumps up your font sizes, in an attempt to increase the legibility of non-responsive sites. Of course if you weren't planning on this, it presents a bit of a problem. At first I thought that I had messed up my viewport settings, which threw me off the trail. The solution turned out to be quite simple:

```css
-webkit-text-size-adjust:100%;
```

When it's set to 'auto' (the default value), the iPhone sets the value to somewhere around 135% when it's in landscape. So head's up!
