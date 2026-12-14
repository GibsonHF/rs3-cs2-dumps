//
function script21571(): void {
    if ((IF_GETHIDE(comp(1218, 241)) == true)) {  // skillguide:new_unlocks_layer
        stack(21824);
        stack(varclient_1753);
        stack(0);
        stack(IF_GETWIDTH(comp(1218, 251)));  // skillguide:entry_list_image_layer
        IF_SETONTIMER("iii", comp(1218, 251));  // skillguide:entry_list_image_layer
    };
    var int2 = IF_GETWIDTH(comp(1218, 251));  // skillguide:entry_list_image_layer
    var int3 = 60;
    var int4 = 0;
    var int5 = 0;
    var int6 = 28 as fontmetrics;
    if ((int1 != -1 as graphic)) {
        int4 = 50;
    };
    int5 = ((int2 - int4) - 20);
    var int7 = PARAHEIGHT(string0, int5, int6);
    if ((int7 > 3)) {
        int6 = 26 as fontmetrics;
    };
    int3 = MAX((script7593(string0, int5, int6, 0) + 10), int3);
    script10764(79823099, 21361, 0, int0, int2, int3, 16777215);
    if ((int1 != -1 as graphic)) {
        CC_CREATE(comp(1218, 251), 5, IF_GETNEXTSUBID(comp(1218, 251)));  // skillguide:entry_list_image_layer
        CC_SETSIZE(int4, int4, 0, 0);
        CC_SETPOSITION(5, (int0 + ((int3 - int4) / 2)), 0, 0);
        CC_SETGRAPHIC(int1);
    };
    CC_CREATE(comp(1218, 251), 4, IF_GETNEXTSUBID(comp(1218, 251)));  // skillguide:entry_list_image_layer
    CC_SETPOSITION((int4 + 10), int0, 0, 0);
    CC_SETTEXTFONT(int6);
    CC_SETTEXTSHADOW(false);
    CC_SETCOLOUR(script10495(3));
    CC_SETTEXTALIGN(0, 1, 15);
    CC_SETSIZE(int5, int3, 0, 0);
    CC_SETTEXT(string0);
    stack(((int0 + int3) + 5));
    return;
}