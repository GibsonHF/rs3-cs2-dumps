//
function script11407(int0: number): void {
    IF_SETPOSITION(0, 0, 0, 0, int0);
    IF_SETSIZE(0, 0, 1, 1, int0);
    CC_DELETEALL(int0);
    CC_DELETEALL(comp(1622, 2));  // toplevel_v2_loot:fixed_layer
    CC_DELETEALL(comp(1622, 1));  // toplevel_v2_loot:scrolling_layer
    CC_DELETEALL(comp(1622, 4));  // toplevel_v2_loot:main_layer
    CC_DELETEALL(comp(1622, 6));  // toplevel_v2_loot:content_layer
    CC_DELETEALL(comp(1622, 5));  // toplevel_v2_loot:background_layer
    if ((IF_FIND(comp(1622, 1)) == 1)) {  // toplevel_v2_loot:scrolling_layer
        CC_SETPOSITION(0, 0, 2, 0);
        CC_SETSIZE(16, 0, 0, 1);
    };
    if ((IF_FIND(comp(1622, 2)) == 1)) {  // toplevel_v2_loot:fixed_layer
        CC_SETPOSITION(0, 0, 0, 0);
        CC_SETSIZE(16, 0, 1, 1);
    };
    stack(int0);
    script21471();
    var int1 = INV_SIZE(773 as inv);
    var int2 = 0;
    var int3 = 40;
    var int4 = 36;
    if ((script6431() == 1)) {
        int3 = 48;
        int4 = 44;
    };
    while ((int2 < int1)) {
        CC_CREATE(comp(1622, 4), 5, int2);  // toplevel_v2_loot:main_layer
        CC_SETSIZE(int3, int4, 0, 0);
        if ((varbitplayer_22875 != 1)) {
            CC_SETGRAPHIC(18266 as graphic);
        };
        CC_SETONMOUSEOVER(callback(script9227, 773, -2147483645, -2147483643, 106299398, 1));
        CC_SETONMOUSELEAVE(callback(script9227, 773, -2147483645, -2147483643, 106299398, 0));
        script9229(106299398, int2, int3, int4);
        CC_CREATE(comp(1622, 5), 5, int2);  // toplevel_v2_loot:background_layer
        CC_SETSIZE((int3 - 4), (int4 - 4), 0, 0);
        CC_SETONTARGETENTER(callback(script1615, 1, -2147483645, -2147483643));
        stack(callback(script1615, 0, -2147483645, -2147483643));
        CC_SETONTARGETLEAVE();
        int2 = (int2 + 1);
    };
    IF_SETHIDE(false, comp(1622, 4));  // toplevel_v2_loot:main_layer
    IF_SETONRESIZE(callback(script11408, -2147483645), int0);
    IF_SETONINVTRANSMIT(callback(script11408, -2147483645, 773, 1), int0);
    script11409(int0);
    return;
}