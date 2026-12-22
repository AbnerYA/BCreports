jQuery(function($) {
    
    var loggedIn = false,
        newmember = false,
        pre1 = false,
        pre2 = false,
        playable = false,
        unPlayed = true;

    $(".btn-normal").on('click', function(event) {

        /*檢查登入*/
        if (loggedIn) {

            /*檢查活動期間會員*/
            if (newmember) {

                /*檢查前置任務1*/
                if (pre1) {

                    /*檢查前置任務2*/
                    if (pre2) {

                        /*檢查是否已領取*/
                        if (unPlayed) {

                            /*檢查條件*/
                            if (playable) {
                              $(".popup-get-confirm").fadeOut();
                              $('.popup-loading').show();
                              anim = setTimeout(function(){
                                  $('.popup-loading').hide();
                                  $('.popup-gift-result').fadeIn();
                              },2000);
                              unPlayed = false;
                              playable = false;
                            } else {
                              $(".popup-alert").fadeIn();
                              $('.alert-text').html('您尚未达到领取条件');
                              playable = true;
                            }
                            
                        } else {
                            $(".popup-alert").fadeIn();
                            $('.alert-text').html('亲！您已领取过此奖励');
                        }

                    } else {
                        $(".popup-alert").fadeIn();
                        $('.alert-text').html('亲，请先完成任务1《领取注册奖金》<br>及任务2《首次笔笔存》<br>才可开始领取其他任务奖励哟');
                        pre2 = true;
                    }

                } else {
                    $(".popup-alert").fadeIn();
                    $('.alert-text').html('亲，请先完成任务1《领取注册奖金》<br>才可开始领取此任务奖励哟');
                    pre1 = true;
                }

                

            } else {
                $(".popup-alert").fadeIn();
                $('.alert-text').html('亲，很抱歉！<br>本活动限2022年9月1日後新注册会员参加');
                newmember = true;
            }


        } else {
            $(".popup-alert").fadeIn();
            $('.alert-text').text('請技術加上公版登入彈窗');
            loggedIn = true;
        }

      

    });



    /*-------- 其他功能 --------*/
    $(".pop-close, .btn-know, .btn-get-confirm-no").on('click', function(event) {
        $(".popup").fadeOut();
    });

    $(".login-btn").on('click', function(event) {
        $(".login>form").hide();
        $(".logout").show();
        loggedIn = true;
        playable = true;
    });
    $(".logout-btn").on('click', function(event) {
        $(".login>form").show();
        $(".logout").hide();
        loggedIn = false;
        playable = false;
    });
    $(".btn-rule").on('click', function(event) {
        $(".popup-rule").fadeIn();
    });
    $(".js-open-cms").on('click', function(event) {
        $(".popup-cms").fadeIn();
    });



    $(window).scroll(function(){
        height = $(window).scrollTop();
        if(height > 100){
            $('.fixed-menu').addClass('fixed-menu-ani');
        }else{
            $('.fixed-menu').removeClass('fixed-menu-ani');
        };
    });

    $(".fixed-menu-item").click(function() {
      $("html, body").animate({
        scrollTop: $($(this).attr("href")).offset().top + "px"
      }, {
        duration: 500,
        easing: "swing"
      });
      return false;
    });



});


$(window).on('load', function (e) {
    // delete preloader
    $(".preloader").fadeOut(300);
});