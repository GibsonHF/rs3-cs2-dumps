//
function script5697(int0: number, int1: number, int2: number): void {
    stack(int1);
    script21602();
    if ((BRANCH_EQUALS(0) && (int2 == -1))) {
        return;
    };
    if ((IF_GETHIDE(comp(1218, 252)) == 0)) {  // skillguide:entry_list_tooltip_layer
        IF_SETHIDE(true, comp(1218, 252));  // skillguide:entry_list_tooltip_layer
        return;
    };
    var int3 = 0;
    var int4 = 0;
    if ((CC_FIND(comp(1218, 249), int0) == 1)) {  // skillguide:entry_list_content_layer
        int3 = CC_GETY();
        int4 = ((int3 + CC_GETHEIGHT()) - 5);
    };
    var int5 = IF_GETSCROLLY(comp(1218, 246));  // skillguide:entry_list_scroll_layer
    var int6 = MAX(1, (IF_GETHEIGHT(comp(1218, 246)) - 8));  // skillguide:entry_list_scroll_layer
    var int7 = (int5 + int6);
    var int8 = 0;
    var int9 = 0;
    var int10 = 8;
    IF_SETHIDE(false, comp(1218, 252));  // skillguide:entry_list_tooltip_layer
    IF_SETSIZE(0, (int10 * 2), 1, 1, comp(1218, 273));
    stack(int1);
    stack(int2);
    script21578();
    int8 = [];
    int9 = MIN(int8, int6);
    IF_SETSIZE(IF_GETWIDTH(comp(1218, 252)), int9, 0, 0, comp(1218, 252));  // skillguide:entry_list_tooltip_layer
    if ((int8 > int9)) {
        IF_SETSIZE(16, (int10 * 2), 1, 1, comp(1218, 273));
        stack(int1);
        stack(int2);
        script21578();
        int8 = [];
    };
    IF_SETSIZE(0, int8, 1, 0, comp(1218, 274));
    IF_SETSCROLLPOS(0, 0, comp(1218, 273));
    IF_SETSCROLLSIZE(0, MAX(0, (int8 - (int10 * 2))), comp(1218, 273));
    script7791(79823123, 79823121);
    if ((int8 > int9)) {
        IF_SETHIDE(false, comp(1218, 275));
    } else {
        IF_SETHIDE(true, comp(1218, 275));
    };
    if (((int4 + int9) > int7)) {
        int4 = ((int3 - int9) + 10);
        if ((int4 < int5)) {
            int4 = int3;
        };
    };
    int4 = MAX(int5, MIN(int4, (int7 - int9)));
    IF_SETPOSITION(IF_GETX(comp(1218, 252)), int4, 0, 0, comp(1218, 252));  // skillguide:entry_list_tooltip_layer
    return;
}