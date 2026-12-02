//
function script21387(): void {
    stack(varbitclient_14888);
    stack(11);
    script21346();
    var int1 = 0;
    var int2 = 0;
    var int3 = 0;
    var int4 = 0;
    if ((CC_FINDBYCATEGORY(comp(870, 37), int0, 0) == 1)) {
        int1 = CC_GETX();
        int2 = CC_GETY();
        int3 = CC_GETWIDTH();
        int4 = CC_GETHEIGHT();
    } else {
        return;
    };
    var int5 = IF_GETSCROLLX(comp(870, 16));  // trh56_dragon_pendant_metalic_abilities:mainmodal_window_border
    var int6 = IF_GETSCROLLY(comp(870, 16));  // trh56_dragon_pendant_metalic_abilities:mainmodal_window_border
    var int7 = MAX(0, (IF_GETSCROLLWIDTH(comp(870, 16)) - IF_GETWIDTH(comp(870, 16))));  // trh56_dragon_pendant_metalic_abilities:mainmodal_window_border
    var int8 = MAX(0, (IF_GETSCROLLHEIGHT(comp(870, 16)) - IF_GETHEIGHT(comp(870, 16))));  // trh56_dragon_pendant_metalic_abilities:mainmodal_window_border
    var int9 = script12377(((int1 + (int3 / 2)) - (IF_GETWIDTH(comp(870, 16)) / 2)), 0, int7);  // trh56_dragon_pendant_metalic_abilities:mainmodal_window_border
    var int10 = script12377(((int2 + (int4 / 2)) - (IF_GETHEIGHT(comp(870, 16)) / 2)), 0, int8);  // trh56_dragon_pendant_metalic_abilities:mainmodal_window_border
    stack(21388);
    stack(int0);
    stack(int5);
    stack(int6);
    stack(int9);
    stack(int10);
    stack(0);
    IF_SETONTIMER("iiiiii", 57016337);
    return;
}