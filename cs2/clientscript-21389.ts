//
function script21389(): void {
    script21382();
    var int1 = [];
    varbitclient_14908 = MIN((varbitclient_14908 + 6), int1);
    stack(varbitclient_14888);
    stack(11);
    script21346();
    var int2 = IF_GETSCROLLX(comp(870, 16));  // trh56_dragon_pendant_metalic_abilities:mainmodal_window_border
    var int3 = IF_GETSCROLLY(comp(870, 16));  // trh56_dragon_pendant_metalic_abilities:mainmodal_window_border
    if ((CC_FINDBYCATEGORY(comp(870, 37), int0, 0) == 1)) {
        int2 = ((CC_GETX() + (CC_GETWIDTH() / 2)) - (IF_GETWIDTH(comp(870, 16)) / 2));  // trh56_dragon_pendant_metalic_abilities:mainmodal_window_border
        int3 = ((CC_GETY() + (CC_GETHEIGHT() / 2)) - (IF_GETHEIGHT(comp(870, 16)) / 2));  // trh56_dragon_pendant_metalic_abilities:mainmodal_window_border
    };
    IF_SETSCROLLPOS(int2, int3, comp(870, 16));  // trh56_dragon_pendant_metalic_abilities:mainmodal_window_border
    stack(57016337);
    stack(57016336);
    script21526();
    if ((varbitclient_14908 >= int1)) {
        varbitclient_14911 = 1;
        IF_SETONTIMER(callback(), comp(870, 17));  // trh56_dragon_pendant_metalic_abilities:mainmodal_window_close_button
        return;
    };
    stack(21389);
    stack(int0);
    IF_SETONTIMER("i", 57016337);
    return;
}