//
function script16924(int0: number, int1: number): void {
    var int2 = MAX(IF_GETWIDTH(int0), IF_GETSCROLLWIDTH(int0));
    var int3 = MAX(IF_GETHEIGHT(int0), IF_GETSCROLLHEIGHT(int0));
    var int4 = SCALE(int2, 16, 9);
    var int5 = int2;
    if ((int4 < int3)) {
        int4 = int3;
        int5 = SCALE(int3, 9, 16);
    };
    IF_SETSIZE(int5, int4, 0, 0, int1);
    IF_SETPOSITION(0, 0, 1, 1, int1);
    return;
}