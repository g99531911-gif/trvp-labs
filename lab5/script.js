$(function () {

    // 1. Плагин для <aside> (пункт 6)
    $.fn.centerAside = function () {
        return this.each(function () {
            var $el = $(this);
            var opened = false;
            $el.on('click', function () {
                if (!opened) {
                    $el.css({
                        position: 'fixed',
                        top: '30%',
                        left: '25%',
                        width: '50%',
                        zIndex: 9999,
                        boxShadow: '0 10px 30px rgba(0,0,0,0.5)'
                    }).animate({ fontSize: '22px' }, 400);
                    opened = true;
                } else {
                    $el.animate({ fontSize: '16px' }, 400, function () {
                        $el.css({
                            position: '',
                            top: '',
                            left: '',
                            width: '',
                            zIndex: '',
                            boxShadow: ''
                        });
                    });
                    opened = false;
                }
            });
        });
    };

    $('aside').centerAside();

    // 2. Выделение раздела фоном при клике по меню (пункт 4)
    $('.main-menu a').on('click', function (e) {
        e.preventDefault();
        var id = $(this).data('target');
        $('.page-section').removeClass('section-active');
        $('#' + id).addClass('section-active');
    });

    // 3. Тень у столбца таблицы (пункт 5)
    var activeCol = -1;
    $('#species-table thead th').on('click', function () {
        var idx = $(this).index();
        $('#species-table tbody th, #species-table tbody td').removeClass('column-shadow');
        if (activeCol === idx) {
            activeCol = -1;
        } else {
            activeCol = idx;
            $('#species-table tbody tr').each(function () {
                $(this).children().eq(idx).addClass('column-shadow');
            });
        }
    });

    // 4. Мигание логотипа при наведении (пункт 7)
    var timer = null;
    $('#header-logo').hover(
        function () {
            var $img = $(this);
            timer = setInterval(function () {
                $img.animate({ opacity: 0.5 }, 300).animate({ opacity: 1 }, 300);
            }, 600);
        },
        function () {
            clearInterval(timer);
            $(this).stop(true, true).css('opacity', 1);
        }
    );

});
