

/*
* @author Erik Möller
* @see http://paulirish.com/2011/requestanimationframe-for-smart-animating/
*/
(function() {
	var lastTime = 0;
	var vendors = ['ms', 'moz', 'webkit', 'o'];
	for (var x=0; x<vendors.length && !window.requestAnimationFrame; ++x) {
		window.requestAnimationFrame = window[vendors[x] + 'RequestAnimationFrame'];
		window.cancelAnimationFrame = window[vendors[x] + 'CancelAnimationFrame'] || window[vendors[x] + 'CancelRequestAnimationFrame'];
	}
	if (!window.requestAnimationFrame) {
		window.requestAnimationFrame = function(callback, element) {
			var currTime = new Date().getTime();
			var timeToCall = Math.max(0, 16 - (currTime - lastTime));
			var id = window.setTimeout(function() {
				callback(currTime + timeToCall);
			}, timeToCall);
			lastTime = currTime + timeToCall;
			return id;
		};
	}
	if (!window.cancelAnimationFrame) {
		window.cancelAnimationFrame = function(id) {
			clearTimeout(id);
		};
	}
}());



(function() {
	navigator.getUserMedia = (navigator.getUserMedia || navigator.webkitGetUserMedia || navigator.mozGetUserMedia);
	
	var _stream;
	var _video = document.createElement('video');
	
	var _container = document.getElementById('Container');
	var _canvas = document.getElementById('camThumb');
	var _ctx = _canvas.getContext('2d', {willReadFrequently: true});
	
	var _eyeX = 190;
	var _eyeY = 180;
	var _smoothing = 0.7;
	
	
	
	var _tick = function() {
		requestAnimationFrame(_tick);
		
		// draw video frame
		_ctx.drawImage(_video, 0, 0, _canvas.width, _canvas.height);
		
		// execute face detection
		var comp = ccv.detect_objects({
			canvas: _canvas,
			cascade: cascade,
			interval: 4,
			min_neighbors: 1
		});
		
		// face found
		if (comp.length) {
			var thisFace = comp[0];
			
			_ctx.strokeRect(thisFace.x, thisFace.y, thisFace.width, thisFace.height);
			
			var newEyeX = thisFace.x + thisFace.width * 0.5;
			var newEyeY = thisFace.y + thisFace.height * 0.33;
			//_ctx.fillRect(newEyeX, newEyeY, 3, 3);
			
			_eyeX = _smooth(newEyeX, _eyeX);
			_eyeY = _smooth(newEyeY, _eyeY);
			
			
			var perspectiveValue = ((1 - _eyeX / _canvas.width) * 100).toFixed(1) + '% ' + (_eyeY / _canvas.height * 100).toFixed(1) + '%';
			
			_container.style.webkitPerspectiveOrigin = perspectiveValue;
			_container.style.perspectiveOrigin = perspectiveValue;
		}
	};
	
	
	var _smooth = function(newVal, oldVal) {
		return (newVal * _smoothing) + (oldVal * (1.0 - _smoothing));
	};
	
	
	
	
	(function init() {
		if (!navigator.getUserMedia) {
			var message = document.getElementById('Message');
			message.innerHTML = 'Sorry, but this won\'t work in this browser. Try Chrome!';
			message.style.display = 'block';
			return;
		}
		
		navigator.getUserMedia(
			{video: true, audio: false},
			function(localMediaStream) { 
				_stream = localMediaStream;
				
				if (_video.mozSrcObject !== undefined) {
					_video.mozSrcObject = _stream;
				} else {
					_video.srcObject = _stream;
				}
				
				_video.play();
				
				// kick things off
				_tick();
			},
			function(err) {
				var error = (err.code) ? "Code " + err.code : err;
				alert('getUserMedia failed: ' + error);
			}
		);
		
		_ctx.strokeStyle = 'rgba(255,255,255,0.6)';
	})();
	
})();