//
function script21539(): void {
    var int4 = 18863 as graphic;
    var int5 = 18864;
    var int6 = 18864;
    if ((int1 == 1)) {
        int4 = 24581 as graphic;
        int5 = 24582;
        int6 = 24583;
    };
    CC_CREATE(comp(365, 20), 5, int0);  // settings:set_value
    CC_SETPOSITION(int2, int3, 0, 0);
    CC_SETSIZE(16, 16, 0, 0);
    CC_SETGRAPHIC(int4);
    CC_SETOP(1, string0);
    CC_SETONMOUSEOVER(callback(script5336, -2147483645, -2147483643, int5));
    CC_SETONMOUSELEAVE(callback(script5336, -2147483645, -2147483643, int4));
    CC_SETONCLICK(callback(script5336, -2147483645, -2147483643, int6));
    CC_SETONRELEASE(callback(script5336, -2147483645, -2147483643, int5));
    CC_SETONMOUSEREPEAT(callback(script8799, string0, -2147483645, -2147483643));
    return;
}