//
function script21825(): void {
    var int4 = 0;
    var int5 = 0;
    var int6 = 0;
    var int7 = 0;
    while ((int4 < int1)) {
        int5 = script8373(int4);
        if ((CC_FIND(int0, int5) == 1)) {
            CC_SETPOSITION((int4 * int2), 0, 0, 0);
            CC_SETSIZE(int2, int3, 0, 0);
        };
        if ((CC_FIND(int0, (int5 + 1)) == 1)) {
            CC_SETPOSITION(((int4 * int2) + ((int2 - CC_GETWIDTH()) / 2)), 0, 0, 1);
            int6 = (CC_GETX() + (MIN(CC_GETWIDTH(), CC_GETHEIGHT()) / 2));
            int7 = (CC_GETY() + (CC_GETHEIGHT() / 2));
        };
        if ((CC_FIND(int0, (int5 + 2)) == 1)) {
            CC_SETPOSITION(int6, int7, 0, 0);
        };
        if ((CC_FIND(int0, (int5 + 3)) == 1)) {
            CC_SETPOSITION(int6, int7, 0, 0);
        };
        int4 = (int4 + 1);
    };
    return;
}