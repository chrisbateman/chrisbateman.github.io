---
title: Webcam Access is Easy in JavaScript
authors:
  - name: Chris
    slug: chrisb
date: 2012-08-21T03:27:05.000Z
metadata:
  id: 709
  slug: webcam-access-is-easy-in-javascript
  postType: post
  uuid: 11ty/import::wordpress::http://cbateman.com/blog/?p=709
  type: wordpressxml
  url: https://cbateman.com/blog/webcam-access-is-easy-in-javascript/
  importHash: 4462f4f3190549b5
---
In honor of Chrome 21, I just wanted to take a brief moment to demonstrate how incredibly easy it is to access the webcam with the new MediaStream API.

```javascript
var stream;
var video = document.getElementById('MediaStreamVideo');

navigator.webkitGetUserMedia(
	{video: true, audio: true}, // Options
	function(localMediaStream) { // Success
		stream = localMediaStream;
		video.src = window.webkitURL.createObjectURL(stream);
	},
	function(err) { // Failure
		alert('getUserMedia failed: Code ' + err.code);
	}
);

// stream.stop();
```

Yeah, that's it. Obviously I'm skipping cross-browserness, but you get the idea. Check it out:

<video id="MediaStreamVideo" width="400" height="300" style="max-width:100%;background:#111;border:1px solid #666;-webkit-filter:sepia(1) saturate(1.5);" autoplay=""></video>Start Stop (function() { navigator.getUserMedia = (navigator.getUserMedia || navigator.webkitGetUserMedia || navigator.mozGetUserMedia); var stream; var video = document.getElementById('MediaStreamVideo'); document.getElementById('MediaStreamStartButton').onclick = function() { if (!navigator.getUserMedia) { alert('Sorry, this isn\\'t happening for your browser.'); return; } navigator.getUserMedia( {video: true, audio: true}, function(localMediaStream) { stream = localMediaStream; if (video.mozSrcObject !== undefined) { video.mozSrcObject = stream; } else { video.src = (window.URL || window.webkitURL).createObjectURL(stream); } video.play(); }, function(e) { alert('getUserMedia failed: Code ' + e.code); } ); } document.getElementById('MediaStreamStopButton').onclick = function() { if (stream) { stream.stop(); } } })();

We even have some sepia going on, thanks to [CSS filter effects](https://dvcs.w3.org/hg/FXTF/raw-file/tip/filters/index.html). And it's also really easy to copy the stream over to a canvas element, using drawImage(), if you want to do more crazy stuff. And if you want to see this done by someone who put some serious time into it, check out the amazing [Webcam Toy](http://neave.com/webcam/html5/).

This only works in Chrome for now, but hopefully it'll be up in Firefox later this year.
