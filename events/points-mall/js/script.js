jQuery(function($) {

    // $('#smoke-effect-canvas').SmokeEffect({
    //     color: 'black',
    //     opacity: 0.05,
    //     maximumVelocity: 150,
    //     particleRadius: 100,
    //     density: 8
    // });

 	var page = getUrlParam('page');

    function getUrlVars() {
    var vars = {};
    var parts = window.location.href.replace(/[?&]+([^=&]+)=([^&]*)/gi, function(m,key,value) {
        vars[key] = value;
    });
    return vars;
	}

	function getUrlParam(parameter, defaultvalue){
    var urlparameter = defaultvalue;
    if(window.location.href.indexOf(parameter) > -1){
        urlparameter = getUrlVars()[parameter];
        }
    return urlparameter;
	}


    var bg = { 'background-image': 'url(img/shop/btn-short-hover.png)' };
    var bg2 = { 'background-image': 'url(img/shop/btn-long-hover.png)' };
    if (page == "shop") {

        $(".map-pin").on('mouseenter', function(event) {
           $(".map-tooltip").stop().fadeIn();
        }).on('mouseleave', function(event) {
            $(".map-tooltip").stop().fadeOut();
        });;

        setInterval(function(){
            // random animation for hover effect
            var el = $(".overlay:eq("+rnd(0,5)+")");
                function rnd(min,max){
                    min = Math.ceil(min);
                    max = Math.floor(max);
                  return Math.floor(Math.random() * (max - min + 1)) + min;
                }
                el.toggleClass('show-shop');
              
                    if(el.hasClass('show-shop')){
                        setTimeout(function(){
                            $(el).removeClass('show-shop');
                        },1450)
                    }
             

              // $(".overlay").toggleClass('show-shop');
        },1500);

        $(".menu1").css(bg);
        $(".menu1 > p").css({ 'color': '#ffffff' });

        // shop elements
        var shopArr = [
                '.title',
                '.flag',
                '.left-menu',
                '.shop-menu',
                '.row1',
                '.row2',
                '.map',
                '.wall, .shop-title',
                '.paper',
                '.map-title',
                '.wood-sign',
                '.jars',
                '.note',
                '.menu-home'
            ],
            shopAnim = [
                'slide-in-top',
                'swing-in-top-fwd',
                'swirl-in-fwd',
                'bounce-in-top'
            ];

        // shop animations

        $(shopArr[0]).addClass(shopAnim[0]);
        $(shopArr[1]).delay(600).animate({
            height: '232px'
        }, 500);
        $(shopArr[2]).delay(1200).fadeIn().animate({
            left: '-70px'
        }, 500);
        $(shopArr[3]).delay(2000).fadeIn();
        $(shopArr[4]).delay(1000).animate({
            width: '100%'
        }, 300).fadeIn();
        $(shopArr[5]).delay(800).animate({
            width: '100%'
        }, 300).fadeIn();
        $(shopArr[6]).delay(1400).fadeIn();
        $(shopArr[8]).animate({
            width: '1183px'
        }, 600);
        $(shopArr[7]).delay(500).fadeIn();
        $(shopArr[9]).delay(1400).fadeIn();
        $(shopArr[10]).delay(2100).fadeIn().addClass('sway');
        $(shopArr[11]).delay(2200).fadeIn().children().addClass('glowIt');
        $(shopArr[12]).delay(2300).fadeIn();
        $(shopArr[13]).delay(200).fadeIn();


    } else if (page == "client") {

        $('#smoke-effect-canvas2').SmokeEffect({
            color: 'black',
            opacity: 0.1,
            maximumVelocity: 100,
            particleRadius: 80,
            density: 5
        });

        $(".menu2").css(bg);
        $(".menu2 > p").css({ 'color': '#ffffff' });

        // client elements
        var clientArr = [
                '.title',
                '.flag',
                '.menu-home',
                '.paper',
                '.cont1 > .ct',
                '.cont2 > .ct',
                '.details',
                '.img1, .img2',
                '.know',
                '.btn-img',
                
            ],
            clientAnim = [
                'slide-in-top',
                'swing-in-top-fwd',
                'swirl-in-fwd',
                'bounce-in-top',
                'slide-in-left',
                'slide-in-right',
                'flicker-in-1',
            ];

        // client animations

        $(clientArr[0]).addClass(clientAnim[0]);
        $(clientArr[1]).delay(600).animate({
            height: '232px'
        }, 500);
        $(clientArr[2]).delay(200).fadeIn();
        $(clientArr[3]).delay(400).animate({
            width: '1200px'
        }, 500);
        $(clientArr[4]).delay(600).queue(function(next) {
            $(this).fadeIn().addClass(clientAnim[4]);
            next();
        });

        $(clientArr[5]).delay(600).queue(function(next) {
            $(this).fadeIn().addClass(clientAnim[5]);
            next();
        });

        $(clientArr[6]).delay(800).fadeIn();


        $(clientArr[7]).delay(1000).queue(function(next) {
            $(this).fadeIn().addClass(clientAnim[2]);
            setTimeout(function() {
                $(clientArr[7]).removeClass(clientAnim[2]);
            }, 600);
            next();
        });

        $(clientArr[8]).delay(1100).fadeIn();

         $(clientArr[9]).delay(1000).queue(function(next) {
            $(this).fadeIn().addClass(clientAnim[6]);
            setTimeout(function() {
                $(clientArr[9]).removeClass(clientAnim[6]);
            }, 3000);
            next();
        });










    } else if (page == "vip") {
        $(".menu3").css(bg2);
        $(".menu3 > p").css({ 'color': '#ffffff' });



        // vip elements
        var vipArr = [
                '.title',
                '.flag',
                '.menu-home',
                '.wall',
                '.left-img',
                '.vip-title',
                '.card1',
                '.card2',
                '.card3',
                '.btn-understand',
                '.vip-text3>span:nth-child(3), .vip-text3>img',
                '.swing'

            ],
            vipAnim = [
                'slide-in-top',
                'swing-in-top-fwd',
                'swirl-in-fwd',
                'bounce-in-top',
                'slide-in-left',
                'slide-in-right',
                'flicker-in-1',
                'sway'
            ];

        // vip animations


        $(vipArr[0]).addClass(vipAnim[0]);
        $(vipArr[1]).delay(600).animate({
            height: '232px'
        }, 500);
        $(vipArr[2]).delay(200).fadeIn();
        $(vipArr[3]).delay(300).queue(function(next) {
            $(this).fadeIn().addClass(vipAnim[4]);
            $(vipArr[3]).find('.lights').addClass('glowLight');
            next();
        });
        $(vipArr[4]).delay(500).queue(function(next) {
            $(this).fadeIn();
            next();
        });
        $(vipArr[5]).delay(600).fadeIn();
            

        $(vipArr[6]).delay(1000).queue(function(next) {
            $(this).fadeIn().addClass(vipAnim[5]);
            setTimeout(function() {
                $(vipArr[6]).removeClass(vipAnim[5]);
            }, 500);
            next();
        });
        $(vipArr[7]).delay(1200).queue(function(next) {
            $(this).fadeIn().addClass(vipAnim[5]);
            setTimeout(function() {
                $(vipArr[7]).removeClass(vipAnim[5]);
            }, 500);
            next();
        });
        $(vipArr[8]).delay(1400).queue(function(next) {
            $(this).fadeIn().addClass(vipAnim[5]);
            setTimeout(function() {
                $(vipArr[8]).removeClass(vipAnim[5]);
            }, 500);
            next();
        });
        $(vipArr[9]).delay(1500).fadeIn();
        $(vipArr[10]).delay(2000).queue(function(next) {
            $(this).fadeIn().addClass(vipAnim[6]);
            setTimeout(function() {
                $(vipArr[10]).removeClass(vipAnim[6]);
            }, 3000);
            next();
        });

        $(vipArr[11]).delay(300).queue(function(next) {
            $(this).fadeIn().addClass(vipAnim[7]);
            next();
        });







    } else {

        $('.shop>a>.btn, .client>a>.btn, .vip>a>.btn').on('mouseenter',function(event) {
           $(this).parent().prev().addClass('btnGlow')
        }).on('mouseleave', function(event) {
            $(this).parent().prev().removeClass('btnGlow')
        });;

        // home elements
        var homeArr = [
                '.title',
                '.flag',
                '.btn-points, .btn-use',
                '.voucher',
                '.treasure',
                '.arr1',
                '.arr2',
                '.arr3',
                '.shop',
                '.client',
                '.vip',
                '.paper',
                '.btn-goto-points'
            ],
            homeAnim = [
                'slide-in-top',
                'swing-in-top-fwd',
                'swirl-in-fwd',
                'bounce-in-top'
            ];

        // home animations
        $(homeArr[11]).animate({
            width: '1269px'
        }, 600);
        $(homeArr[0]).addClass(homeAnim[0]);
        $(homeArr[1]).delay(800).animate({
            height: '232px'
        }, 500);
        $(homeArr[2]).delay(900).queue(function(next) {
            $(this).show().addClass(homeAnim[1]);
            setTimeout(function() {
                $(homeArr[2]).removeClass(homeAnim[1]);
            }, 300)
            next();

        });
        $(homeArr[3]).delay(900).queue(function(next) {
            $(this).show().addClass(homeAnim[3]);
            setTimeout(function() {
                $(homeArr[3]).removeClass(homeAnim[3]);
            }, 1000)
            next();
        });
        // $(homeArr[4]).delay(1000).queue(function(next) {
        //     $(this).show().addClass(homeAnim[3]);
        //     setTimeout(function() {
        //         $(homeArr[4]).removeClass(homeAnim[3]);
        //     }, 1200)
        //     next();
        // });
         $(homeArr[4]).delay(800).fadeIn().animate({
            height: '308px'
        }, 500);
          $(homeArr[4]).children().delay(2000).fadeIn();
        $(homeArr[5]).fadeIn().delay(1100).animate({ width: '118px' }, {
            easing: 'linear',
            duration: 300,
            complete: function() {
                $(this).children().fadeIn();
                $(homeArr[8]).fadeIn();
            }

        });
        $(homeArr[6]).fadeIn().delay(1400).animate({ width: '175px' }, {
            easing: 'linear',
            duration: 300,
            complete: function() {
                $(this).children().fadeIn();
                $(homeArr[9]).fadeIn();

            }
        });
        $(homeArr[7]).fadeIn().delay(1700).animate({ width: '114px' }, {
            easing: 'linear',
            duration: 300,
            complete: function() {
                $(this).children().fadeIn();
                $(homeArr[10]).fadeIn();
            }

        });

         $(homeArr[12]).delay(2600).fadeIn();
        // $(".btn").on('mouseenter', function(event) {
        //     $(this).parent().prev().stop().fadeIn();
        // }).on('mouseleave', function(event) {
        //     $(this).parent().prev().stop().fadeOut();
        // });

    }









});