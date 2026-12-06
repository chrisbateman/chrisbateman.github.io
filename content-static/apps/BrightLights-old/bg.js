(function() {

	var canvas = document.getElementById("Canvas");
	
	if (!(canvas.getContext && canvas.getContext('2d'))) return; // poor ie
	
	var ctx = canvas.getContext('2d');
	var canvasWidth;
	var canvasHeight;
	var lightImage = new Image();


	var resetCanvas = function(e) {
		canvas.height = 0;
		canvas.style.height = 0;
		canvasWidth = document.body.offsetWidth;
		canvasHeight = document.body.parentNode.scrollHeight;
		
		canvas.width = canvasWidth;
		canvas.height = canvasHeight;
		
		canvas.style.width = canvasWidth + 'px';
		canvas.style.height = canvasHeight + 'px';
		
		ctx.globalCompositeOperation = 'lighter';
		ctx.translate(-30, -30);
	};
	
	
	
	var drawBG = function() {
		resetCanvas();
		
		var pCount = Math.round((canvasWidth * canvasHeight) / 3500);
		
		while (pCount--) {
			ctx.drawImage(lightImage, ~~(0.5 + Math.random() * canvasWidth), ~~(0.5 + Math.random() * canvasHeight));
		}
	};
	
	
	
	lightImage.src = 'img/light.png';
	lightImage.onload = drawBG;
	
	window.addEventListener('resize', drawBG, false);
	window.addEventListener('orientationchange', drawBG, false);
	
})();

