$(document).ready(function () {
  var bgm = document.getElementById('auto-bg');
  var def = 4;
  var label = [
    { color: 'red', prize: 38, minDeposit: 5000 },
    { color: 'blue', prize: 88, minDeposit: 10000 },
    { color: 'green', prize: 288, minDeposit: 30000 },
    { color: 'silver', prize: 588, minDeposit: 50000 },
    { color: 'gold', prize: 1288, minDeposit: 100000 }
  ]

  function createAnimation() {
    var frame1 = '<img src="images/fish/up-' + label[def].color + '.png" >';
    var frame2 = '<img src="images/fish/down-' + label[def].color + '.png" class="animate-upDown">';

    $('.frame1').append(frame1);
    $('.frame2').append(frame2);
  }

  createAnimation();

  var DURATION = 500

  // frame1
  setTimeout(function () {
    $('.frame1').show();
  })

  // frame2
  setTimeout(function () {
    $('.frame1').hide();
    $('.frame2').show();
    $('.splash').show();
    $('.splash').animate({
      width: '42%'
    }, {
      specialEasing: {
        width: "linear",
        height: "easeOutBounce"
      },
    }, DURATION)
  }, DURATION)

  // frame3
  setTimeout(function () {
    $('.rotate').show();
  }, DURATION * 2)

  // frame4
  setTimeout(function () {
    $('.main-gold').show();
  }, DURATION * 3)


  // initiate slick
  $('.games-selector').slick({
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 5000999,
    responsive: [
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 2,
        }
      },
      {
        breakpoint: 370,
        settings: {
          slidesToShow: 1,
        }
      },
    ]
  });

  $('.click-rule').on('click', function () {
    $('#pop-rules').fadeIn();
  })

  $('.close').on('click', function () {
    $('.pop').hide()
  })


  // audio
  $('.toggle-sounds').on('click', function () {
    $(this).toggleClass('active');
    if ($(this).hasClass('active')) {
      bgm.play();
    }
    else {
      bgm.pause();
    }
  })


  // $('.clickTop').on('click', function () {
  //   $('html,body').animate({
  //     scrollTop: 0
  //   }, 1000);
  // })

  // $(document).scroll(function () {
  //   scroll();
  // });
  // scroll();
  // function scroll() {
  //   var y = $(document).scrollTop();
  //   if (y > 600) {
  //     $('.clickTop').fadeIn();
  //   } else {
  //     $('.clickTop').fadeOut();
  //   }
  // }

});