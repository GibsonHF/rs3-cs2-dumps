//
function script21738(): void {
    var int0 = 0;
    var int1 = 0;
    var int2 = 0;
    if ((IF_FIND(comp(1661, 2)) == 0)) {
        return;
    };
    if (((IF_FIND(comp(1661, 1)) == 1) && (IF_FIND(comp(1661, 4)) == 1))) {
        int2 = IF_GETY(comp(1661, 4));
        if ((int2 > 0)) {
            IF_SETSIZE(0, int2, 1, 0, comp(1661, 1));
        };
    };
    if ((IF_FIND(comp(1661, 3)) == 1)) {
        IF_SETSIZE(0, 0, 1, 1, comp(1661, 3));
        if (((CC_FIND(comp(1661, 3), 0) == 1) && (CC_GETHIDE() == false))) {
            int0 = 10;
        };
        if (((CC_FIND(comp(1661, 3), 8) == 1) && (CC_GETHIDE() == false))) {
            int1 = 10;
        };
    };
    IF_SETSIZE(int0, int1, 1, 1, comp(1661, 2));
    return;
}