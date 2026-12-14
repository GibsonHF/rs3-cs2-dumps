//
function script21824(): void {
    var int3 = 0;
    var int4 = IF_GETWIDTH(comp(1218, 251));  // skillguide:entry_list_image_layer
    if (((int0 != varclient_1753) || (IF_GETHIDE(comp(1218, 246)) == true))) {  // skillguide:entry_list_scroll_layer
        IF_SETONTIMER(callback(), comp(1218, 251));  // skillguide:entry_list_image_layer
        return;
    };
    if (((int4 <= 0) || (int4 == int2))) {
        return;
    };
    if ((IF_GETHIDE(comp(1218, 241)) == true)) {  // skillguide:new_unlocks_layer
        int3 = IF_GETSCROLLY(comp(1218, 246));  // skillguide:entry_list_scroll_layer
        script5691(int0);
        IF_SETSCROLLPOS(0, int3, comp(1218, 246));  // skillguide:entry_list_scroll_layer
        return;
    };
    stack(21824);
    stack(int0);
    stack(int1);
    stack(int4);
    IF_SETONTIMER("iii", comp(1218, 251));  // skillguide:entry_list_image_layer
    CC_DELETEALL(comp(1218, 251));  // skillguide:entry_list_image_layer
    stack(int0);
    stack(int1);
    script21823();
    var int5 = [];
    var int6 = -1;
    var int7 = IF_GETNEXTSUBID(comp(1218, 249));  // skillguide:entry_list_content_layer
    var int8 = 0;
    int6 = (int6 + 1);
    while ((int6 < int7)) {
        if ((CC_FIND(comp(1218, 249), int6) == 1)) {  // skillguide:entry_list_content_layer
            CC_SETPOSITION(5, int5, 0, 0);
            stack(21570);
            stack(int6);
            stack(int5);
            stack(cc_getparam(2569));
            stack(cc_getparam(2568));
            CC_SETONTIMER("iiii");
            if ((CC_FIND(comp(1218, 247), int8) == 1)) {  // skillguide:entry_list_background_layer
                CC_SETPOSITION(0, int5, 0, 0);
            };
            int8 = (int8 + 1);
            int5 = (int5 + 48);
        };
    };
    if ((int5 < IF_GETHEIGHT(comp(1218, 248)))) {  // skillguide:entry_list_scrollbar_layer
        IF_SETSCROLLSIZE(0, 0, comp(1218, 246));  // skillguide:entry_list_scroll_layer
    } else {
        IF_SETSCROLLSIZE(0, int5, comp(1218, 246));  // skillguide:entry_list_scroll_layer
    };
    IF_SETSIZE(0, int5, 1, 0, comp(1218, 249));  // skillguide:entry_list_content_layer
    IF_SETSIZE(0, int5, 1, 0, comp(1218, 251));  // skillguide:entry_list_image_layer
    script7791(79823096, 79823094);
    return;
}