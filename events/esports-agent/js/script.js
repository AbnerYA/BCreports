$(document).ready(function(){
	new Vue({
		el: '#game-holder1',
		methods: {
		},
		components: {
		  'carousel-3d': Carousel3d.Carousel3d,
		  'slide': Carousel3d.Slide
		}
	  })
	  var player = document.getElementById('video-play')

	  setTimeout(function(){
		player.play();
	},1000);


	var flag = true;
	$("#video-play").on('click touch touchstart', function(){
		if(flag){
			player.play();
			flag = false;
		}
	})

	// $('html,body').animate({
	// 	scrollTop: 70
	// },1000)

})
