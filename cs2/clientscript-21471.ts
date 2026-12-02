//
function script21471(): void {
    var int1 = 0;
    var int2 = 0;
    var int3 = 0;
    var int4 = 0;
    var int5 = 0;
    var int6 = 0;
    if ((IF_FIND(comp(1622, 0)) == 0)) {  // toplevel_v2_loot:scrollbar_layer
        return;
    };
    int1 = IF_GETWIDTH(int0);
    int2 = IF_GETHEIGHT(int0);
    if (((int1 <= 0) || (int2 <= 0))) {
        return;
    };
    [int5, int6] = IF_GETGRAPHICDIMENSIONS(comp(1622, 0));  // toplevel_v2_loot:scrollbar_layer
    if (((int5 <= 0) || (int6 <= 0))) {
        int5 = 200;
        int6 = 200;
    };
    int3 = MIN(200, int1);
    int4 = SCALE(int3, int5, int6);
    if ((int4 > int2)) {
        int4 = int2;
        int3 = SCALE(int4, int6, int5);
    };
    IF_SETSIZE(int3, int4, 0, 0, comp(1622, 0));  // toplevel_v2_loot:scrollbar_layer
    IF_SETPOSITION(0, 0, 1, 1, comp(1622, 0));  // toplevel_v2_loot:scrollbar_layer
    return;
}